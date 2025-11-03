import { withRoleAuthorization } from '@/hooks/withRoleAuthorization';
import { bannerService } from '@/services/bannerService';
import { BannersClient } from './banners';

async function BannersServer() {
  try {
    const banners = await bannerService.getBanners();

    return <BannersClient banners={banners.data} />;
  } catch {
    return <BannersClient banners={[]} />;
  }
}

export default withRoleAuthorization(BannersServer, 'A2');
