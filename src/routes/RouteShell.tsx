import type { ReactNode } from 'react'
import {
  AppLayout,
  ContextHeader,
  PrimaryWorkspace,
  SecondaryPanel,
  ProofFooter,
} from '../components/layout/AppLayout'
import { StatusBadge } from '../components/status/StatusBadge'
import { TopNav } from '../components/navigation/TopNav'

type RouteShellProps = {
  title: string
  subtitle: string
  children?: ReactNode
}

export function RouteShell({ title, subtitle, children }: RouteShellProps) {
  return (
    <AppLayout
      appName="Job Notification Tracker"
      progressLabel="Premium"
      status={<StatusBadge tone="neutral">Ready</StatusBadge>}
    >
      <TopNav />

      <ContextHeader title={title} subtitle={subtitle} />

      <PrimaryWorkspace>{children}</PrimaryWorkspace>

      <SecondaryPanel />

      <ProofFooter />
    </AppLayout>
  )
}

