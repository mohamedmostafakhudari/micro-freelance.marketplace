import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const getGigsThunk = createAsyncThunk("gig/findAll", async (_, thunkAPI) => {
	try {
		const response = await getGigs();
		return response.data;
	} catch (error) {}
});

const getGigThunk = createAsyncThunk("gig/findOne", async (id, thunkAPI) => {
	try {
		const response = await getGig();
		return response.data;
	} catch (error) {}
});

const createGigThunk = createAsyncThunk();
const initialState = {
	items: [],
	currentItem: null,
	loading: true,
	error: null,
};

export const gigSlice = createSlice({
	name: "gig",
	initialState,
	reducers: {},
});

// export gigSlice.actions

export default gigSlice.reducer;
