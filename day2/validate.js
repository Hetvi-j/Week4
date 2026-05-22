// Validate complete user (POST)
export function validateUser(body) {

    const errors = [];

    // Name validation
    if (!body.name) {

        errors.push("Name is required");

    } else if (typeof body.name !== "string") {

        errors.push("Name must be string");

    } else if (body.name.trim().length < 2) {

        errors.push(
            "Name must be at least 2 characters"
        );
    }

    // Email validation
    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!body.email) {

        errors.push("Email is required");

    } else if (
        !emailRegex.test(body.email)
    ) {

        errors.push("Invalid email");
    }

    // Role validation
    const allowedRoles = [
        "admin",
        "user",
        "editor"
    ];

    if (!body.role) {
        errors.push("Role is required");
    } 
    else if (!allowedRoles.includes(body.role)) {
        errors.push(
            "Role must be admin, user, or editor"
        );
    }

    return {
        valid: errors.length === 0,
        errors
    };
}



// Validate partial user update (PUT)
export function validatePartialUser(body) {

    const errors = [];

    // Validate name only if provided
    if (body.name !== undefined) {

        if (typeof body.name !== "string") {

            errors.push(
                "Name must be string"
            );

        } else if (
            body.name.trim().length < 2
        ) {

            errors.push(
                "Name must be at least 2 characters"
            );
        }
    }

    // Validate email only if provided
    if (body.email !== undefined) {

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !emailRegex.test(body.email)
        ) {

            errors.push("Invalid email");
        }
    }

    // Validate role only if provided
    if (body.role !== undefined) {

        const allowedRoles = [
            "admin",
            "user",
            "editor"
        ];

        if (
            !allowedRoles.includes(body.role)
        ) {
            errors.push("Invalid role");
        }
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

