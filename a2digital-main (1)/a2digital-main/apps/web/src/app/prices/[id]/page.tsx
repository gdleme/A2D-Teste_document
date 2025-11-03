import { withRoleAuthorization } from '@/hooks/withRoleAuthorization';
import React from 'react';
import { PriceViewClient } from './update';

function PriceViewServer() {
  return <PriceViewClient />;
}

export default withRoleAuthorization(PriceViewServer, 'A2');
