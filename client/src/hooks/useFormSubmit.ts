import { useState } from 'react';
import type { ZodType } from 'zod';

type Props<T extends Record<string, any>> = {
    onSubmit: (params: T) => Promise<any>;
    schemaValidater: ZodType<T>;
};

const useFormSubmit = <T extends Record<string, any>>({
    onSubmit,
    schemaValidater,
}: Props<T>) => {
    // Form submit state
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState<boolean>(false);

    // Form submit handler
    const handleSubmit = async (params: T) => {
        setLoading(true);
        setError(null);
        setIsSuccess(false);
        const result = schemaValidater.safeParse(params);
        if (!result.success) {
            setError(result.error.issues[0].message);
            setLoading(false);
            return;
        }
        try {
            await onSubmit(params);
            setIsSuccess(true);
        } catch (error) {
            console.log(`Error submitting form: ${JSON.stringify(error)}`);
            setError((error as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return { loading, submitError: error, isSuccess, onSubmit: handleSubmit };
};

export default useFormSubmit;
