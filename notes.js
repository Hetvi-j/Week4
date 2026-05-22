//////////////////////////////////////////////  V8 Engine
// Created by Google for Chrome.
// What V8 does: 
// Converts JavaScript into machine code
// Executes JavaScript very fast

///////////////////////////////////////////////   libuv
// This handles: Async operations, Event loop, Threads, File system operations, Networking
// Because of libuv, Node.js can do non-blocking tasks.

///////////////////////////////////////////////   Core Modules in Node.js
import fs from "fs";             // this works  with fs files 

// readFile()
import fs from "fs/promises";

fs.readFile("data.txt", "utf8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log(data);
});
// this are the parameters which we are passing: (filename,encoding,callback)

// writeFile()
fs.writeFile("test.txt", "Hello Node", (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("File written");
});

// fs Promises API
const fs = require("fs/promises");

async function readData() {
    try {
        const data = await fs.readFile("data.txt", "utf8");
        console.log(data);
    } catch (err) {
        console.log(err);
    }
}

readData();

///////////////////////////////////////   path Module

// Used for handling file paths safely.
// path.join() : Combines paths correctly.
const fullPath = path.join("users", "hetvi", "docs");
console.log(fullPath);                              // users\hetvi\docs

// path.dirname() : Returns folder name.
console.log(path.dirname("/users/test/file.txt"));  //   output: /users/test

// path.resolve() : Creates absolute path.
console.log(path.resolve("test.txt"));              //   C:\project\test.txt

// path.extname() : Gets file extension.
console.log(path.extname("photo.png"));             //   .png

//////////////////////////////////////////   os Module

import os from "os";

console.log(os.platform());  //like linux, darwin
console.log(os.platform());   //returns users home diretory
console.log(os.cpus());       // gives info about cupu cores(Returns an array of CPU details.)

///////////////////////////////////////////   process Module

// No import needed
console.log(process.env);
console.log(process.env.PORT);
// used for api keys keys , databse urls,secrets
console.log(process.argv); // gets command line arguments
process.exit();            // stops the program
console.log(process.cwd());//retyurns current working directory

////////////////////////////////////////////    No Browser APIs in Node.js

// Node.js does NOT have:

// document
// window
// alert
// DOM APIs

/////////////////////////////////////////////   HTTP Module in Node.js (Without Express)

// Node.js has a built-in http module that lets you create web servers without frameworks like Express.js.
import http from "http";       //import http module

const server = http.createServer((req, res) => {             // create server
    res.end("Hello World");
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});

http.createServer((req, res) => {})/// this callback runs everytime a clien sends a request

////////////////////////////////////     req Object
// Contains request information.
// req.method  :  Tells which HTTP method was used
const server = http.createServer((req, res) => {
    console.log(req.method);

    res.end("Done");
});

server.listen(3000);                        // is used get then output: GET

// req.url     :  Requested URL
console.log(req.url);
//   http://localhost:3000/users  if used this so output: users

// req.headers :  Request headers
console.log(req.headers);
// {
//   host: 'localhost:3000',
//   connection: 'keep-alive',
//   'user-agent': 'Mozilla/5.0'
// }

///////////////////////////////////////////// Routing manually

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.end("Home Page");
    }
    else if (req.url === "/about") {
        res.end("About Page");
    }
    else {
        res.statusCode = 404;
        res.end("Page Not Found");
    }
});
server.listen(3000);        //based on diffrent diffrent routing it will send the msg accrodingly

///////////////////////////////////////////////  Parsing URL Properly
// Instead of string matching, use:
new URL(req.url, base)
// This gives: pathname, search params, host info

const server = http.createServer((req, res) => {
    const urlObj = new URL(req.url, "http://localhost:3000");
    console.log(urlObj.pathname);
    console.log(urlObj.searchParams.get("name"));
    res.end("Parsed URL");
});
server.listen(3000);

/////////////////////////////////////////////////  Reading Request Body Manually

// HTTP request body arrives in chunks.You must manually collect chunks.

const server = http.createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => {
        body += chunk;
    });
    req.on("end", () => {
        console.log(body);
        res.end("Body Received");
    });
});
server.listen(3000);

// Parsing JSON Body
JSON.parse(body)
// Converts string → JavaScript array/object.

// full json body example

const server = http.createServer((req, res) => {
    if (req.method === "POST") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            const parsedData = JSON.parse(body);
            console.log(parsedData);
            res.end("JSON Received");
        });
    }
});
server.listen(3000);

