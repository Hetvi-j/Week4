import fs from "fs/promises";

export async function readUsers() {

    const data = await fs.readFile(
        "data/users.json",
        "utf8"
    );

    return JSON.parse(data);
}