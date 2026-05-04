import { logger } from '#configs/logger.js';
import { Router } from 'express';
import { UserController } from './users.controller.js';
import { UserService } from './users.service.js';
import { UserRepository } from './users.repository.js';
import { UserRoute } from './users.route.js';

class UserContainer {
    private static instance: UserContainer | null = null;
    private readonly logger = logger;
    private router: Router | null = null;
    private userController: UserController | null = null;
    private userService: UserService | null = null;
    private userRepository: UserRepository | null = null;

    private constructor() {}

    public static getInstance(): UserContainer {
        if (!UserContainer.instance) {
            UserContainer.instance = new UserContainer();
        }
        return UserContainer.instance;
    }

    public getRouter(): Router {
        if (!this.router) {
            this.logger.debug('UserContainer: Creating UserRoute');
            this.userController = this.getController();
            this.router = new UserRoute(this.userController).getRouter();
        }
        return this.router;
    }

    public getMockController(mockService: UserService) {
        return new UserController(mockService);
    }

    public getMockService(mockRepository: UserRepository) {
        return new UserService(mockRepository);
    }

    public getController() {
        if (!this.userController) {
            this.logger.debug('UserContainer: Creating userController');
            this.userService = this.getService();
            this.userController = new UserController(this.userService);
        }
        return this.userController;
    }

    public getService() {
        if (!this.userService) {
            this.logger.debug('UserContainer: Creating userService');
            this.userRepository = this.getRepository();
            this.userService = new UserService(this.userRepository);
        }
        return this.userService;
    }

    public getRepository() {
        if (!this.userRepository) {
            this.logger.debug('UserContainer: Creating UserRepository');
            this.userRepository = new UserRepository();
        }
        return this.userRepository;
    }

    public reset() {
        logger.debug('UserContainer: Resetting all dependencies');
        this.router = null;
        this.userController = null;
        this.userService = null;
        this.userRepository = null;
    }
}

export const userContainer = UserContainer.getInstance();
