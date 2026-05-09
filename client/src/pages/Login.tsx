import { Navigate } from 'react-router';
import { login } from '../api/auth';
import LoginPresenter from '../components/auth/Login';
import useFormSubmit from '../hooks/useFormSubmit';
import Container from '../layouts/Container';
import { LoginSchema, type LoginFormData } from '../schemas/login';

const LoginPage = () => {
    const { loading, isSuccess, submitError, onSubmit } =
        useFormSubmit<LoginFormData>({
            onSubmit: async (formData: LoginFormData) => {
                await login(formData);
            },
            schemaValidater: LoginSchema,
        });

    if (isSuccess) return <Navigate to="/" />;
    return (
        <Container>
            <LoginPresenter
                loading={loading}
                submitError={submitError}
                onSubmit={onSubmit}
            />
        </Container>
    );
};

export default LoginPage;
