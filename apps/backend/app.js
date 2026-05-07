import cookieParser from "cookie-parser";
import cors from "cors";
import "dotenv/config";
import express from "express";
import path from "node:path";
import passport from "passport";
import "./config/passport.js";
import { authenticate } from "./middlewares/auth.middleware.js";
import errorHandler from "./middlewares/errorHandler.js";
import authRouter from "./routes/auth.js";
import gigsRouter from "./routes/gigs.js";
import ordersRouter from "./routes/orders.js";
import catchAsync from "./utils/catchAsync.js";

const app = express();

app.use(
	cors({
		origin: "http://localhost:5173",
		credentials: true,
		methods: ["GET", "POST", "PUT", "DELETE"],
		allowedHeaders: ["Authorization", "Content-Type"],
	}),
);
app.use(passport.initialize());
app.disable("x-powered-by"); //Reduce fingerprinting (attackers may utilize this info)
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(import.meta.dirname, "public")));

app.post("/api/join", (req, res) => {
	const { role } = req.body;

	if (!["buyer", "seller"].includes(role)) {
		return res.status(400).json({ error: "Invalid role" });
	}

	// Store role in signed cookie to make it available in Express route handlers
	// for the duration of the Auth flow
	res.cookie("pending_role", role, {
		httpOnly: true,
		signed: true,
		maxAge: 10 * 60 * 1000, // 10 minutes
	});

	res.redirect("/api/auth/google"); // start the OAuth flow
});
app.use("/api/auth", authRouter);
app.use("/api/gigs", gigsRouter);
app.use("/api/orders", ordersRouter);
app.post(
	"/api/payments/webhook",
	catchAsync(async (req, res) => {}),
);

app.get("/", authenticate, (req, res) => {
	res.send("Hello World!");
});

app.all("/*splat", (req, res) => {
	res.status(404).json({ message: "not found route" });
});

app.use(errorHandler);
export default app;
