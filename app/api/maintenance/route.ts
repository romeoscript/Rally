import { publicRoute } from '@/lib/api-security';
import { checkMaintenanceMode } from '@/actions/geoBlockAction';

export const POST = publicRoute(async (request, { data }) => {
  const result = await checkMaintenanceMode();
  return result;
});
