import http from "http";
import fs from "fs/promises";

const server = http.createServer(async (req, res) => {

    if (req.method === "GET" && req.url === "/users") {

        try {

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

            res.end(JSON.stringify(users));

        } catch (err) {

            res.statusCode = 500;

            res.setHeader(
                "Content-Type",
                "application/json"
            );

            res.end(JSON.stringify({
                message: "Server Error"
            }));
        }
    }

    else {

        res.statusCode = 404;

        res.setHeader(
            "Content-Type",
            "application/json"
        );

        res.end(JSON.stringify({
            message: "Route Not Found"
        }));
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});