import { createBrowserRouter, redirect, Outlet } from 'react-router';
import { Layout } from './Layout';
import Home from './pages/Home';
import ServicesPage from './pages/Services';
import PortfolioPage from './pages/Portfolio';
import AboutPage from './pages/About';
import ProcessPage from './pages/Process';
import ContactPage from './pages/Contact';
import CRMLogin from './pages/crm/CRMLogin';
import CRMLayout from './pages/crm/CRMLayout';
import CRMDashboard from './pages/crm/CRMDashboard';
import CRMCustomers from './pages/crm/CRMCustomers';
import CRMLeads from './pages/crm/CRMLeads';
import CRMTasks from './pages/crm/CRMTasks';
import CRMAnalytics from './pages/crm/CRMAnalytics';

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      {
        path: '/',
        Component: Home,
      },
      {
        path: '/services',
        Component: ServicesPage,
      },
      {
        path: '/portfolio',
        Component: PortfolioPage,
      },
      {
        path: '/about',
        Component: AboutPage,
      },
      {
        path: '/process',
        Component: ProcessPage,
      },
      {
        path: '/contact',
        Component: ContactPage,
      },
      {
        path: '/crm/login',
        Component: CRMLogin,
      },
      {
        path: '/crm',
        Component: CRMLayout,
        children: [
          { index: true, loader: () => redirect('/crm/dashboard') },
          { path: 'dashboard', Component: CRMDashboard },
          { path: 'customers', Component: CRMCustomers },
          { path: 'leads', Component: CRMLeads },
          { path: 'tasks', Component: CRMTasks },
          { path: 'analytics', Component: CRMAnalytics },
        ],
      },
    ],
  },
]);
