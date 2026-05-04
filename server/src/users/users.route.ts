import { NextFunction, Request, Response, Router } from 'express';
import { logger } from '#configs/logger.js';
import { UserController } from './users.controller.js';
import { bodySchemaValidator } from '#middlewares/schema/body.js';
import { CreateUserSchema } from './schema/register.js';
import { LoginUserSchema } from './schema/login.js';
import { checkRefreshToken } from '#middlewares/token/refresh.js';

export class UserRoute {
    private readonly logger = logger;
    private router: Router;
    constructor(private readonly userController: UserController) {
        this.router = Router();
        this.registerRoutes();
    }

    public getRouter(): Router {
        return this.router;
    }

    private registerRoutes() {
        this.logger.debug('AuthRoutes: Registering all routes');
        this.router.post(
            '/register',
            bodySchemaValidator(CreateUserSchema),
            (req: Request, res: Response, next: NextFunction) =>
                this.userController.signup(req, res, next),
        );
        this.router.post(
            '/login',
            bodySchemaValidator(LoginUserSchema),
            (req: Request, res: Response, next: NextFunction) =>
                this.userController.login(req, res, next),
        );
        this.router.post(
            '/refresh',
            checkRefreshToken,
            (req: Request, res: Response, next: NextFunction) =>
                this.userController.refresh(req, res, next),
        );
        this.router.post(
            '/logout',
            (req: Request, res: Response, next: NextFunction) =>
                this.userController.logout(req, res, next),
        );
        this.router.post(
            '/logout-all',
            checkRefreshToken,
            (req: Request, res: Response, next: NextFunction) =>
                this.userController.logoutAll(req, res, next),
        );
        this.logger.debug('AuthRoutes: All routes registered successfully');
    }
}
