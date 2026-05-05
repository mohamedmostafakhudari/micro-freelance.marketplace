import express from "express";
import slugify from "slugify";
import { authenticate } from "../middlewares/auth.middleware.js";
import restrictTo from "../middlewares/restrictTo.middleware.js";
import { validateCreateGig } from "../middlewares/validators/validateCreateGig.js";
import { validateUpdateGig } from "../middlewares/validators/validateUpdateGig.js";
import Gig from "../models/Gig.js";
import Order from "../models/Order.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";

const router = express.Router();

router.use(authenticate);

// create gig
router.post(
	"/",
	restrictTo("seller"),
	validateCreateGig,
	catchAsync(async (req, res) => {
		const seller = req.user.sub;
		const {
			title,
			shortDesc,
			description,
			category,
			subCategory,
			price,
			deliveryTime,
			revisions,
			features,
			coverImage,
			images,
		} = req.body;

		const slug = `${slugify(title, {
			lower: true,
			strict: true,
		})}-${Date.now()}`;

		const gig = await Gig.create({
			slug,
			title,
			shortDesc,
			description,
			category,
			subCategory,
			price,
			deliveryTime,
			revisions,
			features,
			coverImage,
			images,
			seller: seller,
		});

		res
			.status(201)
			.json({ message: "a new gig created successfully", data: [gig] });
	}),
);

// find gigs
router.get(
	"/",
	catchAsync(async (req, res) => {
		const { limit, ...filters } = req.query;
		let foundGigs = Gig.find(filters).limit(limit);

		// const {limit, ...filters} = req.query;

		// for (const [key, val] of Object.entires(filters)) {
		// 	foundGigs = foundGigs.filter(g => g[key] === val);
		// }

		// foundGigs = foundGigs.slice
		const populatedGigs = await foundGigs
			.populate("seller", "name avatar")
			.lean();
		res.status(200).json({ message: "all gigs", data: populatedGigs });
	}),
);

// find a single gig
router.get(
	"/:id",
	catchAsync(async (req, res) => {
		const { id } = req.params;
		let foundGig = Gig.findById(id);

		const populatedGig = await foundGig
			.populate("seller", "name avatar")
			.lean();

		res
			.status(200)
			.json({ message: `gig with id ${id}`, data: [populatedGig] });
	}),
);

// update gig
router.put(
	"/:id",
	restrictTo("seller"),
	validateUpdateGig,
	catchAsync(async (req, res) => {
		const { id: gigId } = req.params;
		const { sub: userId } = req.user;

		const updatedGig = await Gig.findOneAndUpdate(
			{ _id: gigId, seller: userId },
			{ $set: req.body },
			{ runValidators: true, new: true },
		);

		if (!updatedGig) {
			throw new AppError("Gig not found or not authorized", 404);
		}

		return res.status(201).json({
			message: `Gig with id [${gigId}] got updated`,
			data: [updatedGig],
		});
	}),
);

router.delete(
	"/:id",
	restrictTo("seller"),
	catchAsync(async (req, res) => {
		const { id: gigId } = req.params;
		const { sub: userId } = req.user;

		const deletedGig = await Gig.findOneAndDelete({
			_id: gigId,
			seller: userId,
		});

		if (!deletedGig) {
			throw new AppError("Gig not found or not authorized", 404);
		}

		return res.status(200).json({
			message: `Gig with id [${gigId}] got deleted`,
			data: [deletedGig],
		});
	}),
);

router.post(
	"/:id/orders",
	restrictTo("buyer"),
	catchAsync(async (req, res) => {
		const { id: gigId } = req.params;
		const { sub: buyerId } = req.user;

		const foundGig = await Gig.findById(gigId);

		if (!foundGig) throw new AppError("Not Found Gig", 400);

		const { title, price, seller } = foundGig;

		const foundOrder = await Order.findOne({ buyer: buyerId, gig: gigId });
		if (foundOrder)
			throw new AppError("You have already made an order on this Gig", 400);

		// why snapshot title and price here?
		// because they may be changed later by the seller
		const order = await Order.create({
			buyer: buyerId,
			seller,
			gig: gigId,
			title,
			price,
		});

		return res.status(201).json({
			message: `A new order is created with ID [${order._id}]`,
			data: [order],
		});
	}),
);
export default router;
