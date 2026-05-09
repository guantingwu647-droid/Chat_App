import { describe, expect, it, vitest } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPresenter from '../../src/components/auth/Login';
import { MemoryRouter } from 'react-router';

describe('LoginPresenter', () => {
    const onSubmit = vitest.fn();

    it('When submit form, should call onSubmit function with form data', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <LoginPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );
        const emailInput = screen.getByPlaceholderText('Email');
        const passwordInput = screen.getByPlaceholderText('Password');
        await userEvent.type(emailInput, 'Hc2wW@example.com');
        await userEvent.type(passwordInput, 'password');
        await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

        expect(onSubmit).toHaveBeenCalledWith({
            email: 'Hc2wW@example.com',
            password: 'password',
        });
    });

    it('When input email is invalid, should show error message', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <LoginPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );
        const emailInput = screen.getByPlaceholderText('Email');
        await userEvent.type(emailInput, 'invalid_email');

        expect(
            screen.getByText(/Please enter a valid email address/i),
        ).toBeInTheDocument();
    });

    it('When input password is invalid, should show error message', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <LoginPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );
        const passwordInput = screen.getByPlaceholderText('Password');
        await userEvent.type(passwordInput, 'invalid_password');

        expect(
            screen.getByText(
                /Password must include at least one uppercase letter, one lowercase letter, one number, and one special character/i,
            ),
        ).toBeInTheDocument();
    });

    it('When input password is valid, should not show error message', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <LoginPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );
        const passwordInput = screen.getByPlaceholderText('Password');
        await userEvent.type(passwordInput, 'Validpassword123?');

        expect(screen.queryByTestId('form-error')).not.toBeInTheDocument();
    });

    it('When input email is valid, should not show error message', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <LoginPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );
        const emailInput = screen.getByPlaceholderText('Email');
        await userEvent.type(emailInput, 'Hc2wW@example.com');

        expect(screen.queryByTestId('form-error')).not.toBeInTheDocument();
    });

    it('When submit form, should show loading spinner', () => {
        const loading = true;
        const submitError = null;

        render(
            <MemoryRouter>
                <LoginPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );

        expect(screen.getByTestId('spinner')).toBeInTheDocument();
    });

    it('When submit form with error, should show error message', () => {
        const loading = false;
        const submitError = 'Error message';

        render(
            <MemoryRouter>
                <LoginPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );

        expect(screen.getByTestId('form-error')).toHaveTextContent(submitError);
    });
});
