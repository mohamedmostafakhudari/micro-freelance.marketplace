import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
	getMe,
	loginUser,
	logoutUser,
	registerUser,
} from "../../services/auth";

export const loginThunk = createAsyncThunk(
	"auth/login",
	async (credentials, thunkAPI) => {
		try {
			const response = await loginUser(credentials);
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);

export const registerThunk = createAsyncThunk(
	"auth/register",
	async (userData, thunkAPI) => {
		try {
			const response = await registerUser(userData);
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);

export const getMeThunk = createAsyncThunk(
	"auth/getMe",
	async (_, thunkAPI) => {
		try {
			const response = await getMe();
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);

export const logoutThunk = createAsyncThunk(
	"auth/logout",
	async (_, thunkAPI) => {
		try {
			const response = await logoutUser();
			return response.data;
		} catch (error) {
			return thunkAPI.rejectWithValue(error.response.data.error);
		}
	},
);

const initialState = {
	currentUser: null,
	isAuthenticated: false,
	loading: true,
	error: null,
};

export const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		clearError: (state) => {
			return {
				...state,
				error: null,
			};
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(loginThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(loginThunk.fulfilled, (state, action) => {
				console.log(action.payload);
				return {
					...state,
					loading: false,
					currentUser: action.payload,
					isAuthenticated: true,
				};
			})
			.addCase(loginThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			})
			.addCase(registerThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(registerThunk.fulfilled, (state, action) => {
				return {
					...state,
					loading: false,
				};
			})
			.addCase(registerThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			})
			.addCase(getMeThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(getMeThunk.fulfilled, (state, action) => {
				// called when the app loads for ProtectedRoute
				return {
					...state,
					currentUser: action.payload,
					isAuthenticated: true,
					loading: false,
				};
			})
			.addCase(getMeThunk.rejected, (state, action) => {
				// console.log(action.payload);
				return {
					...state,
					loading: false,
				};
			})
			.addCase(logoutThunk.pending, (state) => {
				return {
					...state,
					loading: true,
					error: null,
				};
			})
			.addCase(logoutThunk.fulfilled, (state, action) => {
				return {
					...state,
					loading: false,
					currentUser: null,
					isAuthenticated: false,
				};
			})
			.addCase(logoutThunk.rejected, (state, action) => {
				return {
					...state,
					loading: false,
					error: action.payload,
				};
			});
	},
});

export const { clearError } = authSlice.actions;
// export const selectXyz = (state) => state.auth.xyz
export default authSlice.reducer;
