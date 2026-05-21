import { spawn } from "child_process";
import fs from "fs";
import http from "http";
import { fileURLToPath } from "url";
import path from "path";

const __filename =
    fileURLToPath(import.meta.url);

const __dirname =
    path.dirname(__filename);

const projectDir =
    path.join(__dirname, "..");

const PORT =
    process.env.TEST_PORT
        ? Number(process.env.TEST_PORT)
        : 3001;



// ========================================
// Wait for server start
// ========================================

function waitForServerStart(
    proc,
    timeout = 5000
) {

    return new Promise(
        (resolve, reject) => {

            const timer =
                setTimeout(() => {

                    reject(
                        new Error(
                            "Server did not start in time"
                        )
                    );
                }, timeout);

            proc.stdout.on(
                "data",
                chunk => {

                    const str =
                        chunk.toString();

                    if (
                        str.includes(
                            "Server running on port"
                        )
                    ) {

                        clearTimeout(timer);

                        resolve();
                    }
                }
            );

            proc.on(
                "exit",
                code => {

                    clearTimeout(timer);

                    reject(
                        new Error(
                            "Server exited unexpectedly: " +
                            code
                        )
                    );
                }
            );
        }
    );
}



// ========================================
// HTTP Request Helper
// ========================================

function httpRequest(
    method,
    path,
    body
) {

    console.log(
        `\n${method} ${path}`
    );

    const options = {

        hostname: "127.0.0.1",

        port: PORT,

        path,

        method,

        headers: {
            "Content-Type":
                "application/json"
        }
    };

    return new Promise(
        (resolve, reject) => {

            const req =
                http.request(
                    options,
                    res => {

                        let data = "";

                        res.on(
                            "data",
                            chunk => {

                                data +=
                                    chunk.toString();
                            }
                        );

                        res.on(
                            "end",
                            () => {

                                const contentType =
                                    res.headers[
                                        "content-type"
                                    ] || "";

                                const isJson =
                                    contentType.includes(
                                        "application/json"
                                    ) && data;

                                resolve({

                                    status:
                                        res.statusCode,

                                    body:
                                        isJson
                                            ? JSON.parse(data)
                                            : data
                                });
                            }
                        );
                    }
                );

            req.on(
                "error",
                reject
            );

            if (body) {

                req.write(
                    JSON.stringify(body)
                );
            }

            req.end();
        }
    );
}



// ========================================
// Print Test Result
// ========================================

function printTestResult(
    name,
    response
) {

    console.log(
        `\n========== ${name} ==========`
    );

    console.log(
        "Status:",
        response.status
    );

    console.log(
        "Body:"
    );

    console.log(
        JSON.stringify(
            response.body,
            null,
            2
        )
    );
}



// ========================================
// Main Test Runner
// ========================================

