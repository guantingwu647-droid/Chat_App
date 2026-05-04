import { logger } from '#configs/logger.js';
import { SuccessResponse } from '#types/index.js';
import { responseEnvelope } from '#utils/response-envelope.js';
import { sendSuccessResponse } from '#utils/send-response.js';

export class BaseController {
    protected readonly logger = logger;

    protected ok<T>({ res, data, statusCode }: SuccessResponse<T>) {
        return sendSuccessResponse(
            res,
            responseEnvelope({
                state: 'success',
                data,
            }),
            statusCode,
        );
    }
}
