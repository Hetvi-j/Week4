// errors.js

// Create reusable custom error
export function createError( statusCode, message, code ) {
    return {
        statusCode,
        message,
        code
    };
}

// Centralized error handler
export function handleError( res, error ) {

    console.error(error);
    const statusCode = error.statusCode || 500;
    const message = error.message || "Internal Server Error";
    const code = error.code || "INTERNAL_SERVER_ERROR";

    res.statusCode = statusCode;    // Send consistent JSON response

    res.setHeader( "Content-Type", "application/json" );

    return res.end(
        JSON.stringify({
            error: message,
            code: code
        })
    );
}