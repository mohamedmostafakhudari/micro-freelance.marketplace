import { api } from "./api";

export async function loginUser(credentials) {
	try {
		const response = await api.post("/auth/login", credentials);
		console.log(response);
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

export async function registerUser(userData) {
	try {
		const response = await api.post("/auth/register", userData);

		return response;
	} catch (error) {
		if (error.response) {
			console.error("Server Error:", error.response.data.message);
		} else if (error.request) {
			console.error("Network Error: No response", error.request);
		} else {
			console.error("Error:", error.message);
		}

		throw error;
	}
}

export async function getMe() {
	try {
		const response = await api.get("/auth/me");

		return response;
	} catch (error) {
		// console.log(error);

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

export async function logoutUser() {
	try {
		const response = await api.post("/auth/logout");
		return response;
	} catch (error) {
		if (error.response) {
			console.error("Server Error:", error.response);
		} else if (error.request) {
			console.error("Network Error: No response", error.request);
		} else {
			console.error("Error:", error.message);
		}
		// console.log(error);
		throw error;
	}
}
