import express from "express";
import crypto from "crypto";
import { validateUser, validatePartialUser } from "../validators/validate.js";
import { createError } from "../middleware/error.middleware.js";
import { readUsers } from "../utils/readUsers.js";
import { writeUsers } from "../utils/writeUsers.js";

const router = express.Router();


////////////////////////// GET USERS
router.get("/", async (req, res, next) => {

    try {

        const users = await readUsers();

        res.status(200).json(users);

    } catch (error) {

        next(error);
    }
});

////////////////////////// GET USER BY ID
router.get("/:id", async (req, res, next) => {

    try {

        const { id } = req.params;

        const users = await readUsers();

        const user = users.find(
            user => user.id === id
        );

        if (!user) {

            throw createError(
                404,
                "User not found",
                "USER_NOT_FOUND"
            );
        }

        res.status(200).json(user);

    } catch (error) {

        next(error);
    }
});

////////////////////////// CREATE USER
router.post("/", async (req, res, next) => {

    try {

        const parsedBody = req.body;

        const validation =
            validateUser(parsedBody);

        if (!validation.valid) {

            throw createError(
                422,
                validation.errors.join(", "),
                "VALIDATION_ERROR"
            );
        }

        const users = await readUsers();

        // Duplicate email check
        const emailExists = users.find( user => user.email === parsedBody.email );

        if (emailExists) {

            throw createError(
                409,
                "Email already exists",
                "EMAIL_EXISTS"
            );
        }

        // Create user
        const newUser = {

            id: crypto.randomUUID(),
            name: parsedBody.name,
            email: parsedBody.email,
            role: parsedBody.role,
            createdAt:new Date().toISOString()
        };

        users.push(newUser);
        await writeUsers(users);
        res.status(201).json(newUser);

    } catch (error) {

        next(error);
    }
});



////////////////////////// UPDATE USER
router.put("/:id", async (req, res, next) => {

    try {

        const { id } = req.params;

        const parsedBody = req.body;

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

        const validation = validatePartialUser( parsedBody );

        if (!validation.valid) {

            throw createError(
                422,
                validation.errors.join(", "),
                "VALIDATION_ERROR"
            );
        }

        const users = await readUsers();
        const userIndex = users.findIndex( user => user.id === id );

        if (userIndex === -1) {

            throw createError(
                404,
                "User not found",
                "USER_NOT_FOUND"
            );
        }

        const updatedUser = {

            ...users[userIndex],
            ...parsedBody,
            updatedAt: new Date().toISOString()
        };

        users[userIndex] = updatedUser;
        await writeUsers(users);
        res.status(200).json(updatedUser);

    } catch (error) {

        next(error);
    }
});

////////////////////////// DELETE USER
router.delete("/:id", async (req, res, next) => {

    try {

        const { id } = req.params;
        const users = await readUsers();
        const userExists = users.some( user => user.id === id );

        if (!userExists) {

            throw createError(
                404,
                "User not found",
                "USER_NOT_FOUND"
            );
        }

        const filteredUsers = users.filter( user => user.id !== id );
        await writeUsers(filteredUsers);
        res.status(204).send();

    } catch (error) {

        next(error);
    }
});

export default router;