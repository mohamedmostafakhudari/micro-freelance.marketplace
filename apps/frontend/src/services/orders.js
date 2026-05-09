import { api } from "./api";

export async function fetchOrders() {
	try {
		const response = await api.get("/orders");
		return response;
	} catch (error) {
		if (error.response) {
			console.error("Server Error:", error.response);
		} else if (error.request) {
			console.error("Network Error: No response", error.request);
		} else {
			console.error("Error:", error.message);
		}

		throw error;
	}
}
export async function createOrder(orderData) {
	try {
		const response = await api.post("/orders", orderData);
		return response;
	} catch (error) {
		if (error.response) {
			console.error("Server Error:", error.response);
		} else if (error.request) {
			console.error("Network Error: No response", error.request);
		} else {
			console.error("Error:", error.message);
		}

		throw error;
	}
}

export async function createPaymentIntent(gigId) {
	try {
		const response = await api.post("/orders/create-payment-intent", {
			gigId,
		});
		return response;
	} catch (error) {
		if (error.response) {
			console.error("Server Error:", error.response);
		} else if (error.request) {
			console.error("Network Error: No response", error.request);
		} else {
			console.error("Error:", error.message);
		}

		throw error;
	}
}
