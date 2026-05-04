import { env } from '#configs/env.js';
import { logger } from '#configs/logger.js';
import { BadRequestError } from '#errors/bad-request.js';
import { UnauthorizedError } from '#errors/unauthorized.js';
import { Payload } from '#types/index.js';
import { comparePassword, hashPassword } from '#utils/password.js';
import { LoginUserType } from './schema/login.js';
import { CreateUserType } from './schema/register.js';
import { UserRepository } from './users.repository.js';

export class UserService {
    constructor(private readonly repository: UserRepository) {}

    async register(data: CreateUserType) {
        const existUser = await this.repository.getByEmail(data.email);
        if (existUser) {
            logger.warn(
                `UserService register: User already exist with email ${data.email}`,
            );
            // Simulate successful registration
            await new Promise((resolve) => setTimeout(resolve, 1000));
            return;
        }
        data.password = await hashPassword(data.password, env.SALT_ROUNDS);
        return this.repository.create(data);
    }

    async login(loginInfo: LoginUserType) {
        const user = await this.repository.getByEmail(loginInfo.email);
        if (!user) {
            logger.warn(
                `UserService login: User not found with email ${loginInfo.email}`,
            );
            throw new BadRequestError('Email or password not correct');
        }
        const isMatch = await comparePassword(
            loginInfo.password,
            user.password,
        );
        if (!isMatch) {
            logger.warn(
                `UserService login: Password not match with email ${loginInfo.email}`,
            );
            throw new BadRequestError('Email or password not correct');
        }
        return user;
    }

    async logoutAll(logoutInfo: Payload) {
        const existUser = await this.repository.getById(Number(logoutInfo.sub));
        if (!existUser) {
            logger.warn(
                `UserService logoutAll: User not found with id ${logoutInfo.sub}`,
            );
            throw new UnauthorizedError('Unauthorized');
        }
        if (existUser.token_version !== logoutInfo.token_version) {
            logger.warn(
                `UserService logoutAll: Token version not match with user id ${logoutInfo.sub}`,
            );
            throw new UnauthorizedError('Unauthorized');
        }
        await this.repository.update(Number(logoutInfo.sub), {
            token_version: logoutInfo.token_version + 1,
        });
    }

    async refresh(refreshInfo: Payload) {
        const existUser = await this.repository.getById(
            Number(refreshInfo.sub),
        );
        if (!existUser) {
            logger.warn(
                `UserService refresh: User not found with id ${refreshInfo.sub}`,
            );
            throw new UnauthorizedError('Unauthorized');
        }
        if (existUser.token_version !== refreshInfo.token_version) {
            logger.warn(
                `UserService refresh: Token version not match with user id ${refreshInfo.sub}`,
            );
            throw new UnauthorizedError('Unauthorized');
        }
        return existUser;
    }
}
