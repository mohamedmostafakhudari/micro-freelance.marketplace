import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
	{
		buyer: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},

		seller: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},

		gig: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Gig",
			required: true,
		},

		title: {
			type: String,
			required: true,
			trim: true,
		},

		price: {
			type: Number,
			required: true,
			min: 0,
		},

		status: {
			type: String,
			enum: ["pending", "paid", "delivered", "completed"],
			default: "pending",
		},

		paymentIntentId: {
			type: String,
		},

		requirements: {
			type: String,
			trim: true,
			default: "",
		},

		deliveredAt: Date,

		completedAt: Date,
	},
	{
		timestamps: true,
		versionKey: false,
	},
);

const Order = new mongoose.model("Order", orderSchema);

export default Order;
