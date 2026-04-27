import "dotenv/config";
import express from "express";

const app = express();

app.get("/", (req, res) => {
	res.send("Hello World!");
});

app.use((err, req, res, next) => {
	console.error(err.stack);
	res.status(500).json({ message: "Something broke!" });
});

app.all("/*splat", (req, res) => {
	res.status(404).json({ message: "not found route" });
});
export default app;
