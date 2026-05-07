import { Container } from "@mui/material";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router";
import { getMeThunk } from "../../features/auth/authSlice";

const Root = () => {
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(getMeThunk());
	}, []);
	return (
		<Container>
			<Outlet />
		</Container>
	);
};

export default Root;
