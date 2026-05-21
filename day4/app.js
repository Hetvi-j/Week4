import http from "http";
import fs from "fs/promises";
import crypto from "crypto";
import { validateUser, validatePartialUser } from "./validate.js";
import { handleError, createError } from "./middleware.js";
import swaggerUiDist from "swagger-ui-dist";
import path from "path";
import { fileURLToPath } from "url";
import { swaggerSpec } from "./swagger/swagger.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// swagger UI path
const swaggerUiPath = swaggerUiDist.getAbsoluteFSPath();

// Helper function to parse request body
export function getRequestBody(req) {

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

// setting up server
export const server = http.createServer(
async (req, res) => {

    try {
        // url object
        const url = new URL(
            req.url,
            `http://${req.headers.host}`
        );

        /////////////////////////// Swagger JSON

        if ( req.url === "/swagger.json") {
            res.writeHead(200, {
                "Content-Type":
                "application/json"
            });
            return res.end(
                JSON.stringify(swaggerSpec)
            );
        }

        /////////////////////////// Swagger UI

        if ( req.url === "/api-docs") {
            const html = `
            <!DOCTYPE html>
                <html>
                    <head>
                        <title>
                            Swagger UI
                        </title>

                        <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist/swagger-ui.css"/>
                    </head>

                    <body>
                    
                        <div id="swagger-ui"></div>
                        <script src="https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js"></script>
                        
                        <script>
                            const ui = SwaggerUIBundle({
                                url: "/swagger.json",
                                dom_id: "#swagger-ui"
                            });
                        </script>
                    </body>
                </html>
            `;
            res.writeHead(200, {
                "Content-Type":
                "text/html"
            });
            return res.end(html);
        }
        /////////////////////////// Swagger CSS

        if ( req.url === "/swagger-ui.css") {
            const cssPath = path.join( swaggerUiPath,"swagger-ui.css");
            const css = await fs.readFile(cssPath);
            
            res.writeHead(200, {
                "Content-Type":
                "text/css"
            });

            return res.end(css);
        }

        /////////////////////////// Swagger JS

        if ( req.url === "/swagger-ui-bundle.js") {
            const jsPath = path.join( swaggerUiPath,"swagger-ui-bundle.js");
            const js = await fs.readFile(jsPath); 

            res.writeHead(200, {
                "Content-Type": "application/javascript"
            });
            
            return res.end(js);
        }

        ///////////////////////////   get all users
        // added(pagination + filtering + search + sort)

        if (
            req.method === "GET" &&
            url.pathname === "/users"      // changed from req.url to url.pathname  
        ) {
            const data = await fs.readFile(    // read user
                "data.json",
                "utf8"
            );

            let users = JSON.parse(data);

            const page = parseInt(url.searchParams.get("page")) || 1;
            const limit = parseInt(url.searchParams.get("limit")) || 10;
            const role = url.searchParams.get("role");
            const search = url.searchParams.get("search") || "";
            const sort = url.searchParams.get("sort") || "name";
            const order = url.searchParams.get("order") || "asc";

            ///////////////////////////////   filter by role
            if (role) {       

                users = users.filter(
                    user =>
                        user.role === role
                );
            }
            ///////////////////////////////  serach by name or email
            users = users.filter(user =>

                user.name.toLowerCase().includes(search.toLowerCase())

                ||

                user.email.toLowerCase().includes(search.toLowerCase())
            );
            ///////////////////////////////  sort
            users.sort((a, b) => {

                const valueA =
                    String(a[sort]);

                const valueB =
                    String(b[sort]);

                if (order === "asc") {

                    return valueA.localeCompare(valueB);
                }

                return valueB.localeCompare(valueA);
            });

            ///////////////////////////////  pagination
            const skip =
                (page - 1) * limit;

            const paginatedUsers =
                users.slice(
                    skip,
                    skip + limit
                );

            // generating resonse
            res.statusCode = 200;

            res.setHeader(
                "Content-Type",
                "application/json"
            );

            return res.end(
                JSON.stringify({

                    data : paginatedUsers,
                    total : users.length,
                    page,
                    limit
                })
            );
        }


        //////////////////////////////  get user by id
        if (
            req.method === "GET" &&
            req.url.startsWith("/users/")
        ) {

            const id =
                req.url.split("/")[2];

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
            req.url === "/users"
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
            req.url.startsWith("/users/")
        ) {

            const id =
                req.url.split("/")[2];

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
            req.url.startsWith("/users/")
        ) {

            const id =
                req.url.split("/")[2];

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

