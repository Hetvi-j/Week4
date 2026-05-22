import http from "http";
import fs from "fs/promises";
import crypto from "crypto";
import { validateUser } from "./validate.js";
import { handleError, createError } from "./middleware.js";


// Helper function to parse request body
function getRequestBody(req) {

    return new Promise((resolve, reject) => {

        let body = "";

        req.on("data", chunk => {  // run this func whenever body chunks arrive 
            body += chunk.toString();
        });

        req.on("end", () => {  // run after all chunks received
            try {
                resolve(JSON.parse(body));
            } catch {
                reject(
                    createError(
                        400,
                        "Invalid JSON",
                        "INVALID_JSON"
                    )
                );
            }
        });
    });
}



// Create server
const server = http.createServer(
async (req, res) => {

    try {

        const url = new URL(
            req.url,
            `http://${req.headers.host}`
        );

        ////////////////////////// get users
        if ( req.method === "GET" && url.pathname === "/users") {
            const data = await fs.readFile(
                "data.json",
                "utf8"
            );

            const users = JSON.parse(data);
            res.statusCode = 200;

            res.setHeader(
                "Content-Type",
                "application/json"
            );

            return res.end(
                JSON.stringify(users)
            );
        }

        //////////////////////////////  get user by id
        if ( req.method === "GET" && url.pathname.startsWith("/users/")) {

            const id = url.pathname.split("/")[2];

            const data = await fs.readFile(
                "data.json",
                "utf8"
            );

            const users = JSON.parse(data);

            const user = users.find(
                user => user.id === id
            );

            // Throw error instead of sending response
            if (!user) {

                throw createError(
                    404,
                    "User not found",
                    "USER_NOT_FOUND"
                );
            }

            res.statusCode = 200;

            res.setHeader(
                "Content-Type",
                "application/json"
            );

            return res.end(
                JSON.stringify(user)
            );
        }

        /////////////////////////   Add users using POST
        if (
            req.method === "POST" &&
            url.pathname === "/users"
        ) {

            const parsedBody = await getRequestBody(req);  // parsing body
            const validation = validateUser(parsedBody);   // validating body

            if (!validation.valid) {

                throw createError(
                    422,
                    validation.errors.join(", "),
                    "VALIDATION_ERROR"
                );
            }

            // Read users
            const data = await fs.readFile(
                "data.json",
                "utf8"
            );

            const users = JSON.parse(data);

            // Duplicate email check
            const emailExists =
                users.find(
                    user =>
                        user.email ===
                        parsedBody.email
                );

            if (emailExists) {

                throw createError(
                    409,
                    "Email already exists",
                    "EMAIL_EXISTS"
                );
            }

            // Create user
            const newUser = {

                id:
                    crypto.randomUUID(),

                name:
                    parsedBody.name,

                email:
                    parsedBody.email,

                role:
                    parsedBody.role,

                createdAt:
                    new Date().toISOString()
            };

            users.push(newUser);

            // Save users
            await fs.writeFile(
                "data.json",
                JSON.stringify(
                    users,
                    null,
                    2
                )
            );

            res.statusCode = 201;

            res.setHeader(
                "Content-Type",
                "application/json"
            );

            return res.end(
                JSON.stringify(newUser)
            );
        }

        ////////////////////////////////   update user
        if (
            req.method === "PUT" &&
            url.pathname.startsWith("/users/")
        ) {

            const id =
                url.pathname.split("/")[2];

            // Parse body
            const parsedBody =
                await getRequestBody(req);

            // Empty body check
            if (
                Object.keys(parsedBody)
                    .length === 0
            ) {

                throw createError(
                    400,
                    "Body cannot be empty",
                    "EMPTY_BODY"
                );
            }

            // Validate body
            const validation =
                validatePartialUser(
                    parsedBody
                );

            if (!validation.valid) {

                throw createError(
                    422,
                    validation.errors.join(", "),
                    "VALIDATION_ERROR"
                );
            }

            // Read users
            const data = await fs.readFile(
                "data.json",
                "utf8"
            );

            const users = JSON.parse(data);

            // Find user index
            const userIndex =
                users.findIndex(
                    user =>
                        user.id === id
                );

            if (userIndex === -1) {

                throw createError(
                    404,
                    "User not found",
                    "USER_NOT_FOUND"
                );
            }

            // Merge updates
            const updatedUser = {

                ...users[userIndex],

                ...parsedBody,

                updatedAt:
                    new Date().toISOString()
            };

            users[userIndex] =
                updatedUser;

            // Save file
            await fs.writeFile(
                "data.json",
                JSON.stringify(
                    users,
                    null,
                    2
                )
            );

            res.statusCode = 200;

            res.setHeader(
                "Content-Type",
                "application/json"
            );

            return res.end(
                JSON.stringify(updatedUser)
            );
        }

        ////////////////////////////// delete user by id
        if (
            req.method === "DELETE" &&
            url.pathname.startsWith("/users/")
        ) {

            const id =
                url.pathname.split("/")[2];

            const data = await fs.readFile(
                "data.json",
                "utf8"
            );

            const users = JSON.parse(data);

            // Check user exists
            const userExists =
                users.some(
                    user => user.id === id
                );

            if (!userExists) {

                throw createError(
                    404,
                    "User not found",
                    "USER_NOT_FOUND"
                );
            }

            const filteredUsers =        // Remove user
                users.filter(
                    user => user.id !== id
                );

            await fs.writeFile(          // Save file
                "data.json",
                JSON.stringify(
                    filteredUsers,
                    null,
                    2
                )
            );

            res.statusCode = 204;        // No content response

            return res.end();
        }

        throw createError(
            404,
            "Route not found",
            "ROUTE_NOT_FOUND"
        );

    } catch (error) {

        handleError(res, error);
    }
});

server.listen(3000, () => {

    console.log(
        "Server running on port 3000"
    );
});