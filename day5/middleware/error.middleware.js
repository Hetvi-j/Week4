export function createError(
    status,
    message,
    code
) {

    const error = new Error(message);
    error.status = status;
    error.code = code;

    return error;
}



export function errorHandler( err,req,res,next ) {

    console.error(err);

    res.status(err.status || 500).json({

        error: err.message || "Internal Server Error",
        code: err.code || "INTERNAL_SERVER_ERROR"
    });
}