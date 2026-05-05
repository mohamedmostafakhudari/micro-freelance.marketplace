import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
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

		const foundOrders = Order.find(filter);

		const populatedOrders = await foundOrders
			.populate("buyer", "name avatar")
			.popular("seller", "name avatar")
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(Number(limit));

		const orderCount = await Order.countDocuments(filter);

		return res.status(200).json({
			message: "List of orders.",
			data: populatedOrders,
			pagination: {
				total: orderCount,
				page: Number(page),
				pages: Math.ceil(total / limit),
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

// payment
router.post(
	"/:id/payment",
	catchAsync(async (req, res) => {}),
);

export default router;
