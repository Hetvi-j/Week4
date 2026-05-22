import fs from "fs/promises";

export async function writeUsers(users) {

    await fs.writeFile(

        "data/users.json",

        JSON.stringify(
            users,
            null,
            2
        )
    );
}