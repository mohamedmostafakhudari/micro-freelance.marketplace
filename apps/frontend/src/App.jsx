import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "./components/layout/AuthLayout";
import Root from "./components/layout/Root";
import NotFound from "./NotFound";
import Checkout from "./pages/Checkout";
import CreateGig from "./pages/CreateGig";
import EditGig from "./pages/EditGig";
import GigDetails from "./pages/GigDetails";
import GigsDashboard from "./pages/GigsDashboard";
import Home from "./pages/Home";
import IncomingOrders from "./pages/IncomingOrders";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import SignUp from "./pages/SignUp";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Root />,
		children: [
			{
				index: true,
				element: <Home />,
			},
			{
				path: "gigs/:id",
				element: <GigDetails />,
			},
			{
				path: "auth",
				element: <AuthLayout />,
				children: [
					{
						path: "login",
						element: <Login />,
					},
					{
						path: "signup",
						element: <SignUp />,
					},
				],
			},
			{
				element: <ProtectedRoute />,
				children: [
					{
						path: "profile",
						element: <Profile />,
					},
					{
						element: <RoleRoute role="buyer" />,
						children: [
							{
								path: "buyer",
								children: [
									{
										path: "checkout",
										element: <Checkout />,
									},
									{
										path: "orders",
										element: <Orders />,
									},
								],
							},
						],
					},
					{
						element: <RoleRoute role="seller" />,
						children: [
							{
								path: "seller",
								children: [
									{
										path: "gigs-dashboard",
										element: <GigsDashboard />,
									},
									{
										path: "create-gig",
										element: <CreateGig />,
									},
									{
										path: "edit-gig",
										element: <EditGig />,
									},
									{
										path: "incoming-orders",
										element: <IncomingOrders />,
									},
								],
							},
						],
					},
				],
			},
		],
	},
	{
		path: "*",
		element: <NotFound />,
	},
]);

const App = () => {
	return <RouterProvider router={router} />;
};

export default App;
