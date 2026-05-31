import { Navigate, Outlet, createRoute, createRouter } from '@tanstack/react-router'
import { rootRoute } from '@/routes/__root'
import { useAuthStore } from '@/lib/auth/use-auth'
import { LoginRoute } from '@/routes/login'
import { WelcomeRoute } from '@/routes/welcome'
import { HomeRoute } from '@/routes/home'
import { ProfileRoute } from '@/routes/profile'
import { StudentChatRoute } from '@/routes/chat.$conversationId'
import { WorkoutRoute } from '@/routes/workout.$sessionId'
import { OfflineRoute } from '@/routes/offline'
import { TrainerLoginRoute } from '@/routes/t/login'
import { TrainerDashboardRoute } from '@/routes/t/dashboard'
import { TrainerStudentsRoute } from '@/routes/t/students'
import { TrainerStudentDetailRoute } from '@/routes/t/students.$studentId'
import { TrainerAssessmentRoute } from '@/routes/t/assessments/new'
import { TrainerPlanBuilderRoute } from '@/routes/t/plans.$planId'
import { TrainerExercisesRoute } from '@/routes/t/exercises'
import { TrainerChatIndexRoute } from '@/routes/t/chat/index'
import { TrainerChatRoute } from '@/routes/t/chat.$conversationId'

function IndexRedirect() {
  const role = useAuthStore((state) => state.role)
  if (role === 'trainer') return <Navigate to="/t/dashboard" />
  if (role === 'student') return <Navigate to="/home" />
  return <Navigate to="/login" />
}

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: IndexRedirect,
})

const loginRoute = createRoute({ getParentRoute: () => rootRoute, path: '/login', component: LoginRoute })
const welcomeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/welcome', component: WelcomeRoute })
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/home', component: HomeRoute })
const profileRoute = createRoute({ getParentRoute: () => rootRoute, path: '/profile', component: ProfileRoute })
const chatRoute = createRoute({ getParentRoute: () => rootRoute, path: '/chat/$conversationId', component: StudentChatRoute })
const workoutRoute = createRoute({ getParentRoute: () => rootRoute, path: '/workout/$sessionId', component: WorkoutRoute })
const offlineRoute = createRoute({ getParentRoute: () => rootRoute, path: '/offline', component: OfflineRoute })
const trainerRootRoute = createRoute({ getParentRoute: () => rootRoute, path: '/t', component: () => <Outlet /> })
const trainerLoginRoute = createRoute({ getParentRoute: () => trainerRootRoute, path: '/login', component: TrainerLoginRoute })
const trainerDashboardRoute = createRoute({ getParentRoute: () => trainerRootRoute, path: '/dashboard', component: TrainerDashboardRoute })
const trainerStudentsRoute = createRoute({ getParentRoute: () => trainerRootRoute, path: '/students', component: TrainerStudentsRoute })
const trainerStudentDetailRoute = createRoute({ getParentRoute: () => trainerRootRoute, path: '/students/$studentId', component: TrainerStudentDetailRoute })
const trainerAssessmentRoute = createRoute({ getParentRoute: () => trainerRootRoute, path: '/assessments/new', component: TrainerAssessmentRoute })
const trainerPlanRoute = createRoute({ getParentRoute: () => trainerRootRoute, path: '/plans/$planId', component: TrainerPlanBuilderRoute })
const trainerExercisesRoute = createRoute({ getParentRoute: () => trainerRootRoute, path: '/exercises', component: TrainerExercisesRoute })
const trainerChatIndexRoute = createRoute({ getParentRoute: () => trainerRootRoute, path: '/chat', component: TrainerChatIndexRoute })
const trainerChatRoute = createRoute({ getParentRoute: () => trainerRootRoute, path: '/chat/$conversationId', component: TrainerChatRoute })

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  welcomeRoute,
  homeRoute,
  profileRoute,
  chatRoute,
  workoutRoute,
  offlineRoute,
  trainerRootRoute.addChildren([
    trainerLoginRoute,
    trainerDashboardRoute,
    trainerStudentsRoute,
    trainerStudentDetailRoute,
    trainerAssessmentRoute,
    trainerPlanRoute,
    trainerExercisesRoute,
    trainerChatIndexRoute,
    trainerChatRoute,
  ]),
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
