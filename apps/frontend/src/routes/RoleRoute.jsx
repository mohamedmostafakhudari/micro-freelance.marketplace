import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";
import Loading from "../Loading";

const RoleRoute = ({ role }) => {
	const currentUser = useSelector((state) => state.auth.currentUser);
	const isLoading = useSelector((state) => state.auth.loading);
	if (isLoading) {
		return <Loading />;
	} else if (!currentUser || currentUser.role !== role) {
		return (
			<Navigate
				to="/"
				replace
			/>
		);
	}
	return <Outlet />;
};

export default RoleRoute;
