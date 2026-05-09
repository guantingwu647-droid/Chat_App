import winston, { format, transports } from 'winston';
import { env } from './env.js';
import { Logtail } from '@logtail/node';
import { LogtailTransport } from '@logtail/winston';

const { combine, timestamp, errors, printf, json } = format;

const centralLog = new Logtail(env.CENTRAL_LOG_TOKEN);

const devFormat = printf(({ level, message, service, timestamp }: any) => {
    return `${timestamp} ${service} [${level}]: ${message}`;
});

const logFormat =
    env.NODE_ENV === 'development' ? combine(timestamp(), devFormat) : json();

// Define transports
const activeTransports: winston.transport[] = [new transports.Console()];

// Only add Logtail if we are NOT in a test environment
if (env.NODE_ENV !== 'test') {
    activeTransports.push(new LogtailTransport(centralLog));
}

export const logger = winston.createLogger({
    level: env.LOG_LEVEL,
    defaultMeta: { service: 'ChatApp_Server' },
    format: combine(logFormat, errors({ stack: true })),
    transports: activeTransports,
    exceptionHandlers: [
        new transports.Console(),
        new LogtailTransport(centralLog),
    ],
    rejectionHandlers: [
        new transports.Console(),
        new LogtailTransport(centralLog),
    ],
});

// Handle logger error
logger.on('error', (err: any) => {
    console.error(`Logging Error: ${err}`);
});

logger.info('Logger initialized');
centralLog.flush();
