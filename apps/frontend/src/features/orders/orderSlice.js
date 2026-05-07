import { createSlice } from "@reduxjs/toolkit";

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
});

// export orderSlice.actions

export default orderSlice.reducer;
