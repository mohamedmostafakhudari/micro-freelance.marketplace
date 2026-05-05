import { body, validationResult } from "express-validator";

export const validateUpdateGig = [
	body("title").trim().isLength({ min: 10, max: 100 }),
	body("shortDesc").trim().isLength({ max: 120 }),
	body("description").isLength({ min: 30 }),

	body("category")
		.trim()
		.isIn(["web development", "design", "writing", "video-editing"]),

	body("subCategory").trim().notEmpty(),

	body("price").isFloat({ min: 5 }),

	body("deliveryTime").isInt({ min: 1 }),

	body("revisions").optional().isInt({ min: 0 }),

	body("features")
		.optional()
		.isArray()
		.custom((arr) => arr.every((item) => typeof item === "string")),

	body("coverImage").trim().notEmpty().isURL(),

	body("images")
		.optional()
		.isArray()
		.custom((arr) =>
			arr.every(
				(item) => typeof item === "string" && /^https?:\/\//.test(item),
			),
		),
	(req, res, next) => {
		const errors = validationResult(req);

		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		next();
	},
];
