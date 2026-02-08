import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { UsersPage } from '../pages/UsersPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/users',
    element: <UsersPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
