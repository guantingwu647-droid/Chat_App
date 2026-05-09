import z from 'zod';

const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const LoginSchema = z.object({
    email: z
        .email({ message: 'Please enter a valid email address' })
        .transform((email) => email.toLowerCase()),

    password: z
        .string()
        .min(8, { message: 'Password must be at least 8 characters long' })
        .regex(passwordRegex, {
            message:
                'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character',
        }),
});

export type LoginFormData = z.infer<typeof LoginSchema>;
