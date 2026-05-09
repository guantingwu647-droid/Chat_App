import { Link } from 'react-router';
import useFormData from '../../hooks/useFormData';
import { SignupSchema, type SignupFormData } from '../../schemas/signup';
import Button from '../common/Button';
import Form from '../form/Form';
import FormError from '../form/FormError';
import Input from '../form/Input';
import InputGroup from '../form/InputGroup';
import Spinner from '../common/Spinner';

type Props = {
    onSubmit: (params: SignupFormData) => Promise<void>;
    loading: boolean;
    submitError: string | null;
};

const SignupPresenter = ({ loading, submitError, onSubmit }: Props) => {
    const { formData, error, onChange } = useFormData<SignupFormData>({
        initialValue: {
            username: '',
            email: '',
            password: '',
        },
        schemaValidater: SignupSchema,
    });

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        await onSubmit(formData);
    };

    return (
        <Form onSubmit={handleSubmit}>
            <Form.Head>
                <h1 className="text-2xl font-bold">Signup</h1>
            </Form.Head>
            <Form.Content>
                <InputGroup name="username" label="Name">
                    <Input
                        placeholder="Name"
                        name="username"
                        type="text"
                        onChange={onChange}
                        value={formData.username}
                    />
                    {error.username && <FormError>{error.username}</FormError>}
                </InputGroup>
                <InputGroup name="email" label="Email">
                    <Input
                        placeholder="Email"
                        name="email"
                        type="email"
                        onChange={onChange}
                        value={formData.email}
                    />
                    {error.email && <FormError>{error.email}</FormError>}
                </InputGroup>
                <InputGroup name="password" label="Password">
                    <Input
                        placeholder="Password"
                        name="password"
                        type="password"
                        onChange={onChange}
                        value={formData.password}
                    />
                    {error.password && <FormError>{error.password}</FormError>}
                </InputGroup>
            </Form.Content>
            <Form.Footer>
                <Button
                    type="submit"
                    disabled={loading}
                    variant="primary"
                    size="md"
                >
                    {loading ? <Spinner size="sm" /> : 'Submit'}
                </Button>
                {submitError && <FormError>{submitError}</FormError>}
                <p className="text-sm">Already have an account?</p>
                <Link
                    to="/login"
                    className="text-sm hover:underline hover:text-blue-500"
                >
                    Login
                </Link>
            </Form.Footer>
        </Form>
    );
};

export default SignupPresenter;
