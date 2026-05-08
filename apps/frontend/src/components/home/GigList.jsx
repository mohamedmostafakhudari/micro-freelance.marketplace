import { Grid } from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGigsThunk } from "../../features/gigs/gigSlice";
import Loading from "../../Loading";
import GigCard from "./GigCard";

const GigList = () => {
	const items = useSelector((state) => state.gig.items);
	const isLoading = useSelector((state) => state.gig.loading);
	const error = useSelector((state) => state.gig.error);

	console.log(items);
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(fetchGigsThunk());
	}, []);

	if (isLoading) return <Loading />;

	if (error) {
		return <p>{error}</p>;
	}
	return (
		<Grid
			container
			spacing={{ xs: 2, md: 3 }}
			columns={{ xs: 4, sm: 8, md: 12 }}
		>
			{items.length
				? items.map((it, index) => (
						<Grid
							size={{ xs: 4, sm: 4, md: 4 }}
							key={it._id}
						>
							<GigCard
								title={it.title}
								slug={it.slug}
								shortDesc={it.shortDesc}
								coverImage={it.coverImage}
								seller={it.seller}
								rating={it.rating}
								price={it.price}
							/>
						</Grid>
					))
				: ""}
		</Grid>
	);
};

export default GigList;
