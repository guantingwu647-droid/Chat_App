import { Link, useNavigate } from 'react-router';
import Container from '../layouts/Container';
import Button from '../components/common/Button';

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <Container>
            <div className="w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-lg ring-1 ring-gray-200">
                <div className="mb-6">
                    <h1 className="text-7xl font-extrabold tracking-tight text-gray-900">
                        404
                    </h1>
                    <p className="mt-3 text-lg font-medium text-gray-700">
                        Page not found
                    </p>
                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Sorry, the page you are looking for does not exist or
                        may have been moved.
                    </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Button variant="light" onClick={() => navigate(-1)}>
                        Go Back
                    </Button>
                    <Link to="/">
                        <Button variant="dark">Back to Home</Button>
                    </Link>
                </div>
            </div>
        </Container>
    );
};

export default NotFoundPage;