// res.setHeader() : Sets response headers
res.setHeader("Content-Type", "application/json");

// res.end() : Sends final response
res.end(JSON.stringify(data));
// converts to string and store to database json file

// complete json api example

const server = http.createServer((req, res) => {
    if (req.url === "/user") {
        const user = {
            name: "Hetvi",
            role: "Developer"
        };
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(user));
    }
});
server.listen(3000, () => {
    console.log("Server running");
});

// Full CRUD-like Example

const server = http.createServer((req, res) => {

    const urlObj = new URL(req.url, "http://localhost:3000");
    if (req.method === "GET" && urlObj.pathname === "/users") {
        const users = [
            { id: 1, name: "Hetvi" },
            { id: 2, name: "Vidhi" }
        ];
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(users));
    }
    else if (req.method === "POST" && urlObj.pathname === "/users") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            const user = JSON.parse(body);
            console.log(user);
            res.statusCode = 201;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({
                message: "User Created",
                user
            }));
        });
    }
    else {
        res.statusCode = 404;
        res.end("Not Found");
    }
});
server.listen(3000, () => {
    console.log("Server started");
});










//************************************************************************************************************************** */
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                  DAY 2
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//************************************************************************************************************************** */











// In pure Node.js, there is no built-in routing like Express.
// So we manually check:

// req.method → which HTTP method came (GET, POST, etc.)
// req.url → which URL was requested (/users, /users/1, etc.)

// This process is called routing by hand.

// If Route matched: Server sends users array.

// errors status code meaning
// Code	      Meaning	       

// 200	        OK	           
// 201	        Created	
// 204	        No Content	
// 400	        Bad Request	 
// 401	        Unauthorized  
// 403	        Forbidden 
// 404	        Not Found
// 409	        Conflict	
// 422	        Unprocessable Entity	
// 500	        Internal Server Error	

////////////////////////////////////////// diffrence between patch and post
//         patch                                          put
// Update only specific fields                  Replace entire resource
// Stay unchanged                               May get removed/reset

// {
//   "name": "Alice",
//   "email": "alice@gmail.com",
//   "age": 22
// }
// this is current user
// {
//   "name": "Alice Updated",
//   "email": "alice@gmail.com",
//   "age": 22
// }
// entire data is replaced with this new object
// if you forget to add other fields so it may remove/reset it
// {
//   "name": "Alice Updated"
// }
// but if we do the same thing with this it will onlychange this perticular part into object so other data will not be ets affected









//****************************************************************************************************************************/
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                  DAY 3
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//****************************************************************************************************************************/






//////////////////////////////////  What is Pagination?
// Instead of sending ALL data at once, send data in small parts (pages).

// Query Parameters
// "?page=1&limit=10"      this is called query parameters
// they come after "?" in url
// page=1 means give me page no 1
// limit=10 means give only 10 users per page
// GET "/users?page=1&limit=10" :  means send first 10 users
// GET "/users?page=2&limit=10" : means skip first 10 users and send second page 10 users


/////////////////////////////////////   What is Filtering?
// Only return data matching some condition.
// [
//   { name: "Hetvi", role: "admin" },
//   { name: "Raj", role: "user" },
//   { name: "Aman", role: "admin" }
// ]
// so we can filter for admin only like this : GET /users?role=admin
// we can write it like this.

import http from "http";
import fs from "fs/promises";

const server = http.createServer(async (req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);
    if (req.method === "GET" && url.pathname === "/users") {

        try {

            const data = await fs.readFile("data.json", "utf8");
            let users = JSON.parse(data);

            // Query parameters
            const page = parseInt(url.searchParams.get("page")) || 1;
            const limit = parseInt(url.searchParams.get("limit")) || 10;
            const role = url.searchParams.get("role");

            // Filtering
            if (role) {
                users = users.filter(user => user.role === role);
            }

            // Pagination
            const skip = (page - 1) * limit;
            const paginatedUsers = users.slice(skip, skip + limit);
            res.writeHead(200, {
                "Content-Type": "application/json"
            });
            res.end(JSON.stringify(paginatedUsers));

        } catch (error) {

            res.writeHead(500, {
                "Content-Type": "application/json"
            });
            res.end(JSON.stringify({
                message: "Server Error"
            }));
        }
    }
});
server.listen(3000);


