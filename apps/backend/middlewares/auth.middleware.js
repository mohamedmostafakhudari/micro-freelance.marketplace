import passport from "passport";

export async function authenticate(req, res, next) {
	console.log(req.cookies);
	/* to methods of authentication but handled by the same middlewares [identical JWTs] */
	passport.authenticate("jwt", { session: false }, (err, user, info) => {
		if (err) return next(err);

		if (!user) {
			const message =
				info?.message === "No auth token"
					? "No token provided"
					: info?.message === "jwt expired"
						? "Token expired, please login again"
						: "Invalid token";

			return res.status(401).json({ error: message });
		}

		req.user = user;
		next();
	})(req, res, next);
}
