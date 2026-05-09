import express from "express";
import { createStripeClient } from "../lib/stripe.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import restrictTo from "../middlewares/restrictTo.middleware.js";
import Gig from "../models/Gig.js";
import Order from "../models/Order.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";

const router = express.Router();

router.use(authenticate);

// get current user orders
router.get(
	"/",
	catchAsync(async (req, res) => {
		const { page = 1, limit = 10, status } = req.query;
		const { sub: userId, role } = req.user;
		let filter = {};

		if (role === "seller") {
			filter.seller = userId;
		} else if (role === "buyer") {
			filter.buyer = userId;
		}

		if (status) filter.status = status;

		const skip = (page - 1) * limit;

		const query = Order.find(filter)
			.populate("buyer", "name avatar")
			.populate("seller", "name avatar") // ← was .popular()
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(Number(limit));

		const populatedOrders = await query;

		if (!populatedOrders || populatedOrders.length === 0) {
			throw new AppError("No Orders Found", 404);
		}

		const orderCount = await Order.countDocuments(filter);

		return res.status(200).json({
			message: "List of orders.",
			data: populatedOrders,
			pagination: {
				total: orderCount,
				page: Number(page),
				pages: Math.ceil(orderCount / limit),
			},
		});
	}),
);

// get single order
router.get(
	"/:id",
	catchAsync(async (req, res) => {
		const { id } = req.params;
		const order = await Order.findById(id)
			.populate("buyer", "name avatar email")
			.populate("seller", "name avatar email");
		return res.status(200).json({ status: "success", data: { order } });
	}),
);

// create order
router.post(
	"/",
	restrictTo("buyer"),
	catchAsync(async (req, res) => {
		const { gigId, requirements, paymentIntentId } = req.body;

		const foundGig = await Gig.findById(gigId);
		if (!foundGig) {
			throw new AppError("Not Found Gig", 404);
		}

		const newOrder = new Order({
			buyer: req.user.sub,
			seller: foundGig.seller,
			gig: foundGig._id,
			title: foundGig.title,
			price: foundGig.price,
			paymentIntentId,
			requirements,
		});
		await newOrder.save();

		res.status(201).json(newOrder);
	}),
);
// update order status
router.patch(
	"/:id/status",
	catchAsync(async (req, res) => {
		const { status } = req.body;
		const { id: orderId } = req.params;
		const { sub: userId } = req.user;

		const order = await Order.findById(orderId);
		if (!order) throw new AppError("Order not found", 404);

		const isBuyer = order.buyer.toString() === userId;
		const isSeller = order.seller.toString() === userId;

		/* the idea is to make order status updates transitions predictable and in the logical order */
		const statusUpdates = {
			pending: "in_progress",
			in_progress: "delivered",
			delivered: "completed",
		};

		const sellerAllowedTransitions = ["in_progress", "delivered"];
		const buyerAllowedTransitions = ["completed"];

		/* statusUpdates[order.status] -> next status */
		const nextOrderStatus = statusUpdates[order.status];
		/* and here to make order status updates one way and for authorized users */
		if (
			!nextOrderStatus ||
			status !== nextOrderStatus ||
			(isSeller && !sellerAllowedTransitions.includes(nextOrderStatus)) ||
			(isBuyer && !buyerAllowedTransitions.includes(nextOrderStatus))
		) {
			throw new AppError("Invalid order status update", 400);
		}

		order.status = status;
		if (status === "delivered") order.deliveredAt = new Date();
		if (status === "completed") order.completedAt = new Date();

		res.status(200).json({
			status: "success",
			data: { order },
		});
	}),
);

// create payment intent
router.post(
	"/create-payment-intent",
	catchAsync(async (req, res) => {
		const { gigId } = req.body;

		const gig = await Gig.findById(gigId);
		if (!gig) {
			throw new AppError("Not Found Gig", 404);
		}

		const stripe = createStripeClient();

		/* paymentIntent = object to track the payment process from initial 
		checkout to final success or failure */
		const paymentIntent = await stripe.paymentIntents.create({
			amount: gig.price * 100, // amount in cents
			currency: "usd",
			automatic_payment_methods: {
				enabled: true,
			},
		});
		console.log(paymentIntent.client_secret);
		res.status(200).json({
			clientSecret: paymentIntent.client_secret,
		});
	}),
);

export default router;
