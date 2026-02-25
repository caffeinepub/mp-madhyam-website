import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { Toaster } from '@/components/ui/sonner';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ContactPage from './pages/ContactPage';
import AdminPanel from './pages/AdminPanel';
import ProfileSetup from './components/ProfileSetup';
import GradationListPage from './pages/GradationListPage';
import TenderPage from './pages/TenderPage';
import EmployeeAssetsPage from './pages/EmployeeAssetsPage';

// Root layout with Header and Footer
function RootLayout() {
  return (
    <>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <Toaster />
      <ProfileSetup />
    </>
  );
}

// Router setup
const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services',
  component: ServicesPage,
});

const serviceDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services/$serviceId',
  component: ServiceDetailPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPanel,
});

const gradationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/gradation',
  component: GradationListPage,
});

const tenderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tender',
  component: TenderPage,
});

const employeeAssetsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/employee-assets',
  component: EmployeeAssetsPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  servicesRoute,
  serviceDetailRoute,
  contactRoute,
  adminRoute,
  gradationRoute,
  tenderRoute,
  employeeAssetsRoute,
]);

const router = createRouter({
  routeTree,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
