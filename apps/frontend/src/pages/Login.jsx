import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
	Box,
	Button,
	ButtonBase,
	FormControl,
	FormHelperText,
	IconButton,
	InputAdornment,
	InputLabel,
	Link,
	OutlinedInput,
	Stack,
	styled,
	TextField,
	Typography,
} from "@mui/material";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Link as RouterLink, useNavigate } from "react-router";
import { clearError, loginThunk } from "../features/auth/authSlice";

const GoogleSignInButton = styled(ButtonBase)(({ theme }) => ({
	display: "inline-flex",
	alignItems: "center",
	gap: "12px",
	backgroundColor: "#ffffff",
	color: "#1f1f1f",
	fontFamily: "'Google Sans', Roboto, Arial, sans-serif",
	fontSize: "14px",
	fontWeight: 500,
	letterSpacing: "0.25px",
	padding: "0 12px 0 0",
	height: "40px",
	borderRadius: "8px",
	border: "1px solid #dadce0",
	cursor: "pointer",
	userSelect: "none",
	whiteSpace: "nowrap",
	boxShadow: "none",
	transition: "background-color 0.2s ease, box-shadow 0.2s ease",

	// Google 'G' logo container
	"& .google-icon-wrapper": {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: "38px",
		height: "38px",
		borderRadius: "50%",
		marginLeft: "1px",
	},

	"& .google-icon": {
		width: "18px",
		height: "18px",
	},

	"&:hover": {
		backgroundColor: "#f8faff",
		boxShadow: "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)",
		border: "1px solid #d2e3fc",
	},

	"&:active": {
		backgroundColor: "#eaf1fb",
		boxShadow: "none",
	},

	"&:focus-visible": {
		outline: "2px solid #4285f4",
		outlineOffset: "2px",
	},

	"&.Mui-disabled": {
		opacity: 0.38,
		cursor: "not-allowed",
		pointerEvents: "auto",
	},
}));

const Login = () => {
	const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
	const isLoading = useSelector((state) => state.auth.loading);
	const error = useSelector((state) => state.auth.error);
	const dispatch = useDispatch();

	const [email, setEmail] = useState("");
	const [emailHelperText, setEmailHelperText] = useState("");
	const [emailError, setEmailError] = useState(false);

	const [password, setPassword] = useState("");
	const [passwordHelperText, setPasswordHelperText] = useState("");
	const [passwordError, setPasswordError] = useState(false);
	const [showPassword, setShowPassword] = useState(false);

	const navigate = useNavigate();

	useEffect(() => {
		dispatch(clearError());
	}, []);

	function validateEmail(value) {
		let valid;
		const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!value) {
			setEmailHelperText("This input field can't be empty");
			setEmailError(true);
			valid = false;
		} else if (!regex.test(value)) {
			setEmailHelperText(
				"You need to include proper email format (Ex: abc@gmail.com)",
			);
			setEmailError(true);
			valid = false;
		} else {
			setEmailHelperText("");
			setEmailError(false);
			valid = true;
		}
		return valid;
	}
	function handleEmailChange(e) {
		// resetEmailValidationState();
		const { value } = e.target;
		setEmail(value);
		validateEmail(value);
	}

	function validatePassword(value) {
		let valid;
		if (!value) {
			setPasswordHelperText("This input field can't be empty");
			setPasswordError(true);
			valid = false;
		} else if (value.length < 8) {
			setPasswordHelperText("Password must be at least 8 characters long");
			setPasswordError(true);
			valid = false;
			// } else if (!/[A-Z]/.test(value)) {
			// 	setPasswordHelperText("Must contain at least one uppercase letter.");
			// 	setPasswordError(true);
			// 	valid = false;
		} else {
			setPasswordHelperText("");
			setPasswordError(false);
			valid = true;
		}
		return valid;
	}
	function handlePasswordChange(e) {
		// resetPasswordValidationState();
		const { value } = e.target;
		setPassword(value);
		validatePassword(value);
	}

	const handleClickShowPassword = () => setShowPassword((show) => !show);
	const handleMouseDownPassword = (event) => {
		event.preventDefault();
	};
	const handleMouseUpPassword = (event) => {
		event.preventDefault();
	};

	async function handleSubmit(e) {
		e.preventDefault();

		const formData = {
			email,
			password,
		};

		const isEmailValid = validateEmail(email);
		const isPasswordValid = validatePassword(password);

		if (isEmailValid && isPasswordValid) {
			try {
				await dispatch(loginThunk(formData)).unwrap();
				navigate("/");
			} catch (error) {
				console.error("Failed to login", error);
			}
		}
	}

	if (isAuthenticated) {
		return (
			<Navigate
				to="/"
				replace
			/>
		);
	}

	return (
		<Box sx={{ paddingTop: "9rem" }}>
			<Box
				component={"form"}
				sx={{ padding: "2rem", marginInline: "auto", maxWidth: "32rem" }}
				noValidate
				autoCapitalize="off"
				onSubmit={handleSubmit}
			>
				<Typography
					variant="h2"
					component={"h1"}
					sx={{ textAlign: "center" }}
				>
					Login
				</Typography>
				<Typography sx={{ color: "#f00" }}>{error}</Typography>
				<Stack
					sx={{ mt: 4 }}
					spacing={2}
				>
					<TextField
						autoFocus
						id="email"
						name="email"
						type="email"
						label="Email"
						value={email}
						onChange={handleEmailChange}
						required
						helperText={emailHelperText}
						error={emailError}
					/>

					<FormControl variant="outlined">
						<InputLabel
							htmlFor="password"
							error={passwordError}
						>
							Password
						</InputLabel>
						<OutlinedInput
							id="password"
							type={showPassword ? "text" : "password"}
							name="password"
							value={password}
							onChange={handlePasswordChange}
							required
							error={passwordError}
							endAdornment={
								<InputAdornment position="end">
									<IconButton
										aria-label={
											showPassword
												? "hide the password"
												: "display the password"
										}
										onClick={handleClickShowPassword}
										onMouseDown={handleMouseDownPassword}
										onMouseUp={handleMouseUpPassword}
										edge="end"
									>
										{showPassword ? <VisibilityOff /> : <Visibility />}
									</IconButton>
								</InputAdornment>
							}
							label="Password"
						/>
						<FormHelperText error={passwordError}>
							{passwordHelperText}
						</FormHelperText>
					</FormControl>
				</Stack>

				<Stack
					sx={{ mt: 4 }}
					spacing={2}
				>
					<Button
						type="submit"
						fullWidth
						variant="contained"
						loading={isLoading}
						loadingPosition="start"
					>
						Submit
					</Button>
					<GoogleSignInButton
						component={RouterLink}
						to={"http://localhost:5000/api/auth/google"}
					>
						{" "}
						<span className="google-icon-wrapper">
							<svg
								className="google-icon"
								viewBox="0 0 18 18"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
									fill="#4285F4"
								/>
								<path
									d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
									fill="#34A853"
								/>
								<path
									d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"
									fill="#FBBC05"
								/>
								<path
									d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"
									fill="#EA4335"
								/>
							</svg>
						</span>
						Sign in with Google
					</GoogleSignInButton>
					<Link
						component={RouterLink}
						to="/auth/signup"
					>
						Don't have an account? Sign up
					</Link>
				</Stack>
			</Box>
		</Box>
	);
};

export default Login;
