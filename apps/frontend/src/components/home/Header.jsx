import { Search as SearchIcon } from "@mui/icons-material";
import {
	Box,
	Button,
	FilledInput,
	FormControl,
	Grid,
	InputAdornment,
	Stack,
	Typography,
} from "@mui/material";
const tags = ["UI Design", "Web Design", "Logo Design", "NFT Art"];
const brandImageNames = [
	"brand-1.svg",
	"brand-2.svg",
	"brand-3.svg",
	"brand-4.svg",
];
// columns={{ xs: 4, sm: 8, md: 12 }}

const Header = () => {
	return (
		<Grid
			container
			spacing={{ xs: 2, md: 3 }}
			sx={{ alignItems: "center" }}
		>
			<Grid size={{ xs: 12, md: 6 }}>
				<Box
					sx={{
						backgroundImage: `url('/hero.jpg')`,
						backgroundSize: "cover",
						backgroundPosition: "center",
						width: "100%",
						flex: "auto",
						height: "600px",
						alignSelf: "stretch",
					}}
				></Box>
			</Grid>
			<Grid size={{ xs: 12, md: 6 }}>
				<Box>
					<Typography
						variant="h3"
						sx={{ fontWeight: "bold", lineHeight: "1" }}
					>
						Join the worlds's work{" "}
						<Typography
							sx={{
								fontSize: "inherit",
								fontWeight: "inherit",
								color: "text.primary",
							}}
							component={"span"}
						>
							marketplace
						</Typography>
					</Typography>
					<Stack
						spacing={3}
						sx={{ mt: 4 }}
					>
						<Stack
							direction="row"
							sx={{ mt: 4 }}
						>
							<FormControl
								sx={{
									width: "100%",
									"& .MuiFilledInput-root": {
										backgroundColor: "#fff",
									},
									"& .MuiFilledInput-input": {
										paddingBlock: "0.8rem",
									},
								}}
								variant="standard"
							>
								<FilledInput
									fullWidth
									id={`search-input`}
									name="search-input"
									placeholder="Search for your service"
									startAdornment={
										<InputAdornment position="start">
											<SearchIcon />
										</InputAdornment>
									}
								/>
							</FormControl>
							<Button
								variant="contained"
								size="large"
								sx={{
									borderRadius: "0",
									paddingInline: "1.5rem",
									color: "primary.contrastText",
								}}
							>
								Search
							</Button>
						</Stack>

						<Stack
							direction="row"
							spacing={1}
						>
							<Typography sx={{ fontWeight: "bold" }}>Popular:</Typography>
							<Stack
								direction={"row"}
								spacing={1}
								sx={{ alignItems: "center" }}
							>
								{tags.map((t, i) => {
									if (i === 0) {
										return <Typography>{t}</Typography>;
									} else {
										return (
											<>
												<Box
													sx={{
														backgroundColor: "secondary.main",
														width: "0.5rem",
														height: "0.5rem",
													}}
												></Box>
												<Typography>{t}</Typography>
											</>
										);
									}
								})}
							</Stack>
						</Stack>
					</Stack>
					<Stack
						sx={{ marginTop: "5rem" }}
						spacing={2}
					>
						<Box>
							<Typography
								variant="h5"
								sx={{ fontWeight: "bold", color: "text.primary" }}
							>
								Trusted by
							</Typography>

							<Typography
								variant="subtitle1"
								sx={{ color: "common.black", fontWeight: "600" }}
							>
								100,000+ Business
							</Typography>
						</Box>
						<Stack
							spacing={4}
							direction="row"
							sx={{
								alignItems: "center",
								filter: "grayscale(100%)",
								opacity: 0.7,
								flexWrap: "wrap",
								gap: "1.5rem",
							}}
						>
							{brandImageNames.map((n) => (
								<Box
									key={n}
									sx={{ maxWidth: "6rem" }}
									component={"img"}
									src={`/${n}`}
								/>
							))}
						</Stack>
					</Stack>
				</Box>
			</Grid>
		</Grid>
	);
	return (
		<Stack
			direction={"row"}
			spacing={3}
			sx={{ alignItems: "center" }}
		>
			<Box
				sx={{
					backgroundImage: `url('/hero.jpg')`,
					backgroundSize: "cover",
					backgroundPosition: "center",
					minWidth: "500px",
					flex: "auto",
					height: "600px",
					alignSelf: "stretch",
				}}
			></Box>
			<Box>
				<Typography
					variant="h3"
					sx={{ fontWeight: "bold", lineHeight: "1" }}
				>
					Join the worlds's work{" "}
					<Typography
						sx={{
							fontSize: "inherit",
							fontWeight: "inherit",
							color: "text.primary",
						}}
						component={"span"}
					>
						marketplace
					</Typography>
				</Typography>
				<Stack
					spacing={3}
					sx={{ mt: 4 }}
				>
					<Stack
						direction="row"
						sx={{ mt: 4 }}
					>
						<FormControl
							sx={{
								width: "100%",
								"& .MuiFilledInput-root": {
									backgroundColor: "#fff",
								},
								"& .MuiFilledInput-input": {
									paddingBlock: "0.8rem",
								},
							}}
							variant="standard"
						>
							<FilledInput
								fullWidth
								id={`search-input`}
								name="search-input"
								placeholder="Search for your service"
								startAdornment={
									<InputAdornment position="start">
										<SearchIcon />
									</InputAdornment>
								}
							/>
						</FormControl>
						<Button
							variant="contained"
							size="large"
							sx={{
								borderRadius: "0",
								paddingInline: "1.5rem",
								color: "primary.contrastText",
							}}
						>
							Search
						</Button>
					</Stack>

					<Stack
						direction="row"
						spacing={1}
					>
						<Typography sx={{ fontWeight: "bold" }}>Popular:</Typography>
						<Stack
							direction={"row"}
							spacing={1}
							sx={{ alignItems: "center" }}
						>
							{tags.map((t, i) => {
								if (i === 0) {
									return <Typography>{t}</Typography>;
								} else {
									return (
										<>
											<Box
												sx={{
													backgroundColor: "secondary.main",
													width: "0.5rem",
													height: "0.5rem",
												}}
											></Box>
											<Typography>{t}</Typography>
										</>
									);
								}
							})}
						</Stack>
					</Stack>
				</Stack>
				<Stack
					sx={{ marginTop: "5rem" }}
					spacing={2}
				>
					<Box>
						<Typography
							variant="h5"
							sx={{ fontWeight: "bold", color: "text.primary" }}
						>
							Trusted by
						</Typography>

						<Typography
							variant="subtitle1"
							sx={{ color: "common.black", fontWeight: "600" }}
						>
							100,000+ Business
						</Typography>
					</Box>
					<Stack
						spacing={4}
						direction="row"
						sx={{
							alignItems: "center",
							filter: "grayscale(100%)",
							opacity: 0.7,
						}}
					>
						{brandImageNames.map((n) => (
							<Box
								sx={{ maxWidth: "6rem" }}
								component={"img"}
								src={`/${n}`}
							/>
						))}
					</Stack>
				</Stack>
			</Box>
		</Stack>
	);
};

export default Header;
