import passport from "passport";
import { Strategy as JWTStrategy } from "passport-jwt";

const cookieExtractor = function (req) {
	// we needed custom extractor because cookies are multiple key-value pairs
	let token = null;
	if (req && req.cookies) {
		token = req.cookies["access_token"];
	}
	return token;
};

const options = {
	jwtFromRequest: cookieExtractor,
	secretOrKey: process.env.SECRET_ACCESS_TOKEN,
};

passport.use(
	new JWTStrategy(options, async (jwt_payload, done) => {
		try {
			// done payload = pass the payload to req.user and continue the request
			if (jwt_payload) return done(null, jwt_payload);
			// done false = not authenticated and 401 unauthorized throw
			return done(null, false);
		} catch (err) {
			// err = 500 internal server error
			return done(err, false);
		}
	}),
);
