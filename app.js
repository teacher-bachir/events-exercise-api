import express from "express";
import eventsRouter from "./routes/events.router.js";

const app = express();

app.use('/events', eventsRouter);

const port = 5000;
app.listen(port, () => {
    console.log(`listening on http://localhost:${port}`);
});