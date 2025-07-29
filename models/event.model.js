import { model, Schema } from "mongoose";

const eventsSchema = new Schema({
    title: { type: String, required: true },
    start: { type: String, required: true },
    end: { type: String, required: true },
});

export default model('events', eventsSchema);