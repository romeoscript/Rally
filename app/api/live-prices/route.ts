import { publicRoute } from '@/lib/api-security';

/**
 * Merged multi-source price route:
 * - Primary: CoinGecko
 * - Backups: Coinbase, Binance
 * We compute a median per asset from available sources for stability.
 */

type Prices = Partial<{
  BTC: number;
  ETH: number;
  SOL: number;
  USDT: number;
  USDC: number;
}>;

const ASSETS = ["BTC", "ETH", "SOL", "USDT", "USDC"] as const;
type Asset = typeof ASSETS[number];

const ROUTE_TIMEOUT_MS = 12000;
const PER_FETCH_TIMEOUT_MS = 12000;
const USER_AGENT = "RallyPoint/1.0 (+live-prices)";

function median(values: number[]): number | undefined {
  const arr = values.filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
  if (arr.length === 0) return undefined;
  const mid = Math.floor(arr.length / 2);
  return arr.length % 2 === 0 ? (arr[mid - 1] + arr[mid]) / 2 : arr[mid];
}

async function fetchWithTimeout(input: RequestInfo | URL, init?: RequestInit, timeoutMs = PER_FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(input, { ...init, signal: controller.signal, headers: { "Accept": "application/json", "User-Agent": USER_AGENT, ...(init?.headers || {}) } });
    return res;
  } finally {
    clearTimeout(id);
  }
}

/** Provider 1: CoinGecko simple price */
async function getFromCoinGecko(): Promise<Prices> {
  // ids: bitcoin, ethereum, solana, tether, usd-coin
  const url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,tether,usd-coin&vs_currencies=usd";
  const res = await fetchWithTimeout(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`CoinGecko ${res.status}`);
  const data = await res.json() as Record<string, { usd?: number }>;

  const prices: Prices = {
    BTC: data?.bitcoin?.usd,
    ETH: data?.ethereum?.usd,
    SOL: data?.solana?.usd,
    USDT: data?.tether?.usd,
    USDC: data?.["usd-coin"]?.usd,
  };
  return prices;
}

/** Provider 2: Coinbase spot price per asset */
async function getFromCoinbase(): Promise<Prices> {
  // Coinbase has separate endpoints per pair
  const pairs: Record<Asset, string> = {
    BTC: "BTC-USD",
    ETH: "ETH-USD",
    SOL: "SOL-USD",
    USDT: "USDT-USD", // may not exist at times; we will ignore if missing
    USDC: "USDC-USD",
  };

  const result: Prices = {};
  await Promise.all(
    ASSETS.map(async (asset) => {
      try {
        const pair = pairs[asset];
        const url = `https://api.coinbase.com/v2/prices/${pair}/spot`;
        const res = await fetchWithTimeout(url, { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json() as { data?: { amount?: string; currency?: string } };
        const n = Number(json?.data?.amount);
        if (Number.isFinite(n) && n > 0) {
          result[asset] = n;
        }
      } catch {
        // ignore individual asset failure on Coinbase
      }
    })
  );
  return result;
}

/** Provider 3: Binance price in USDT, plus 1:1 proxy for stables */
async function getFromBinance(): Promise<Prices> {
  // Binance returns USDT quotes. For stables, proxy to ~1 if not available as USD
  const symbols: Partial<Record<Asset, string>> = {
    BTC: "BTCUSDT",
    ETH: "ETHUSDT",
    SOL: "SOLUSDT",
    // USDT and USDC special handling below
  };

  const result: Prices = {};

  // Non-stables from Binance
  await Promise.all(
    (["BTC", "ETH", "SOL"] as Asset[]).map(async (asset) => {
      try {
        const symbol = symbols[asset]!;
        const url = `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`;
        const res = await fetchWithTimeout(url, { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json() as { price?: string };
        const usdtPrice = Number(json?.price);
        if (Number.isFinite(usdtPrice) && usdtPrice > 0) {
          // Treat USDT ~ USD for conversion here
          result[asset] = usdtPrice;
        }
      } catch {
        // ignore individual asset failure on Binance
      }
    })
  );

  // Stablecoins: try to read as close to $1.00
  // Binance does not provide direct USD. Assume USDT ≈ 1 and USDC ≈ 1 when Binance not providing a clean USD pair.
  result.USDT = result.USDT ?? 1.0;
  result.USDC = result.USDC ?? 1.0;

  return result;
}

/** Merge provider maps and compute median for each asset */
function combineByMedian(...sources: Prices[]): Prices {
  const out: Prices = {};
  for (const asset of ASSETS) {
    const nums = sources
      .map((s) => s[asset])
      .filter((v): v is number => typeof v === "number" && Number.isFinite(v) && v > 0);
    const m = median(nums);
    if (typeof m === "number" && Number.isFinite(m) && m > 0) out[asset] = m;
  }
  return out;
}

/** Sanity checks from your original code */
function sanityOrThrow(prices: Required<Prices>) {
  if (prices.BTC < 10000 || prices.BTC > 200000) throw new Error("BTC price out of expected range");
  if (prices.ETH < 100 || prices.ETH > 20000) throw new Error("ETH price out of expected range");
  if (prices.SOL < 1 || prices.SOL > 1000) throw new Error("SOL price out of expected range");
  if (prices.USDT < 0.95 || prices.USDT > 1.05) throw new Error("USDT price out of expected range");
  if (prices.USDC < 0.95 || prices.USDC > 1.05) throw new Error("USDC price out of expected range");
}

export const GET = publicRoute(async (request, { data }) => {
  const routeAbort = new AbortController();
  const routeTimeout = setTimeout(() => routeAbort.abort(), ROUTE_TIMEOUT_MS);

  try {
    // Kick off all providers in parallel
    const [cg, cb, bz] = await Promise.allSettled([
      getFromCoinGecko(),
      getFromCoinbase(),
      getFromBinance(),
    ]);

    const source1 = cg.status === "fulfilled" ? cg.value : {};
    const source2 = cb.status === "fulfilled" ? cb.value : {};
    const source3 = bz.status === "fulfilled" ? bz.value : {};

    // Combine via median
    const combined = combineByMedian(source1, source2, source3);

    // Ensure we have every required coin
    const missing = ASSETS.filter((a) => !combined[a]);
    if (missing.length > 0) {
      console.error("Missing price data for:", missing, {
        coinGeckoOk: cg.status === "fulfilled",
        coinbaseOk: cb.status === "fulfilled",
        binanceOk: bz.status === "fulfilled",
      });
      
      // Return the exact same error structure as your original
      return {
        purchaseEnabled: false,
        error: `Price data unavailable for: ${missing.join(", ")}`,
        message: "Price feeds temporarily incomplete",
        statusCode: 503
      };
    }

    const prices = combined as Required<Prices>;

    // Sanity check ranges
    sanityOrThrow(prices);

    // Return exact same successful response structure
    return {
      ...prices,
      lastUpdated: Date.now(),
      purchaseEnabled: true,
    };

  } catch (error: any) {
    console.error("Price API error:", error);

    if (error?.name === "AbortError") {
      return {
        purchaseEnabled: false,
        error: "Request timeout",
        message: "Price service is taking too long to respond",
        statusCode: 408
      };
    }

    if (typeof error?.message === "string" && error.message.toLowerCase().includes("fetch")) {
      return {
        purchaseEnabled: false,
        error: "Network error",
        message: "Unable to connect to price service",
        statusCode: 502
      };
    }

    return {
      purchaseEnabled: false,
      error: error?.message || "Price service error",
      message: "Please try again later",
      statusCode: 500
    };
  } finally {
    clearTimeout(routeTimeout);
  }
});