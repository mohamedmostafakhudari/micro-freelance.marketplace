import mongoose from "mongoose";

export async function connect() {
	await mongoose.connect(process.env.DATABASE_URL);
	console.log(`DB is listening at ${process.env.DATABASE_URL}`);
}
