import express, { json, urlencoded } from "express";
import cors from "cors";
import morgan from "morgan";
import eventsRouter from "./routes/events.router.js";
import { errorHandler, notFound } from "./middlewares/errors.middleware.js";
import { connectDB } from "./config/db.js";
import { config } from "dotenv";

config();

console.log(process.env.DB_URI);


const app = express();

connectDB();

app.use(json());
app.use(urlencoded());

app.use(cors());
app.use(morgan('dev'));

app.use('/events', eventsRouter);

app.use(notFound);
app.use(errorHandler);

const port = 5000;
app.listen(port, () => {
    console.log(`listening on http://localhost:${port}`);
});