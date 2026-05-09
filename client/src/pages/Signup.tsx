import { Navigate } from 'react-router';
import { register } from '../api/auth';
import SignupPresenter from '../components/auth/Signup';
import useFormSubmit from '../hooks/useFormSubmit';
import Container from '../layouts/Container';
import { SignupSchema, type SignupFormData } from '../schemas/signup';

const SignupPage = () => {
    const { submitError, isSuccess, loading, onSubmit } =
        useFormSubmit<SignupFormData>({
            onSubmit: async (formData: SignupFormData) => {
                await register(formData);
            },
            schemaValidater: SignupSchema,
        });

    if (isSuccess) return <Navigate to="/login" />;
    return (
        <Container>
            <SignupPresenter
                loading={loading}
                submitError={submitError}
                onSubmit={onSubmit}
            />
        </Container>
    );
};

export default SignupPage;
