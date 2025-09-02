import Event from "../models/event.model.js";

export const getAllEvents = async (req, res, next) => {
    try {
        const events = await Event.find();
        return res.json(events);
    } catch (error) {
        return next({
            error: error.message,
        });
    }
};

export const addEvent = async (req, res, next) => {
    try {
        const event = new Event({ title: req.body.title, start: new Date(req.body.start), end: new Date(req.body.end) });
        await event.save();
        return res.status(201).json(event);
    } catch (error) {
        return next({
            error: error.message,
            status: 400,
        });
    }
};

export const deleteEvent = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { deletedCount } = await Event.deleteOne({ _id: id });

        if (deletedCount) {
            return res.status(204).end();
        } else {
            return next({
                error: `event ${id} is not found`,
                status: 404,
            });
        }
    } catch (error) {
        return next({
            error: error.message,
            status: 400,
        });
    }
};