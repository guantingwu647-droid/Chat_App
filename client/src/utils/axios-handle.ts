import type { AxiosResponse } from 'axios';

export type Execute<T> = (params: T) => Promise<AxiosResponse>;

export type AppError = {
    message: string;
    status?: number;
    code?: string;
    data?: any;
};

export const axiosHandle = <T, R = any>(execute: Execute<T>) => {
    return async (params: T): Promise<R> => {
        try {
            const response = await execute(params);
            return response.data;
        } catch (error: any) {
            let formattedError: AppError;

            if (error.response) {
                // Server responded with a non-2xx status
                formattedError = {
                    message: error.response.data?.message || 'Server Error',
                    status: error.response.status,
                    data: error.response.data,
                };
            } else if (error.request) {
                // Request was made but no response received (Network issues)
                formattedError = {
                    message:
                        'No response from server. Please check your connection.',
                    code: 'NETWORK_ERROR',
                };
            } else {
                // Something went wrong setting up the request
                formattedError = {
                    message: error.message || 'An unexpected error occurred.',
                };
            }

            // CRITICAL: Rethrow the formatted error so the caller can catch it
            throw formattedError;
        }
    };
};
