import { Box, Container } from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet } from "react-router";
import { getMeThunk } from "../../features/auth/authSlice";
import Loading from "../../Loading";

const Root = () => {
	const dispatch = useDispatch();
	const currentUser = useSelector((state) => state.auth.currentUser);
	const isLoading = useSelector((state) => state.auth.loading);

	useEffect(() => {
		console.log(currentUser);
		dispatch(getMeThunk());
	}, [dispatch]);

	if (isLoading) return <Loading />;

	return (
		<Box sx={{ backgroundColor: "background.default" }}>
			<Container>
				<Outlet />
			</Container>
		</Box>
	);
};

export default Root;
