import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
	Box,
	Button,
	Checkbox,
	FormControl,
	FormControlLabel,
	FormGroup,
	FormHelperText,
	IconButton,
	InputAdornment,
	InputLabel,
	Link,
	OutlinedInput,
	Stack,
	TextField,
	Typography,
} from "@mui/material";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Link as RouterLink, useNavigate } from "react-router";
import { clearError, registerThunk } from "../features/auth/authSlice";

const SignUp = () => {
	const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
	const isLoading = useSelector((state) => state.auth.loading);
	const error = useSelector((state) => state.auth.error);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const [name, setName] = useState("");
	const [nameHelperText, setNameHelperText] = useState("");
	const [nameError, setNameError] = useState(false);

	const [email, setEmail] = useState("");
	const [emailHelperText, setEmailHelperText] = useState("");
	const [emailError, setEmailError] = useState(false);

	const [password, setPassword] = useState("");
	const [passwordHelperText, setPasswordHelperText] = useState("");
	const [passwordError, setPasswordError] = useState(false);

	const [confirmPassword, setConfirmPassword] = useState("");
	const [confirmPasswordHelperText, setConfirmPasswordHelperText] =
		useState("");
	const [confirmPasswordError, setConfirmPasswordError] = useState(false);

	const [showPassword, setShowPassword] = useState(false);

	const [isSeller, setIsSeller] = useState(false);

	useEffect(() => {
		dispatch(clearError());
	}, []);

	function validateName(value) {
		let valid;
		if (!value) {
			setNameHelperText("This input field can't be empty");
			setNameError(true);
			valid = false;
		} else if (value.length < 3) {
			setNameHelperText("The name field must have at least 3 characters");
			setNameError(true);
			valid = false;
		} else if (value.length > 50) {
			setNameHelperText("The name field can't be longer than 50 characters");
			setNameError(true);
			valid = false;
		} else if (!/[a-z]+/i.test(value)) {
			setNameHelperText(
				"The name field must contain at least on alphabet character [a..z]",
			);
			setNameError(true);
			valid = false;
		} else {
			setNameHelperText("");
			setNameError(false);
			valid = true;
		}
		return valid;
	}
	function handleNameChange(e) {
		const { value } = e.target;
		setName(value);
		validateName(value);
	}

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
		} else if (!/[A-Z]/.test(value)) {
			setPasswordHelperText("Must contain at least one uppercase letter.");
			setPasswordError(true);
			valid = false;
		} else {
			setPasswordHelperText("");
			setPasswordError(false);
			valid = true;
		}
		return valid;
	}
	function handlePasswordChange(e) {
		const { value } = e.target;
		setPassword(value);
		validatePassword(value);
	}

	function resetConfirmPasswordError() {
		setConfirmPasswordHelperText("");
		setConfirmPasswordError(false);
	}
	function handleConfirmPasswordChange(e) {
		const { value } = e.target;
		setConfirmPassword(value);
	}

	function checkPasswordMatch() {
		const match = password === confirmPassword;
		if (!match) {
			setPasswordHelperText("Password and Confirm Password must match.");
			setConfirmPasswordHelperText(
				"Password and Confirm Password must match.",
			);
			setPasswordError(true);
			setConfirmPasswordError(true);
		}
		return match;
	}

	const handleClickShowPassword = () => setShowPassword((show) => !show);
	const handleMouseDownPassword = (event) => {
		event.preventDefault();
	};
	const handleMouseUpPassword = (event) => {
		event.preventDefault();
	};

	function handleSubmit(e) {
		e.preventDefault();

		const formData = {
			name,
			email,
			password,
			role: isSeller ? "seller" : "buyer",
		};

		const isNameValid = validateName(name);
		const isEmailValid = validateEmail(email);
		const isPasswordValid = validatePassword(password);

		const isPasswordMatch = checkPasswordMatch();

		if (isNameValid && isEmailValid && isPasswordValid && isPasswordMatch) {
			dispatch(registerThunk(formData)).then(() => {
				navigate("/auth/login");
			});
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
					Register
				</Typography>
				<Typography sx={{ color: "#f00" }}>{error}</Typography>
				<Stack
					sx={{ mt: 4 }}
					spacing={2}
				>
					<TextField
						autoFocus
						id="name"
						name="name"
						label="Name"
						value={name}
						onChange={handleNameChange}
						required
						helperText={nameHelperText}
						error={nameError}
					/>
					<TextField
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
					<FormControl variant="outlined">
						<InputLabel
							htmlFor="confirmPassword"
							error={confirmPasswordError}
						>
							Confirm Password
						</InputLabel>
						<OutlinedInput
							id="confirmPassword"
							type={showPassword ? "text" : "password"}
							name="confirmPassword"
							value={confirmPassword}
							onChange={handleConfirmPasswordChange}
							required
							error={confirmPasswordError}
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
							label="Confirm Password"
						/>
						<FormHelperText error={confirmPasswordError}>
							{confirmPasswordHelperText}
						</FormHelperText>
					</FormControl>
					<FormGroup>
						<FormControlLabel
							control={
								<Checkbox
									value={isSeller}
									onChange={(e) => setIsSeller(e.target.checked)}
								/>
							}
							label="I am a seller"
						/>
					</FormGroup>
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
					<Link
						component={RouterLink}
						to="/auth/login"
					>
						Already have an account? Sign in
					</Link>
				</Stack>
			</Box>
		</Box>
	);
};

export default SignUp;
