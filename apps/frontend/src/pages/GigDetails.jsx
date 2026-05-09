import { Home as HomeIcon } from "@mui/icons-material";
import {
	Avatar,
	Box,
	Breadcrumbs,
	Button,
	Chip,
	Grid,
	Link,
	Rating,
	Stack,
	Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink, useNavigate, useParams } from "react-router";
import AlertDialog from "../components/ui/AlertDialog";
import {
	deleteGigThunk,
	fetchGigBySlugThunk,
} from "../features/gigs/gigSlice";
import Loading from "../Loading";

const GigDetails = () => {
	const { slug } = useParams();
	const currentUser = useSelector((state) => state.auth.currentUser);
	const currentItem = useSelector((state) => state.gig.currentItem);
	const isLoading = useSelector((state) => state.gig.loading);
	const error = useSelector((state) => state.gig.error);
	const dispatch = useDispatch();
	const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
	const navigate = useNavigate();

	console.log(slug);
	useEffect(() => {
		dispatch(fetchGigBySlugThunk(slug));
	}, [dispatch, slug]);

	const handleDeleteGig = async () => {
		try {
			setOpenDeleteDialog(false);
			await dispatch(deleteGigThunk(currentItem._id)).unwrap();
			navigate("/seller/gigs-dashboard");
		} catch (error) {
			console.error("Failed to delete gig", error);
		}
	};

	if (isLoading || !currentItem) return <Loading />;
	console.log(currentItem);
	const {
		coverImage,
		title,
		rating,
		reviewCount,
		description,
		features,
		category,
		subCategory,
		images,
		seller,
		price,
		deliveryTime,
		revisions,
		shortDesc,
	} = currentItem;
	console.dir(currentUser);

	return (
		<Box sx={{ minHeight: "100vh" }}>
			<Stack
				spacing={4}
				sx={{ paddingTop: "7rem" }}
			>
				<Breadcrumbs aria-label="breadcrumb">
					<Link
						component={RouterLink}
						underline="hover"
						color="inherit"
						to="/"
					>
						<HomeIcon />
					</Link>
					<Link
						component={RouterLink}
						underline="hover"
						color="inherit"
						to="/"
					>
						{category}
					</Link>
					<Link
						component={RouterLink}
						underline="hover"
						color="inherit"
						to="/"
					>
						{subCategory}
					</Link>
				</Breadcrumbs>
				<Grid
					container
					spacing={5}
				>
					<Grid size={{ xs: 12, md: 8 }}>
						<Box
							sx={{
								outline: "1px solid",
								backgroundImage: `url('/default-gig-cover-image.gif')`,
								backgroundRepeat: "no-repeat",
								backgroundPosition: "center",
								minHeight: "300px",
								width: "100%",
							}}
						/>
						<Stack
							spacing={3}
							sx={{ marginTop: "1.5rem" }}
						>
							<Stack>
								<Typography variant={"h5"}>{title}</Typography>
								<Stack
									direction="row"
									spacing={1}
									sx={{ alignItems: "center" }}
								>
									<Rating
										name="rating"
										value={rating}
										precision={0.5}
										readOnly
									/>
									<Typography sx={{ fontWeight: "bold" }}>{rating}</Typography>
									<Typography sx={{ color: "text.secondary" }}>
										({reviewCount} reviews)
									</Typography>
								</Stack>
							</Stack>
							<Typography>{description}</Typography>
							<Stack
								direction="row"
								spacing={1}
								useFlexGap
								sx={{ flexWrap: "wrap" }}
							>
								{features.map((tag) => (
									<Chip
										key={tag}
										label={tag}
										variant="outlined"
									/>
								))}
							</Stack>
							<Stack
								direction="row"
								spacing={1}
								sx={{ alignItems: "center" }}
							>
								<Avatar
									alt={seller.name}
									src={"/default-user-avatar.jpg"}
									sx={{ width: 64, height: 64 }}
								/>
								<Typography>{seller.name}</Typography>
							</Stack>
						</Stack>
					</Grid>
					<Grid size={{ xs: 12, md: 4 }}>
						<Box
							sx={{
								position: "sticky",
								top: "1rem",
								padding: 4,
								boxShadow: 1,
							}}
						>
							<Stack spacing={1}>
								<Stack
									direction="row"
									spacing={1}
								>
									<Typography
										variant="body1"
										sx={{ fontWeight: "bold" }}
									>
										Price:
									</Typography>
									<Typography>${price}</Typography>
								</Stack>
								<Stack
									direction="row"
									spacing={1}
								>
									<Typography
										variant="body1"
										sx={{ fontWeight: "bold" }}
									>
										Delivered In:
									</Typography>
									<Typography>
										{deliveryTime} day{deliveryTime > 1 ? "s" : ""}
									</Typography>
								</Stack>
								<Stack
									direction="row"
									spacing={1}
								>
									<Typography
										variant="body1"
										sx={{ fontWeight: "bold" }}
									>
										Revisions:
									</Typography>
									<Typography>{revisions}</Typography>
								</Stack>
							</Stack>
							<Box sx={{ mt: 4 }}>
								{!currentUser ? (
									<Button
										variant="contained"
										component={RouterLink}
										to="/auth/login"
									>
										Login to Purchase
									</Button>
								) : currentUser.role === "buyer" ? (
									<Button
										variant="contained"
										component={RouterLink}
										to={`/buyer/checkout/${slug}`}
									>
										Purchase
									</Button>
								) : currentUser.role === "seller" &&
								  currentUser._id === seller._id ? (
									<Stack
										direction="row"
										spacing={2}
									>
										<Button
											variant="contained"
											component={RouterLink}
											to={`/seller/edit-gig/${slug}`}
										>
											Edit
										</Button>
										<Button
											variant="outlined"
											onClick={() => setOpenDeleteDialog(true)}
										>
											Delete
										</Button>
									</Stack>
								) : (
									""
								)}
							</Box>
						</Box>
					</Grid>
				</Grid>
			</Stack>
			<AlertDialog
				open={openDeleteDialog}
				setOpen={setOpenDeleteDialog}
				onConfirm={handleDeleteGig}
			/>
		</Box>
	);
};

export default GigDetails;
