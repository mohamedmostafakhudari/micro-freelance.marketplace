import mongoose from "mongoose";

const gigSchema = new mongoose.Schema(
	{
		slug: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		title: {
			type: String,
			required: true,
			minlength: 10,
			maxlength: 100,
			trim: true,
		},
		shortDesc: {
			type: String,
			required: true,
			trim: true,
			maxlength: 120,
		},
		description: {
			type: String,
			required: true,
			minlength: 30,
		},
		category: {
			type: String,
			required: true,
			enum: ["web development", "design", "writing", "video-editing"],
		},
		subCategory: {
			type: String,
			required: true,
		},

		price: {
			type: Number,
			required: true,
			min: 5,
		},
		deliveryTime: {
			type: Number,
			required: true,
			min: 1,
		},
		revisions: {
			type: Number,
			default: 0,
			min: 0,
		},
		features: {
			type: [String],
			default: [],
		},
		coverImage: {
			type: String,
			required: true,
		},
		images: {
			type: [String],
			default: [],
		},
		seller: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		rating: {
			type: Number,
			default: 0,
			min: 0,
			max: 5,
		},
		reviewCount: {
			type: Number,
			default: 0,
		},
		sales: {
			type: Number,
			default: 0,
		},
	},
	{
		timestamps: true,
		versionKey: false,
		strict: true,
	},
);

const Gig = mongoose.model("Gig", gigSchema);

export default Gig;
