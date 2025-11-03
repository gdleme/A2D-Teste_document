import { withRoleAuthorization } from '@/hooks/withRoleAuthorization';
import { bannerService } from '@/services';
import { notFound } from 'next/navigation';
import UpdateBannerClient from './update';

interface UpdateBannerServerProps {
  params: {
    id: string;
  };
}
async function UpdateBannerServer({ params }: UpdateBannerServerProps) {
  try {
    const banner = await bannerService.getBanner(params.id);

    return <UpdateBannerClient banner={banner} />;
  } catch {
    return notFound();
  }
}

export default withRoleAuthorization(UpdateBannerServer, 'A2');