///////////////////////////////////////////   search and sort

// if the api is : GET "/users?search=alice&sort=name&order=asc"
// this means user is endpoint, serach for alice, sort using name in ascending order

// Used in:
// LinkedIn user search
// Amazon product search
// Instagram followers search
// Admin dashboards
// Employee management systems

/////////////////// searching
// check if this is included in this part or not 

/////////////////// sorting
// Arrange data in some order
// ascending: a to z
// descending: z to a

/////////////////// Dynamic soring
// instead of this method we can sort using name or something else
// user can sort by name, age, email, craeted at 
users.sort((a, b) => {
    return a.name.localeCompare(b.name);
});// this how itcan be done
// what localCompare() does: "it comparesstrings alphabetically"

import http from "http";
import fs from "fs/promises";

const server = http.createServer(async (req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "GET" && url.pathname === "/users") {

        try {

            const data = await fs.readFile("data.json", "utf8");

            let users = JSON.parse(data);

            // Query params
            const search = url.searchParams.get("search") || "";
            const sort = url.searchParams.get("sort") || "name";
            const order = url.searchParams.get("order") || "asc";

            const page = parseInt(url.searchParams.get("page")) || 1;
            const limit = parseInt(url.searchParams.get("limit")) || 10;

            ////////////////////////////  search

            users = users.filter(user =>
                user.name.toLowerCase().includes(search.toLowerCase()) ||
                user.email.toLowerCase().includes(search.toLowerCase())
            );

            /////////////////////////////  sort

            users.sort((a, b) => {

                if (order === "asc") {
                    return String(a[sort]).localeCompare(String(b[sort]));
                } else {
                    return String(b[sort]).localeCompare(String(a[sort]));
                }

            });

            /////////////////////////// pagignation

            const skip = (page - 1) * limit;

            const paginatedUsers = users.slice(skip, skip + limit);

            ////////////////////////// response

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                data: paginatedUsers,
                total: users.length,
                page,
                limit
            }));

        } catch (error) {

            res.writeHead(500, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "Server Error"
            }));
        }
    }
});

server.listen(3000);













//***********************************************************************************************/
//////////////////////////////////////////////////////////////////////////////////////////////////
//                                             Day 4
//////////////////////////////////////////////////////////////////////////////////////////////////
//***********************************************************************************************/





////////////////////////////  What is OpenAPI Specification (OAS)
// OpenAPI Specification is a standard format used to describe REST APIs.
// means It is a structured way to explain your API.
// It tells:  available endpoints, request format, response format, parameters,
//         status codes, authentication, schemas
// for ex., you buy aa phone and in that box you getsuser manual which tells you
//         how its feature buttons and all things are working so Openapi spec. is just like thta only

// why we need it?
// without this develops just guess rhat which method, what url,what request body
// when we use this everything is clear
// Example With OpenAPI
// POST /users

// Request Body:
// {
//   "name": "string",
//   "email": "string"
// }  // now here frontend developer knows that whzt to send so this s dcumentation
// OpenAPI Spec is Usually Written In: .yaml and .json
// for ex.,
/////////////////////////////////////////////////////////////
// openapi: 3.0.0

// info:
//   title: User API
//   version: 1.0.0

// paths:                    // Contains all API routes/endpoints.
//   /users:
//     get:
//       summary: Get all users

//       responses:          // Possible API responses.
//         200:
//           description: Success
///////////////////////////////////////////////////////////////

// What OpenAPI Spec Can Describe?
// Endpoints(/users, /products,/orders), HTTP Methods(get, post, put, delete, patch), 
// Query Parameters(/users?page=1), Path Parameters(/users/5), Request Body,
// Response Structure, Authentication

// we can write "Query Params" like this in documetaation
// "/users?page=1"    then write it like this bttom one in documentation
// parameters:
//   - in: query
//     name: page

// we can write "Path Params " like this
// "/users/5"          then write it like this bttom one in documentation
// parameters:
//   - in: path
//     name: id

///////////////////////////////////////// working flow

// OpenAPI Specification => Swagger Reads It => Swagger UI Generates Docs

///////////////////////////////////////// whee swaggwer tools used
// Swagger tools use OpenAPI spec to create:

// API docs
// testing UI
// SDK generation
// validation

////////////////////////////////////////////  What "swagger-jsdoc" Does

