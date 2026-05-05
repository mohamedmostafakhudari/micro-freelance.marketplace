import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import hash from "../utils/hash.js";

const userSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			minlength: 3,
			trim: true,
		},
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			validate: {
				validator: function (v) {
					return /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v);
				},
				message: (props) => `${props.value} is not a valid email!`,
			},
		},
		password: {
			type: String,
			minlength: 8,
			select: false, // used to exclude it from query results
		},
		role: {
			type: String,
			enum: ["buyer", "seller", "admin"],
			default: "buyer",
		},
		avatar: {
			type: String,
			default: "/images/default-avatar.png",
		},
		googleId: String,
	},
	{
		timestamps: true,
		versionKey: false,
		strict: true,
	},
);

userSchema.pre("save", async function () {
	if (this.isModified("password")) {
		this.password = await hash(this.password);
	}
});

userSchema.methods.comparePassword = async function (candidatePassword) {
	return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.generateAuthToken = function () {
	return jwt.sign(
		{ sub: this._id, role: this.role },
		process.env.SECRET_ACCESS_TOKEN,
		{
			expiresIn: "20m",
		},
	);
};

const User = mongoose.model("User", userSchema);

export default User;
