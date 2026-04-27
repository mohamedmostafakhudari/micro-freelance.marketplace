import app from "./app.js";
import * as DB from "./config/db.js";

const PORT = process.env.PORT || 3000;

start();

async function start() {
	try {
		await DB.connect();

		app.listen(PORT, () => {
			console.log(`App listening on port ${PORT}`);
		});
	} catch (err) {
		console.log("DB couldn't connect");
		console.log(err);
	}
}
