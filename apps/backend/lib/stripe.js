import Stripe from "stripe";

export function createStripeClient() {
	const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
	return stripe;
}