async function run() {

    const env = {

        ...process.env,

        PORT: String(PORT)
    };

    const serverProc =
        spawn(
            process.execPath,
            ["server.js"],
            {
                cwd: projectDir,
                env
            }
        );

    serverProc.stdout.setEncoding(
        "utf8"
    );

    serverProc.stderr.setEncoding(
        "utf8"
    );

    try {

        await waitForServerStart(
            serverProc,
            5000
        );

        console.log(
            "\n=================================="
        );

        console.log(
            "SERVER STARTED SUCCESSFULLY"
        );

        console.log(
            "=================================="
        );



        // ========================================
        // Backup data.json
        // ========================================

        const dataPath =
            path.join(
                __dirname,
                "..",
                "data.json"
            );

        const backupPath =
            path.join(
                __dirname,
                "..",
                "data.json.bak"
            );

        fs.copyFileSync(
            dataPath,
            backupPath
        );



        // ========================================
        // TEST 1
        // GET admins
        // ========================================

        const getAdmins =
            await httpRequest(
                "GET",
                "/users?role=admin"
            );

        printTestResult(
            "TEST 1 - GET ADMINS",
            getAdmins
        );



        // ========================================
        // TEST 2
        // Invalid email
        // ========================================

        const invalidEmailResp =
            await httpRequest(
                "POST",
                "/users",
                {
                    name: "Alice",
                    email: "bad-email",
                    role: "user"
                }
            );

        printTestResult(
            "TEST 2 - INVALID EMAIL",
            invalidEmailResp
        );



        // ========================================
        // TEST 3
        // Empty POST body
        // ========================================

        const emptyBodyResp =
            await httpRequest(
                "POST",
                "/users",
                {}
            );

        printTestResult(
            "TEST 3 - EMPTY BODY",
            emptyBodyResp
        );



        // ========================================
        // TEST 4
        // Invalid role
        // ========================================

        const invalidRoleResp =
            await httpRequest(
                "POST",
                "/users",
                {
                    name: "Test",
                    email: "test@gmail.com",
                    role: "manager"
                }
            );

        printTestResult(
            "TEST 4 - INVALID ROLE",
            invalidRoleResp
        );



        // ========================================
        // TEST 5
        // Create user
        // ========================================

        const createResp =
            await httpRequest(
                "POST",
                "/users",
                {
                    name: "Tester",
                    email: "tester@gmail.com",
                    role: "user"
                }
            );

        printTestResult(
            "TEST 5 - CREATE USER",
            createResp
        );



        // ========================================
        // TEST 6
        // Duplicate email
        // ========================================

        const dupResp =
            await httpRequest(
                "POST",
                "/users",
                {
                    name: "Tester2",
                    email: "tester@gmail.com",
                    role: "user"
                }
            );

        printTestResult(
            "TEST 6 - DUPLICATE EMAIL",
            dupResp
        );



        // ========================================
        // TEST 7
        // Get user by id
        // ========================================

        const getUserResp =
            await httpRequest(
                "GET",
                `/users/${createResp.body.id}`
            );

        printTestResult(
            "TEST 7 - GET USER BY ID",
            getUserResp
        );



        // ========================================
        // TEST 8
        // Unknown user id
        // ========================================

        const unknownUserResp =
            await httpRequest(
                "GET",
                "/users/unknown-id"
            );

        printTestResult(
            "TEST 8 - UNKNOWN USER",
            unknownUserResp
        );



        // ========================================
        // TEST 9
        // Search user
        // ========================================

        const searchResp =
            await httpRequest(
                "GET",
                "/users?search=tester"
            );

        printTestResult(
            "TEST 9 - SEARCH USER",
            searchResp
        );



        // ========================================
        // TEST 10
        // Sort users
        // ========================================

        const sortResp =
            await httpRequest(
                "GET",
                "/users?sort=name&order=asc"
            );

        printTestResult(
            "TEST 10 - SORT USERS",
            sortResp
        );



        // ========================================
        // TEST 11
        // Pagination
        // ========================================

        const paginationResp =
            await httpRequest(
                "GET",
                "/users?page=1&limit=2"
            );

        printTestResult(
            "TEST 11 - PAGINATION",
            paginationResp
        );



        // ========================================
        // TEST 12
        // Invalid pagination
        // ========================================

        const invalidPagination =
            await httpRequest(
                "GET",
                "/users?page=-1&limit=0"
            );

        printTestResult(
            "TEST 12 - INVALID PAGINATION",
            invalidPagination
        );



        // ========================================
        // TEST 13
        // Update user
        // ========================================

        const updateResp =
            await httpRequest(
                "PUT",
                `/users/${createResp.body.id}`,
                {
                    name:
                        "Updated Tester"
                }
            );

        printTestResult(
            "TEST 13 - UPDATE USER",
            updateResp
        );



        // ========================================
        // TEST 14
        // Update unknown user
        // ========================================

        const updateUnknownResp =
            await httpRequest(
                "PUT",
                "/users/unknown-id",
                {
                    name:
                        "Nobody"
                }
            );

        printTestResult(
            "TEST 14 - UPDATE UNKNOWN USER",
            updateUnknownResp
        );



        // ========================================
        // TEST 15
        // Empty update body
        // ========================================

        const emptyUpdateResp =
            await httpRequest(
                "PUT",
                `/users/${createResp.body.id}`,
                {}
            );

        printTestResult(
            "TEST 15 - EMPTY UPDATE BODY",
            emptyUpdateResp
        );



        // ========================================
        // TEST 16
        // Delete unknown user
        // ========================================

        const delUnknown =
            await httpRequest(
                "DELETE",
                "/users/unknown-id"
            );

        printTestResult(
            "TEST 16 - DELETE UNKNOWN USER",
            delUnknown
        );



        // ========================================
        // TEST 17
        // Delete existing user
        // ========================================

        const delExisting =
            await httpRequest(
                "DELETE",
                `/users/${createResp.body.id}`
            );

        printTestResult(
            "TEST 17 - DELETE EXISTING USER",
            delExisting
        );



        // ========================================
        // TEST 18
        // DB error handling
        // ========================================

        const tempPath =
            path.join(
                __dirname,
                "..",
                "data.json.tmp"
            );

        fs.renameSync(
            dataPath,
            tempPath
        );

        try {

            const dbErrorResp =
                await httpRequest(
                    "GET",
                    "/users"
                );

            printTestResult(
                "TEST 18 - DB ERROR",
                dbErrorResp
            );

        } finally {

            fs.renameSync(
                tempPath,
                dataPath
            );
        }



        // ========================================
        // Restore original data
        // ========================================

        fs.copyFileSync(
            backupPath,
            dataPath
        );

        fs.unlinkSync(
            backupPath
        );



        console.log(
            "\n=================================="
        );

        console.log(
            "ALL TESTS COMPLETED"
        );

        console.log(
            "=================================="
        );

        serverProc.kill();

        process.exit(0);

    } catch (err) {

        console.error(
            "\n=================================="
        );

        console.error(
            "TEST RUN FAILED"
        );

        console.error(
            "=================================="
        );

        console.error(err);

        try {

            const backupPath =
                path.join(
                    __dirname,
                    "..",
                    "data.json.bak"
                );

            if (
                fs.existsSync(
                    backupPath
                )
            ) {

                fs.copyFileSync(
                    backupPath,
                    path.join(
                        __dirname,
                        "..",
                        "data.json"
                    )
                );

                fs.unlinkSync(
                    backupPath
                );
            }

        } catch (e) {

            console.error(
                "Failed to restore data file:",
                e
            );
        }

        serverProc.kill();

        process.exit(1);
    }
}

run();