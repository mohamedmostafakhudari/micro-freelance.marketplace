import { configureStore } from "@reduxjs/toolkit";
import authSliceReducer from "../features/auth/authSlice";
import gigSliceReducer from "../features/gigs/gigSlice";
import orderSliceReducer from "../features/orders/orderSlice";

const store = configureStore({
	reducer: {
		auth: authSliceReducer,
		gig: gigSliceReducer,
		order: orderSliceReducer,
	},
});

export default store;
