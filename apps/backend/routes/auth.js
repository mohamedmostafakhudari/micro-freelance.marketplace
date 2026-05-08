import express from "express";
import jwt from "jsonwebtoken";
import { createClient } from "../lib/supabaseServerClient.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";

const router = express.Router();

router.get("/me", authenticate, async function (req, res, next) {
	const { sub: userId } = req.user;
	const user = await User.findById(userId).select("_id name avatar role");
	if (!user) return res.status(404).json({ error: "User not found" });
	res.status(200).json(user);
});

router.get(
	"/google",
	catchAsync(async (req, res, next) => {
		const supabase = createClient(req, res);

		const { data, error } = await supabase.auth.signInWithOAuth({
			provider: "google",
			options: {
				redirectTo: "http://localhost:5000/api/auth/google/callback",
			},
		});
		// console.log("Data from Signin with oAuth", data);
		if (error) throw new AppError(error.message, 500);

		// Supabase gives us the Google login URL - redirect the user there
		if (data.url) {
			res.redirect(data.url);
		}
	}),
);

router.get(
	"/google/callback",
	catchAsync(async (req, res) => {
		// console.log("i am here");
		const supabase = createClient(req, res);
		const code = req.query.code;

		if (!code) throw new AppError("Missing code", 400);

		const { data, error } = await supabase.auth.exchangeCodeForSession(code);
		if (error) throw new AppError("Auth failed", 401);

		// console.log("Data from code exchange", data);
		const supabaseUser = data.user;

		let user = await User.findOne({ email: supabaseUser.email });

		if (!user) {
			// const pendingRole = req.signedCookies.pending_role;

			// if (!pendingRole) {
			// someone hit the callback without going through the /join
			// return res.redirect("http://localhost:5173/join?error=role_required");
			// }

			user = await User.create({
				email: supabaseUser.email,
				name: supabaseUser.user_metadata.full_name,
				googleId: supabaseUser.id,
				role: pendingRole,
			});

			res.clearCookie("pending_role");
		} else {
			if (!user.googleId) {
				// someone signed up with local email/password and now trying to sign in with Google
				// using the same email
				// link Google if not linked yet
				user.googleId = supabaseUser.id;
				await user.save();
			}
		}

		const token = jwt.sign(
			{ sub: user._id, role: user.role },
			process.env.SECRET_ACCESS_TOKEN,
			{
				expiresIn: 20 * 60 * 1000,
			},
		);

		const options = {
			maxAge: 20 * 60 * 1000, // expires in 20 mins
			httpOnly: true, // only accessible by the web server (document.cookie won't work)
			secure: true,
		};

		res.cookie("access_token", token, options);

		return res.redirect("http://localhost:5173");
	}),
);

router.post(
	"/register",
	catchAsync(async (req, res, next) => {
		const { name, email, password, role } = req.body;

		const userExist = await User.findOne({ email }).exec();
		if (userExist)
			throw new AppError(
				"It seems you already have an account, please log in instead.",
				400,
			);
		const user = new User({ name, email, password, role });

		await user.save();

		res.status(201).json({
			message:
				"Thank you for registering with us. Your account has been successfully created.",
		});
	}),
);

router.post(
	"/login",
	catchAsync(async (req, res, next) => {
		const { email, password } = req.body;

		// select("+password") so we can compare passwords, otherwise it won't be part of user (select false => schema)
		const user = await User.findOne({ email }).select("+password").exec();
		if (!user) throw new AppError("Invalid Email or Password", 400);

		const isMatch = await user.comparePassword(password);
		if (!isMatch) throw new AppError("Invalid Email or Password", 400);

		const options = {
			maxAge: 20 * 60 * 1000, // expires in 20 mins
			httpOnly: true, // only accessible by the web server (document.cookie won't work)
			secure: false, // in production this have to be true
		};
		const token = user.generateAuthToken();

		// store access_token cookie
		res.cookie("access_token", token, options);

		res.status(200).json({
			_id: user._id,
			name: user.name,
			avatar: user.avatar,
			role: user.role,
		});
	}),
);

router.post(
	"/logout",
	catchAsync(async (req, res) => {
		res.clearCookie("access_token").json({ message: "Logged out" });
	}),
);

export default router;
