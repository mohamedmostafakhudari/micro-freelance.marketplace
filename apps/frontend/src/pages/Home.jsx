import { Box } from "@mui/material";
import GigList from "../components/home/GigList";
import Header from "../components/home/Header";
const Home = () => {
	return (
		<Box sx={{ minHeight: "100vh" }}>
			<Header />
			<Box sx={{ mt: 8 }}>
				<GigList />
			</Box>
		</Box>
	);
};

export default Home;
