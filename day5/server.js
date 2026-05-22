import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import usersRouter from "./routes/users.router.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());
app.use(helmet());
app.use("/users", usersRouter);
app.use((req, res) => {
    
    res.status(404).json({
        error: "Route not found",
        code: "ROUTE_NOT_FOUND"
    });
});
app.use(errorHandler);


app.listen(3000, () => {

    console.log(
        "Server running on port 3000"
    );
});