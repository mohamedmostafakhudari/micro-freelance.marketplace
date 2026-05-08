import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
	createGig,
	deleteGig,
	fetchGigBySlug,
	fetchGigs,
	updateGig,
} from "../../services/gigs";

export const fetchGigsThunk = createAsyncThunk(
	"gig/findAll",
	async (_, thunkAPI) => {
		try {
			const response = await fetchGigs();
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);
export const fetchGigBySlugThunk = createAsyncThunk(
	"gig/findOneBySlug",
	async (slug, thunkAPI) => {
		try {
			const response = await fetchGigBySlug(slug);
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);
export const createGigThunk = createAsyncThunk(
	"gig/create",
	async (gigData, thunkAPI) => {
		try {
			const response = await createGig(gigData);
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);
export const updateGigThunk = createAsyncThunk(
	"gig/update",
	async ({ id, data }, thunkAPI) => {
		try {
			const response = await updateGig(id, data);
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);
export const deleteGigThunk = createAsyncThunk(
	"gig/delete",
	async (id, thunkAPI) => {
		try {
			const response = await deleteGig(id);
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);

const initialState = {
	items: [],
	currentItem: null,
	loading: false,
	error: null,
};

export const gigSlice = createSlice({
	name: "gig",
	initialState,
	reducers: {
		resetCurrentItem(state, action) {
			state.currentItem = null;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchGigsThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(fetchGigsThunk.fulfilled, (state, action) => {
				return {
					...state,
					items: action.payload,
					loading: false,
				};
			})
			.addCase(fetchGigsThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			})
			.addCase(fetchGigBySlugThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(fetchGigBySlugThunk.fulfilled, (state, action) => {
				return {
					...state,
					currentItem: action.payload,
					loading: false,
				};
			})
			.addCase(fetchGigBySlugThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			})
			.addCase(createGigThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(createGigThunk.fulfilled, (state, action) => {
				return {
					...state,
					items: [...state.items, action.payload],
					loading: false,
				};
			})
			.addCase(createGigThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			})
			.addCase(updateGigThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(updateGigThunk.fulfilled, (state, action) => {
				const gigs = state.items;
				const currentGigIdx = gigs.findIndex(
					(g) => g._id === action.payload._id,
				);

				gigs[currentGigIdx] = action.payload;
				state.loading = false;
			})
			.addCase(updateGigThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			})
			.addCase(deleteGigThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(deleteGigThunk.fulfilled, (state, action) => {
				return {
					...state,
					items: state.items.filter((it) => it._id !== action.payload._id),
					loading: false,
				};
			})
			.addCase(deleteGigThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			});
	},
});

export const { resetCurrentItem } = gigSlice.actions;

export default gigSlice.reducer;
