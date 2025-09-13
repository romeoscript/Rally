import { publicRoute } from '@/lib/api-security';
import { checkBlockedCountry } from '@/actions/geoBlockAction';

export const POST = publicRoute(async (request, { data }) => {
  const result = await checkBlockedCountry();
  return result;
});
