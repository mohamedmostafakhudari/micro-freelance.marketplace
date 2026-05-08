import { api } from "./api";

export async function fetchGigs() {
	try {
		const response = await api.get("/gigs");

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
export async function fetchGigBySlug(slug) {
	try {
		const response = await api.get(`/gigs/${slug}`);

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
export async function createGig(gigData) {
	try {
		const response = await api.post("/gigs", gigData);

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
export async function updateGig(id, data) {
	try {
		const response = await api.put(`/gigs/${id}`, data);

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
export async function deleteGig(id) {
	try {
		const response = await api.delete(`/gigs/${id}`);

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
