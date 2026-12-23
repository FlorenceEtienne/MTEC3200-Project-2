import type { ReactNode } from 'react';

import { EventFlowPage, FlowButton, PageTitle } from '@/components/event-flow-ui';
import type { TemporaryAccountRole } from '@/contexts/temporary-account';
import { useTemporaryAccount } from '@/contexts/temporary-account';
import { router } from 'expo-router';

export function TemporaryRolePage({
  role,
  children,
}: {
  role: TemporaryAccountRole;
  children: ReactNode;
}) {
  const { account } = useTemporaryAccount();

  if (account?.role !== role) {
    return (
      <EventFlowPage>
        <PageTitle>Temporary {role} pages</PageTitle>
        <FlowButton label="Choose account type" onPress={() => router.replace('/')} />
      </EventFlowPage>
    );
  }

  return children;
}
