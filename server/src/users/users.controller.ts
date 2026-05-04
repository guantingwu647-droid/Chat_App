import { NextFunction, Request, Response } from 'express';
import { UserService } from './users.service.js';
import { clearCookie, createCookieOptions, sendCookie } from '#utils/cookie.js';
import { env } from '#configs/env.js';
import { createToken } from '#utils/token.js';
import { BaseController } from '#base-classes/controller.js';
import { UserDto } from './users.dto.js';

export class UserController extends BaseController {
    constructor(private readonly userService: UserService) {
        super();
    }

    async signup(req: Request, res: Response, _next: NextFunction) {
        await this.userService.register(req.body);
        const data = { message: 'Signup successfully' };
        const successResponse = { res, data, statusCode: 201 };
        this.ok(successResponse);
    }

    async login(req: Request, res: Response, _next: NextFunction) {
        const user = await this.userService.login(req.body);
        const payload = {
            sub: user.id.toString(),
            token_version: user.token_version,
        };
        const accessToken = await createToken(
            payload,
            env.ACCESS_TOKEN_SECRET,
            env.ACCESS_TOKEN_EXPIRES_IN,
        );
        const refreshToken = await createToken(
            payload,
            env.REFRESH_TOKEN_SECRET,
            env.REFRESH_TOKEN_EXPIRES_IN,
        );
        const cookieOptions = createCookieOptions({
            maxAge: 24 * 60 * 60 * 1000 * 7,
        });

        sendCookie(res, 'refresh_token', refreshToken, cookieOptions);
        sendCookie(res, 'access_token', accessToken, cookieOptions);
        const userDto = UserDto.fromUser(user);
        const data = {
            user: userDto,
            message: 'Login successfully',
        };
        const successResponse = { res, data };
        this.ok(successResponse);
    }

    async refresh(req: Request, res: Response, _next: NextFunction) {
        const user = await this.userService.refresh(req.user);
        const payload = {
            sub: user.id.toString(),
            token_version: user.token_version,
        };
        const accessToken = await createToken(
            payload,
            env.ACCESS_TOKEN_SECRET,
            env.ACCESS_TOKEN_EXPIRES_IN,
        );
        // Refresh token rotation
        const refreshToken = await createToken(
            payload,
            env.REFRESH_TOKEN_SECRET,
            env.REFRESH_TOKEN_EXPIRES_IN,
        );
        const cookieOptions = createCookieOptions({
            maxAge: 24 * 60 * 60 * 1000 * 7,
        });

        sendCookie(res, 'refresh_token', refreshToken, cookieOptions);
        sendCookie(res, 'access_token', accessToken, cookieOptions);
        const data = { message: 'Refresh successfully' };
        const successResponse = { res, data };
        this.ok(successResponse);
    }
    async logout(_req: Request, res: Response, _next: NextFunction) {
        // Clear cookies
        clearCookie(res, 'refresh_token');
        clearCookie(res, 'access_token');
        const data = { message: 'Logout successfully' };
        const successResponse = { res, data };
        this.ok(successResponse);
    }

    async logoutAll(req: Request, res: Response, _next: NextFunction) {
        const logoutInfo = {
            sub: req.user.sub,
            token_version: req.user.token_version,
        };
        await this.userService.logoutAll(logoutInfo);
        const data = { message: 'Logout all successfully' };
        const successResponse = { res, data };
        this.ok(successResponse);
    }
}
