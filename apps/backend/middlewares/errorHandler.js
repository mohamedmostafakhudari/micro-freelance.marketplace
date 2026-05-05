import AppError from "../utils/AppError.js";

const errorHandler = (err, req, res, next) => {
	console.error("Error:", err.message);
	if (err instanceof AppError) {
		res.status(err.status).json({ message: err.message });
	}
	console.log(err.message);
	console.log(err.stack);
	res.status(500).json({
		message: "Internal Server Error",
	});
};

export default errorHandler;
