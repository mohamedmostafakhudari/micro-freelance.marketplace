import {
	Box,
	Button,
	Chip,
	FormControl,
	FormLabel,
	Grid,
	ListItem,
	MenuItem,
	OutlinedInput,
	Select,
	Stack,
	styled,
	Typography,
} from "@mui/material";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { createGigThunk, updateGigThunk } from "../../features/gigs/gigSlice";
import { categories } from "../../utils/constants.js";

const FormGrid = styled(Grid)(() => ({
	display: "flex",
	flexDirection: "column",
}));

const initialValues = {
	title: "",
	shortDesc: "",
	description: "",
	category: categories[0],
	subCategory: "",
	price: 5,
	deliveryTime: 3,
	revisions: 3,
	coverImage: "",
};

const GigForm = () => {
	const currentGig = useSelector((state) => state.gig.currentItem);
	const editMode = !!currentGig;
	const isLoading = useSelector((state) => state.gig.loading);
	const error = useSelector((state) => state.gig.error);
	const dispatch = useDispatch();
	const [features, setFeatures] = useState(
		editMode ? currentGig.features.map((f, i) => ({ key: i, label: f })) : [],
	);
	const featuresRef = useRef(null);

	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: editMode ? currentGig : initialValues,
	});

	const navigate = useNavigate();

	const onSubmit = async (data) => {
		const formData = {
			...data,
			features: features.map((f) => f.label),
		};

		try {
			// unwrap() = turns the dispatch result into a standard promise that resolves
			// if the action if fulfilled and throws if it is rejected
			if (editMode) {
				await dispatch(
					updateGigThunk({ id: currentGig._id, data: formData }),
				).unwrap();
			} else {
				await dispatch(createGigThunk(formData)).unwrap();
			}
			navigate("/seller/gigs-dashboard");
		} catch (error) {
			if (editMode) {
				console.error("Edit Gig failed:", error);
			} else {
				console.error("Create Gig failed:", error);
			}
		}
	};

	const handleAddFeature = () => {
		if (featuresRef && featuresRef.current && featuresRef.current.value) {
			const feature = {
				key: features.length,
				label: featuresRef.current.value,
			};
			setFeatures((prev) => [...prev, feature]);
			featuresRef.current.value = "";
		}
	};
	const handleDeleteFeature = (featToDelete) => {
		setFeatures((feats) => feats.filter((f) => f.key !== featToDelete.key));
	};

	return (
		<Box
			component="form"
			onSubmit={handleSubmit(onSubmit)}
		>
			<Typography variant={"h5"}>
				{editMode ? "Edit Gig Details" : "Create A New Gig"}
			</Typography>
			<Grid
				sx={{ mt: 3 }}
				container
				spacing={3}
			>
				<FormControl
					component={"fieldset"}
					sx={{ width: "100%" }}
				>
					<Typography
						variant="legend"
						component={"legend"}
					>
						Basic Info
					</Typography>
					<Stack
						spacing={2}
						sx={{ mt: 2 }}
					>
						<FormGrid size={{ xs: 12 }}>
							<FormControl>
								<FormLabel
									htmlFor="title"
									required
								>
									Title
								</FormLabel>
								<Controller
									name="title"
									control={control}
									rules={{ required: true }}
									render={({ field }) => (
										<OutlinedInput
											{...field}
											id={"title"}
										/>
									)}
								/>
							</FormControl>
						</FormGrid>
						<FormGrid size={{ xs: 12 }}>
							<FormControl>
								<FormLabel
									htmlFor="shortDesc"
									required
								>
									Short Description
								</FormLabel>
								<Controller
									name="shortDesc"
									control={control}
									rules={{ required: true }}
									render={({ field }) => (
										<OutlinedInput
											{...field}
											id={"shortDesc"}
										/>
									)}
								/>
							</FormControl>
						</FormGrid>
						<FormGrid size={{ xs: 12 }}>
							<FormControl>
								<FormLabel
									htmlFor="description"
									required
								>
									Description
								</FormLabel>
								<Controller
									name="description"
									control={control}
									rules={{ required: true }}
									render={({ field }) => (
										<OutlinedInput
											{...field}
											id={"description"}
											multiline
											minRows={3}
											maxRows={6}
										/>
									)}
								/>
							</FormControl>
						</FormGrid>
					</Stack>
				</FormControl>
				<FormControl
					component={"fieldset"}
					sx={{ width: "100%" }}
				>
					<Typography
						variant="legend"
						component={"legend"}
					>
						Category
					</Typography>
					<Stack
						spacing={2}
						sx={{ mt: 2, alignItems: "center" }}
						direction={"row"}
					>
						<FormGrid size={{ xs: 6 }}>
							<FormControl>
								<FormLabel id="category-label">Category</FormLabel>
								<Controller
									name="category"
									control={control}
									rules={{ required: true }}
									render={({ field }) => (
										<Select
											{...field}
											labelId="category-label"
											id="category"
										>
											{categories.map((c) => (
												<MenuItem value={c}>{c}</MenuItem>
											))}
										</Select>
									)}
								/>
							</FormControl>
						</FormGrid>
						<FormGrid size={{ xs: 6 }}>
							<FormControl>
								<FormLabel htmlFor="subCategory">subCategory</FormLabel>
								<Controller
									name="subCategory"
									control={control}
									render={({ field }) => (
										<OutlinedInput
											{...field}
											id={"subCategory"}
										/>
									)}
								/>
							</FormControl>
						</FormGrid>
					</Stack>
				</FormControl>
				<FormControl
					component={"fieldset"}
					sx={{ width: "100%" }}
				>
					<Typography
						variant="legend"
						component={"legend"}
					>
						Pricing & Delivery
					</Typography>
					<Stack
						spacing={2}
						sx={{
							mt: 2,
							alignItems: "center",
							flexWrap: "wrap",
							rowGap: "1rem",
						}}
						direction={"row"}
					>
						<FormGrid sx={{ maxWidth: "120px" }}>
							<FormControl>
								<FormLabel
									htmlFor="price"
									required
								>
									Price
								</FormLabel>
								<Controller
									name="price"
									control={control}
									rules={{ required: true }}
									render={({ field }) => (
										<OutlinedInput
											{...field}
											type="number"
											id={"price"}
										/>
									)}
								/>
							</FormControl>
						</FormGrid>
						<FormGrid sx={{ maxWidth: "120px" }}>
							<FormControl>
								<FormLabel
									htmlFor="deliveryTime"
									required
								>
									Delivery Time
								</FormLabel>
								<Controller
									name="deliveryTime"
									control={control}
									rules={{ required: true }}
									render={({ field }) => (
										<OutlinedInput
											{...field}
											type="number"
											id={"deliveryTime"}
										/>
									)}
								/>
							</FormControl>
						</FormGrid>
						<FormGrid sx={{ maxWidth: "120px" }}>
							<FormControl>
								<FormLabel
									htmlFor="revisions"
									required
								>
									Revisions
								</FormLabel>
								<Controller
									name="revisions"
									control={control}
									rules={{ required: true }}
									render={({ field }) => (
										<OutlinedInput
											{...field}
											id={"revisions"}
										/>
									)}
								/>
							</FormControl>
						</FormGrid>
					</Stack>
				</FormControl>
				<FormControl
					component={"fieldset"}
					sx={{ width: "100%" }}
				>
					<Typography
						variant="legend"
						component={"legend"}
					>
						Features
					</Typography>
					<Stack
						spacing={2}
						sx={{
							mt: 2,
							alignItems: "center",
						}}
					>
						<FormGrid size={{ xs: 12 }}>
							<Stack direction="row">
								<FormControl sx={{ flex: 1 }}>
									<OutlinedInput
										inputRef={featuresRef}
										name={"features"}
										id={"features"}
									/>
								</FormControl>
								<Button
									variant="contained"
									sx={{
										paddingInline: "1.5rem",
										backgroundColor: "secondary.main",
										borderTopLeftRadius: 0,
										borderBottomLeftRadius: 0,
									}}
									onClick={handleAddFeature}
								>
									Add
								</Button>
							</Stack>
							<Stack
								direction={"row"}
								sx={{ alignItems: "center", flexWrap: "wrap" }}
							>
								{features.map((f) => {
									return (
										<ListItem key={f.key}>
											<Chip
												label={f.label}
												onDelete={() => handleDeleteFeature(f)}
											/>
										</ListItem>
									);
								})}
							</Stack>
						</FormGrid>
					</Stack>
				</FormControl>
				<FormControl
					component={"fieldset"}
					sx={{ width: "100%" }}
				>
					<Typography
						variant="legend"
						component={"legend"}
					>
						Media
					</Typography>
					<Stack
						spacing={2}
						sx={{ mt: 2 }}
					>
						<FormGrid size={{ xs: 12 }}>
							<FormControl>
								<FormLabel htmlFor="coverImage">Cover Image</FormLabel>
								<Controller
									name="coverImage"
									control={control}
									render={({ field }) => (
										<OutlinedInput
											{...field}
											id={"coverImage"}
										/>
									)}
								/>
							</FormControl>
						</FormGrid>
					</Stack>
				</FormControl>
			</Grid>
			<Stack
				direction={"row"}
				sx={{ mt: 6, justifyContent: "center" }}
			>
				<Button
					type="submit"
					variant="contained"
					size="large"
					loading={isLoading}
				>
					{editMode ? "Update" : "Create"}
				</Button>
			</Stack>
		</Box>
	);
};

export default GigForm;