// Instead of writing YAML manually:
// You write comments in code like this
/**
 * @swagger
 * /users:
 *   get:
 */
// swagger-jsdoc converts comments into OpenAPI specification

//////////////////////////////////////  what is "Swagger"
// swagger is a collection of tools buit around openAPI
// it helps to gererate API docs, tests APIs form Browser, Visualize endpoints,generate client/server code

/////////////////////////////////////// what is swagger-ui-express
// it displays beautiful interactive API documentation in browser









//************************************************************************************** */
///////////////////////////////////////////////////////////////////////////////////////////
//                                             Day 5
///////////////////////////////////////////////////////////////////////////////////////////
//************************************************************************************** */









///////////////////////////// What is Express.js ?
// Express is a minimal web framework for Node.js that makes backend/API development easier.

import http from "http";

const server = http.createServer((req, res) => {

    if (req.method === "GET" && req.url === "/users") {

        res.statusCode = 200;
        res.end("Users data");
    }
});

server.listen(3000);
// before express we have yo manually check for methods and urls.

// Express gives:

// Easy routing
// Middleware system
// Cleaner code
// Better scalability
// Faster API development
// Easier request/response handling

if (req.method === "POST" && req.url === "/users"){}
// instead of ths we can do this in express
app.post("/users", (req, res) => {});

// Express is NOT a replacement for Node.js HTTP.
// It is built ON TOP OF Node's HTTP module.
// intanally express still uses this
http.createServer()
// so now which tasks we were doing manually before like parsing url, checking methods, sending responses, handling errors
// now express will do it for us and we can focus on writing business logic.


// this is basic express server setup
import express from "express";

const app = express();     //  This creates an Express application object.
app.listen(3000, () => {
    console.log("Server running");
});
// app manages: routes, middleware, request, response, error handling, and more.

////////////////////////////////////   handles get request
app.get("/users", (req, res) => {
    res.send("All users");
});

////////////////////////////////////   handles post request
app.post("/users", (req, res) => {
    res.send("User created");
});

////////////////////////////////////   handles put request
app.put("/users/:id", (req, res) => {
    res.send("User updated");
});

////////////////////////////////////   handles delete request
app.delete("/users/:id", (req, res) => {
    res.send("User deleted");
});

app.use()   // this is used for middleware
app.use(middleware)
app.use((req, res, next) => {
    console.log("Request received");
    next();
});

///////////////////////////////     What is Middleware?

// Middleware is a function that runs:

// BEFORE route handler
// BETWEEN request and response
// It can:

// modify request
// validate data
// authenticate user
// log requests
// stop request
// pass control

function middleware1(req, res, next) {
    console.log("Middleware 1");
    next();
}// craete middleware like this 
// next() is used to pass control to next middleware

/////////////////////////////////////////  Request-Response Lifecycle

// 1: Client Sends Request (GET /users)
// 2: Express Receives Request 
// 3: Middleware Executes
// 4: Route Handler Executes (app.get("/users", handler))
// 5: Response Sent (res.send(), res.json(), res.status())

// express.json()
// app.use(express.json());  // Used to parse JSON request body(covert json into js object)
// Internally What express.json() Does

// Reads incoming request stream
// Collects raw data
// Converts JSON string → JS object
// Stores it in req.body

// just like this which we were doing in http module
let body = "";

req.on("data", chunk => {
    body += chunk;
});

req.on("end", () => {
    const parsed = JSON.parse(body);
});


/////////////////////////////////////////// What is Routing in Express.js ?

// Deciding which code should run for which URL and HTTP method
// Router helps split routes into separate files/modules
// Instead of writing ALL routes inside one file: server.js
// we create: routes/users.js, routes/products.js, etc.
// This keeps project organized

// manual routing in http module
if (req.method === "GET" && req.url === "/users") {}
else if (req.method === "POST" && req.url === "/users") {}
else if (req.method === "DELETE" && req.url === "/users/1") {}

// routing in express
app.get("/users", (req, res) => {});
app.post("/users", (req, res) => {});
app.delete("/users/:id", (req, res) => {});

// create router
const router = express.Router();
// GET /users
router.get("/", (req, res) => {
    res.send("All users");
});
// instaed of app.get() inside router file we use router.get() 
// Because router manages only a specific resource
// here user router will manage only user related routes

///////////////////////////////////////   Mounting Router
import express from "express";
import usersRouter from "./routes/users.router.js";

const app = express();

