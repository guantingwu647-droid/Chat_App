import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vitest } from 'vitest';
import SignupPresenter from '../../src/components/auth/Signup';

describe('SignupPresenter', () => {
    const onSubmit = vitest.fn();

    it('When submit form, should call onSubmit function with form data', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <SignupPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );
        const nameInput = screen.getByPlaceholderText('Name');
        const emailInput = screen.getByPlaceholderText('Email');
        const passwordInput = screen.getByPlaceholderText('Password');
        await userEvent.type(nameInput, 'John Doe');
        await userEvent.type(emailInput, 'Hc2wW@example.com');
        await userEvent.type(passwordInput, 'password');
        await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

        expect(onSubmit).toHaveBeenCalledWith({
            username: 'John Doe',
            email: 'Hc2wW@example.com',
            password: 'password',
        });
    });

    it('When input name is invalid, should show error message', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <SignupPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );
        const nameInput = screen.getByPlaceholderText('Name');
        await userEvent.type(nameInput, 'J');

        expect(
            screen.getByText(/Name must be at least 2 characters/i),
        ).toBeInTheDocument();
    });

    it('When input email is invalid, should show error message', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <SignupPresenter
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
                <SignupPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );
        const passwordInput = screen.getByPlaceholderText('Password');
        await userEvent.type(passwordInput, 'passwor');

        expect(
            screen.getByText(/Password must be at least 8 characters/i),
        ).toBeInTheDocument();
    });

    it('When input password is valid, should not show error message', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <SignupPresenter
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
                <SignupPresenter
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

    it('When input name is valid, should not show error message', async () => {
        const loading = false;
        const submitError = null;

        render(
            <MemoryRouter>
                <SignupPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );
        const nameInput = screen.getByPlaceholderText('Name');
        await userEvent.type(nameInput, 'John Doe');

        expect(screen.queryByTestId('form-error')).not.toBeInTheDocument();
    });

    it('When loading, should show loading indicator', async () => {
        const loading = true;
        const submitError = null;

        render(
            <MemoryRouter>
                <SignupPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );

        expect(screen.getByTestId('spinner')).toBeInTheDocument();
    });

    it('When submit form with error, should show error message', async () => {
        const loading = false;
        const submitError = 'Error message';

        render(
            <MemoryRouter>
                <SignupPresenter
                    onSubmit={onSubmit}
                    loading={loading}
                    submitError={submitError}
                />
            </MemoryRouter>,
        );

        expect(screen.getByTestId('form-error')).toBeInTheDocument();
    });
});
