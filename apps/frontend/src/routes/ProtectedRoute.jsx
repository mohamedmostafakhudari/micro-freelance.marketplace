import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";
import Loading from "../Loading";

const ProtectedRoute = () => {
	const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
	const isLoading = useSelector((state) => state.auth.loading);

	if (isLoading) {
		// the auth still being checked
		<Loading />;
	} else if (!isAuthenticated) {
		return (
			<Navigate
				to="/auth/login"
				replace
			/>
		);
	}

	return <Outlet />;
};

export default ProtectedRoute;