app.use("/api/users", usersRouter);  // attach all usersRouter routes under "/api/users"

app.listen(3000);

////// route parameters
router.get("/:id", (req, res) => {

    console.log(req.params);

    res.send("User");
});
// in this ex if this GET "/api/users/15" is the request
// req.params will return { id: "15" }
// they used for accesing id, name, email, etc. from url


////////////////////////////////////////////// user router code can look like this

import express from "express";
const router = express.Router();

// Get all users
router.get("/", (req, res) => {
    res.send("All users");
});

// Get single user
router.get("/:id", (req, res) => {
    res.send(`User ID: ${req.params.id}`);
});

// Create user
router.post("/", (req, res) => {
    res.send("User created");
});
export default router;

//////////////////////////////////////////// this how its serevrcode will look like

import express from "express";
import usersRouter from "./routes/users.router.js";

const app = express();
app.use(express.json());
app.use("/api/users", usersRouter);

app.listen(3000, () => {
    console.log("Server running");
});

///////////////////////////////////////////// for that express will follow this steps

// Step 1:
// Find mounted router
// /app.use("/api/users")

// Step 2:
// Inside usersRouter check routes
// router.get("/:id")

// Step 3:
// Extract params
// req.params.id = 5

// Step 4:
// Send response

///////////////////////////////////////////////  types of middleware
// 1: Built-in Middleware      :    express.json()
// 2: Third-party Middleware
// 3: Custom Middleware
// 4: Error Middleware

////////////////////////////////////////////////////////////////////////////////////////////////////
//              1. Built-in Middleware:
////////////////////////////////////////////////////////////////////////////////////////////////////

// Express already provides some middleware.
express.json()  // Parses incoming JSON request body.
express.static()  // used to serve static files(imgs, css, js , pdfs, etc)

////////////////////////////////////////////////////////////////////////////////////////////////////
//              2. Third-party Middleware
////////////////////////////////////////////////////////////////////////////////////////////////////

// Middleware made by other developers
//********************************************  { Morgan Middleware }

// used for logging HTTP requests in console
import morgan from "morgan";    
app.use(morgan("dev"));
// so we will get output like this in console : GET /api/users 200 5ms - 15b
// which will be used for debugging

//********************************************  { CORS Middleware }

// CORS stands for Cross-Origin Resource Sharing.
// It controls which websites can access your API.
// Used to allow frontend/backend communication
// Browser blocks requests due to CORS policy
import cors from "cors";
app.use(cors());    // now frontend can call backend api without CORS errors

//********************************************  { Helmet Middleware }

// Helmet helps secure Express apps by setting various HTTP headers.
// Adds security headers.
import helmet from "helmet";
app.use(helmet());   // adds security headers to responses
// Helps protect from:

// XSS attacks
// clickjacking
// MIME sniffing
// security vulnerabilities

////////////////////////////////////////////////////////////////////////////////////////////////
//              3. Custom Middleware
////////////////////////////////////////////////////////////////////////////////////////////////
// Middleware you create yourself.
// function(req, res, next) {
//     next();
// } or
(req, res, next) => {
    next();
}
// Middleware Can Modify Request
app.use((req, res, next) => {

    req.user = "Hetvi";

    next();
});//likr this

// Middleware Can Stop Request
app.use((req, res, next) => {

    const isLoggedIn = false;
    if (!isLoggedIn) {
        return res.status(401).send("Unauthorized");
    }
    next();
});
// if unauthorized route handler will never runs

////////////////////////////////////////////////////////////////////////////////////////////////////////
//              4. Error Middleware
////////////////////////////////////////////////////////////////////////////////////////////////////////

// Special middleware for handling errors.
// Error middleware MUST have 4 parameters:
// (err, req, res, next)like this
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send("Something broke!");
});
// always keep 4 parameters even if you dont use next() because express identifies this as error handling middleware only by the presence of 4 parameters.
app.get("/", (req, res, next) => {

    try {
        throw new Error("Something failed");
    } catch (err) {
        next(err);
    }
});  /// here is the example of throwing an error
/// error midddleware should usally be last
/// middleware order matters in express

///////////////////////////////////////////////////  Express Router vs HTTP API

// Porting Your Day 2 Pure HTTP API to Express.js
// Earlier in raw Node.js HTTP, you manually handled:
// routing
// JSON parsing
// headers
// status codes
// middleware-like logic
// error handling