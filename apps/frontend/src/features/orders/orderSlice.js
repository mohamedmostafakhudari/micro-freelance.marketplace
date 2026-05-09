import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createOrder, fetchOrders } from "../../services/orders";

export const createOrderThunk = createAsyncThunk(
	"order/create",
	async (orderData, thunkAPI) => {
		try {
			const response = await createOrder(orderData);
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);
export const fetchOrdersThunk = createAsyncThunk(
	"order/findAll",
	async (_, thunkAPI) => {
		try {
			const response = await fetchOrders();
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);

const initialState = {
	items: [],
	currentItem: null,
	loading: true,
	error: null,
};
export const orderSlice = createSlice({
	name: "order",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(createOrderThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(createOrderThunk.fulfilled, (state, action) => {
				return {
					...state,
					items: [...state.items, action.payload],
					loading: false,
				};
			})
			.addCase(createOrderThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			})
			.addCase(fetchOrdersThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(fetchOrdersThunk.fulfilled, (state, action) => {
				return {
					...state,
					items: action.payload,
					loading: false,
				};
			})
			.addCase(fetchOrdersThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			});
	},
});

// export orderSlice.actions

export default orderSlice.reducer;
