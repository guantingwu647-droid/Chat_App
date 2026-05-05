import { createLoginInfo, createRegisterInfo } from '#__tests__/utils/user.js';
import { dbConnect } from '#db/index.js';
import { userContainer } from '#users/users.container.js';
import { UserController } from '#users/users.controller.js';
import { UserDto } from '#users/users.dto.js';
import { initUserModel, UserModel } from '#users/users.model.js';
import { hashPassword } from '#utils/password.js';
import { responseEnvelope } from '#utils/response-envelope.js';
import { NextFunction, Request, Response } from 'express';
import { Sequelize } from 'sequelize';
import { afterAll, beforeAll, describe, expect, it, vitest } from 'vitest';

describe('User Integration Test', () => {
    let userModel: typeof UserModel;
    let controller: UserController;

    beforeAll(async () => {
        const sequelize = (await dbConnect()) as Sequelize;
        userModel = initUserModel(sequelize);
        controller = userContainer.getController();
    }, 10000);

    const mockRequest = {
        method: 'POST',
        path: '/api/v1/auth/register',
        ip: '127.0.0.1',
    } as Request;

    const mockNext = vitest.fn() as unknown as NextFunction;

    describe('Register User', () => {
        afterAll(async () => {
            await userModel.destroy({ truncate: true });
        }, 10000);

        it('When register user with valid credential,should response with status 201 and success message', async () => {
            const registerData = createRegisterInfo();
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
            } as unknown as Response;

            mockRequest.body = registerData;
            await controller.signup(mockRequest, mockResponse, mockNext);
            const createdUser = await userModel.findOne({
                where: { email: registerData.email },
            });

            expect(mockResponse.status).toHaveBeenCalledWith(201);
            expect(mockResponse.json).toHaveBeenCalledWith({
                ...responseEnvelope({
                    state: 'success',
                    data: {
                        message: 'Signup successfully',
                    },
                }),
                meta: {
                    timestamp: expect.any(String),
                },
            });
            // Verify user created
            expect(createdUser).toMatchObject({
                username: registerData.username,
                email: registerData.email,
                password: registerData.password,
            });
        }, 10000);

        it('When register user with duplicate email,should response with status 201 and success message', async () => {
            const registerData = createRegisterInfo();
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
            } as unknown as Response;

            mockRequest.body = registerData;
            await controller.signup(mockRequest, mockResponse, mockNext);

            expect(mockResponse.status).toHaveBeenCalledWith(201);
            expect(mockResponse.json).toHaveBeenCalledWith({
                ...responseEnvelope({
                    state: 'success',
                    data: {
                        message: 'Signup successfully',
                    },
                }),
                meta: {
                    timestamp: expect.any(String),
                },
            });
        }, 10000);
    });

    describe('Login User', () => {
        let email: string;
        let password: string;
        // Create user for login
        beforeAll(async () => {
            const registerData = createRegisterInfo();
            const hashedPassword = await hashPassword(registerData.password);
            const createdUser = await userModel.create({
                ...registerData,
                password: hashedPassword,
            });

            expect(createdUser).toMatchObject({
                username: registerData.username,
                email: registerData.email,
                password: hashedPassword,
            });

            email = registerData.email;
            password = registerData.password;
        }, 10000);

        afterAll(async () => {
            await userModel.destroy({ truncate: true });
        }, 10000);

        it('When login user with valid credential,should response with status 200 and success message', async () => {
            const loginData = createLoginInfo({
                email: email.toLowerCase(),
                password,
            });

            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
                cookie: vitest.fn(),
            } as unknown as Response;

            mockRequest.body = loginData;
            await controller.login(mockRequest, mockResponse, mockNext);
            const loginUser = (await userModel.findOne({
                where: { email: loginData.email.toLowerCase() },
            })) as UserModel;

            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                ...responseEnvelope({
                    state: 'success',
                    data: {
                        user: UserDto.fromUser(loginUser),
                        message: 'Login successfully',
                    },
                }),
                meta: {
                    timestamp: expect.any(String),
                },
            });
            // Verify cookie
            expect(mockResponse.cookie).toHaveBeenCalledWith(
                'access_token',
                expect.any(String),
                expect.any(Object),
            );
            expect(mockResponse.cookie).toHaveBeenCalledWith(
                'refresh_token',
                expect.any(String),
                expect.any(Object),
            );
        }, 10000);

        it('When login user with not existing email,should throw BadRequestError', async () => {
            const loginData = createLoginInfo({
                email: '9VYXu@example.com',
                password,
            });
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
            } as unknown as Response;

            mockRequest.body = loginData;
            await expect(
                controller.login(mockRequest, mockResponse, mockNext),
            ).rejects.toThrow('Email or password not correct');
        }, 10000);

        it('When login user with wrong password,should throw BadRequestError', async () => {
            const loginData = createLoginInfo({
                email,
                password: password + '1',
            });
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
            } as unknown as Response;

            mockRequest.body = loginData;
            await expect(
                controller.login(mockRequest, mockResponse, mockNext),
            ).rejects.toThrow('Email or password not correct');
        }, 10000);
    });

    describe('Logout User', () => {
        it('When logout user,should response with status 200 and success message', async () => {
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
                clearCookie: vitest.fn(),
            } as unknown as Response;

            await controller.logout(mockRequest, mockResponse, mockNext);

            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                ...responseEnvelope({
                    state: 'success',
                    data: {
                        message: 'Logout successfully',
                    },
                }),
                meta: {
                    timestamp: expect.any(String),
                },
            });
            // Verify cookie
            expect(mockResponse.clearCookie).toHaveBeenCalledWith(
                'access_token',
                expect.any(Object),
            );
            expect(mockResponse.clearCookie).toHaveBeenCalledWith(
                'refresh_token',
                expect.any(Object),
            );
        }, 10000);
    });

    describe('Refresh Token', () => {
        let sub: string;
        // Create user for refresh
        beforeAll(async () => {
            const registerData = createRegisterInfo();
            const hashedPassword = await hashPassword(registerData.password);
            const createdUser = await userModel.create({
                ...registerData,
                password: hashedPassword,
            });

            expect(createdUser).toMatchObject({
                username: registerData.username,
                email: registerData.email,
                password: hashedPassword,
            });

            sub = createdUser.id.toString();
        }, 10000);

        afterAll(async () => {
            await userModel.destroy({ truncate: true });
        }, 10000);

        it('When refresh token,should response with status 200 and success message', async () => {
            const payload = { sub, token_version: 1, iat: 1, exp: 1 };
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
                cookie: vitest.fn(),
            } as unknown as Response;
            mockRequest.user = payload;

            await controller.refresh(mockRequest, mockResponse, mockNext);

            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                ...responseEnvelope({
                    state: 'success',
                    data: {
                        message: 'Refresh successfully',
                    },
                }),
                meta: {
                    timestamp: expect.any(String),
                },
            });
            // Verify cookie
            expect(mockResponse.cookie).toHaveBeenCalledWith(
                'access_token',
                expect.any(String),
                expect.any(Object),
            );
            expect(mockResponse.cookie).toHaveBeenCalledWith(
                'refresh_token',
                expect.any(String),
                expect.any(Object),
            );
        }, 10000);

        it('When refresh token with not existing user,should throw UnauthorizedError', async () => {
            const payload = { sub: '100', token_version: 1, iat: 1, exp: 1 };
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
            } as unknown as Response;
            mockRequest.user = payload;

            await expect(
                controller.refresh(mockRequest, mockResponse, mockNext),
            ).rejects.toThrow('Unauthorized');
        }, 10000);

        it('When refresh token with wrong token version,should throw UnauthorizedError', async () => {
            const payload = { sub, token_version: 2, iat: 1, exp: 1 };
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
            } as unknown as Response;
            mockRequest.user = payload;

            await expect(
                controller.refresh(mockRequest, mockResponse, mockNext),
            ).rejects.toThrow('Unauthorized');
        }, 10000);
    });

    describe('LogoutAll User', () => {
        let sub: string;
        // Create user for refresh
        beforeAll(async () => {
            const registerData = createRegisterInfo();
            const hashedPassword = await hashPassword(registerData.password);
            const createdUser = await userModel.create({
                ...registerData,
                password: hashedPassword,
            });

            expect(createdUser).toMatchObject({
                username: registerData.username,
                email: registerData.email,
                password: hashedPassword,
            });

            sub = createdUser.id.toString();
        }, 10000);

        afterAll(async () => {
            await userModel.destroy({ truncate: true });
        }, 10000);

        it('When logout all user,should response with status 200 and success message', async () => {
            const payload = { sub, token_version: 1, iat: 1, exp: 1 };
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
            } as unknown as Response;
            mockRequest.user = payload;

            await controller.logoutAll(mockRequest, mockResponse, mockNext);

            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith({
                ...responseEnvelope({
                    state: 'success',
                    data: {
                        message: 'Logout all successfully',
                    },
                }),
                meta: {
                    timestamp: expect.any(String),
                },
            });
        }, 10000);

        it('When logout all user with not existing user,should throw UnauthorizedError', async () => {
            const payload = { sub: '100', token_version: 2, iat: 1, exp: 1 };
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
            } as unknown as Response;
            mockRequest.user = payload;

            await expect(
                controller.logoutAll(mockRequest, mockResponse, mockNext),
            ).rejects.toThrow('Unauthorized');
        }, 10000);

        it('When logout all user with wrong token version,should throw UnauthorizedError', async () => {
            const payload = { sub, token_version: 200, iat: 1, exp: 1 };
            const mockResponse = {
                status: vitest.fn().mockReturnThis(),
                json: vitest.fn(),
            } as unknown as Response;
            mockRequest.user = payload;

            await expect(
                controller.logoutAll(mockRequest, mockResponse, mockNext),
            ).rejects.toThrow('Unauthorized');
        }, 10000);
    });
});
