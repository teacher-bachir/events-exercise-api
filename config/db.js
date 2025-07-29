import { connect } from "mongoose"

export const connectDB = async () => {
    try {
        const MONGO_URI = `mongodb://localhost:27017/eventsDB`;
        await connect(MONGO_URI);
        console.log(`mongo connected successfully to ${MONGO_URI}`);
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}