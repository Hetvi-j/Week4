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
