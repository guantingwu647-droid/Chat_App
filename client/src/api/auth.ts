import { userInstance } from '../configs/axios';
import type { LoginFormData } from '../schemas/login';
import type { SignupFormData } from '../schemas/signup';
import { axiosHandle } from '../utils/axios-handle';

export const login = axiosHandle<LoginFormData>(
    async (loginInfo: LoginFormData) => {
        const response = await userInstance.post('/login', loginInfo);
        return response;
    },
);

export const register = axiosHandle<SignupFormData>(
    async (registerInfo: SignupFormData) => {
        const response = await userInstance.post('/register', registerInfo);
        return response;
    },
);
