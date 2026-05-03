import { env } from '#configs/env.js';
import { logger } from '#configs/logger.js';
import { initUserModel } from '#users/users.model.js';
import { subscribeShutdown } from '#utils/shutdown.js';
import { Sequelize } from 'sequelize';

let sequelize: Sequelize;

export const dbConnect = async () => {
    const startTime = Date.now();

    // Connect to the MySQL server (without the database name)
    const initialSequelize = new Sequelize({
        dialect: 'mysql',
        host: env.DB_HOST,
        port: env.DB_PORT,
        username: env.DB_USER,
        password: env.DB_PASSWORD,
    });

    try {
        // Create the database if it does not exist
        await initialSequelize.query(
            `CREATE DATABASE IF NOT EXISTS \`${env.DB_NAME}\`;`,
        );
        logger.info(
            `Database '${env.DB_NAME}' checked or created successfully.`,
        );

        // Connect to the actual database
        sequelize = new Sequelize({
            dialect: 'mysql',
            host: env.DB_HOST,
            port: env.DB_PORT,
            username: env.DB_USER,
            password: env.DB_PASSWORD,
            database: env.DB_NAME,
        });

        await sequelize.authenticate();
        const endTime = Date.now();
        const connectionTime = endTime - startTime;
        subscribeShutdown(() => dbDisconnect());
        initUserModel(sequelize);
        logger.info(`Database connection time: ${connectionTime} ms`);
        logger.info('Database connected successfully');
    } catch (error) {
        const endTime = Date.now();
        const connectionTime = endTime - startTime;
        logger.error(
            `Unable to connect or create the database after ${connectionTime} ms:`,
            error,
        );
    }
};

export const dbDisconnect = async () => {
    await sequelize.close();
    logger.info('Database disconnected successfully');
};
