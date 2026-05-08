import { Box } from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import GigForm from "../components/gigs/GigForm";
import { fetchGigBySlugThunk } from "../features/gigs/gigSlice";
import Loading from "../Loading";

const EditGig = () => {
	const { slug } = useParams();
	const currentGig = useSelector((state) => state.gig.currentGig);
	const isLoading = useSelector((state) => state.gig.loading);
	const error = useSelector((state) => state.gig.error);
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(fetchGigBySlugThunk(slug));
	}, [dispatch]);

	if (isLoading) return <Loading />;

	return (
		<Box sx={{ minHeight: "100vh" }}>
			{error && error.message}
			<GigForm />
		</Box>
	);
};

export default EditGig;
