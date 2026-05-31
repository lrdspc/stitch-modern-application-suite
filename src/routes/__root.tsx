import { Outlet, createRootRoute } from '@tanstack/react-router'
import { AppProviders } from '@/app/providers'

export function RootLayout() {
  return (
    <AppProviders>
      <Outlet />
    </AppProviders>
  )
}

export const rootRoute = createRootRoute({
  component: RootLayout,
})
