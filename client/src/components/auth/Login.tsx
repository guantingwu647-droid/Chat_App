import { Link } from 'react-router';
import useFormData from '../../hooks/useFormData';
import { LoginSchema, type LoginFormData } from '../../schemas/login';
import Button from '../common/Button';
import Form from '../form/Form';
import FormError from '../form/FormError';
import Input from '../form/Input';
import InputGroup from '../form/InputGroup';
import Spinner from '../common/Spinner';

type Props = {
    onSubmit: (params: LoginFormData) => Promise<void>;
    loading: boolean;
    submitError: string | null;
};

const LoginPresenter = ({ onSubmit, loading, submitError }: Props) => {
    const { formData, error, onChange } = useFormData<LoginFormData>({
        initialValue: {
            email: '',
            password: '',
        },
        schemaValidater: LoginSchema,
    });

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        await onSubmit(formData);
    };
    return (
        <Form onSubmit={handleSubmit}>
            <Form.Head>
                <h1 className="text-2xl font-bold">Login</h1>
            </Form.Head>
            <Form.Content>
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
                    variant="primary"
                    size="md"
                    disabled={loading}
                >
                    {loading ? <Spinner size="sm" /> : 'Submit'}
                </Button>
                {submitError && <FormError>{submitError}</FormError>}
                <p className="text-sm">Don&apos;t have an account?</p>
                <Link
                    to="/signup"
                    className="text-sm hover:underline hover:text-blue-500"
                >
                    Signup
                </Link>
            </Form.Footer>
        </Form>
    );
};

export default LoginPresenter;
