import { createBrowserRouter } from 'react-router';
import App from '../App';
import NotFoundPage from '../pages/NotFound';
import { lazy, Suspense, type JSX } from 'react';
import Spinner from '../components/common/Spinner';
import Container from '../layouts/Container';

const LoginPage = lazy(() => import('../pages/Login'));
const Signup = lazy(() => import('../pages/Signup'));

const withSuspense = (component: JSX.Element) => (
    <Suspense
        fallback={
            <Container>
                <Spinner size="lg" />
            </Container>
        }
    >
        {component}
    </Suspense>
);

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: 'login',
                element: withSuspense(<LoginPage />),
            },
            {
                path: 'signup',
                element: withSuspense(<Signup />),
            },
        ],
    },
    {
        path: '*',
        element: <NotFoundPage />,
    },
]);
