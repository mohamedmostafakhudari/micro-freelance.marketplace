import { green, grey, orange } from "@mui/material/colors";
import { createTheme, ThemeProvider } from "@mui/material/styles";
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
import OrderComplete from "./pages/OrderComplete";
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
				path: "gigs/:slug",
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
										path: "checkout/:slug",
										element: <Checkout />,
									},
									{
										path: "orders",
										element: <Orders />,
									},
									{
										path: "orders/complete",
										element: <OrderComplete />,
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
										path: "edit-gig/:slug",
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

const theme = createTheme({
	palette: {
		primary: {
			light: orange[300],
			main: orange[500],
			dark: orange[700],
			darker: orange[900],
			contrastText: "#fff",
		},
		secondary: {
			light: green[300],
			main: green[500],
			dark: green[700],
			darker: green[900],
		},
		background: {
			default: grey[50],
			paper: grey[100],
		},
	},
});

const App = () => {
	return (
		<ThemeProvider theme={theme}>
			<RouterProvider router={router} />
		</ThemeProvider>
	);
};

export default App;
