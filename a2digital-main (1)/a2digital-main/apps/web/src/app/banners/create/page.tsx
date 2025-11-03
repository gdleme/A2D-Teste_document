import { withRoleAuthorization } from '@/hooks/withRoleAuthorization';
import { CreateBannerClient } from './create';

function CreateBannerServer() {
  return <CreateBannerClient />;
}

export default withRoleAuthorization(CreateBannerServer, 'A2');
