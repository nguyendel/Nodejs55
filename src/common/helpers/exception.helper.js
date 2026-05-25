// Bad request: 400
// export class BadRequestError extends Error {
//     statusCode = 400;
//     name = "BadRequestError";
//     constructor(message) {
//         super(message);
//     }
// }

import { statusCodes } from "./status-code.helper.js";

// Bad request: 400 - lay tu ham statusCodes status-code.helper.js
export class BadRequestError extends Error {
    statusCode = statusCodes.BAD_REQUEST;
    name = "BadRequestError";
    constructor(message = "Bad request error") {
        super(message);
    }
}

// Unauthorized: 401
export class UnauthorizedError extends Error {
    statusCode = statusCodes.UNAUTHORIZED;
    name = "UnauthorizedError";
    constructor(message = "Unauthorized error") {
        super(message);
    }
}

// Forbidden: 403
export class ForbiddenError extends Error {
    statusCode = statusCodes.FORBIDDEN;
    name = "ForbiddenError";
    constructor(message = "Forbidden error") {
        super(message);
    }
}

// Not found: 404
export class NotFoundError extends Error {
    statusCode = statusCodes.NOT_FOUND;
    name = "NotFoundError";
    constructor(message = "Not found error") {
        super(message);
    }
}

// Internal server error: 500
export class InternalServerError extends Error {
    statusCode = statusCodes.INTERNAL_SERVER_ERROR;
    name = "InternalServerError";
    constructor(message = "Internal server error") {
        super(message);
    }
}
