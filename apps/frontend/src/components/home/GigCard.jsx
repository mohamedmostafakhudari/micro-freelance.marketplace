import {
	Avatar,
	Box,
	CardActionArea,
	Paper,
	Stack,
	styled,
	Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
const Item = styled(Paper)(({ theme }) => ({
	backgroundColor: "#fff",
	...theme.typography.body2,
	padding: theme.spacing(3),
	textAlign: "left",
	color: (theme.vars ?? theme).palette.text.secondary,
	...theme.applyStyles("dark", {
		backgroundColor: "#1A2027",
	}),
}));

const GigCard = ({
	title,
	shortDesc,
	slug,
	coverImage,
	seller,
	price,
	rating,
}) => {
	return (
		<CardActionArea
			component={RouterLink}
			to={`/gigs/${slug}`}
		>
			<Item>
				<Typography
					variant="h6"
					sx={{ textAlign: "center" }}
				>
					{title}
				</Typography>
				<Box
					sx={{
						backgroundImage: `url('/default-gig-cover-image.gif')`,
						backgroundRepeat: "no-repeat",
						backgroundPosition: "center",
						minHeight: "150px",
						width: "100%",
					}}
				/>
				<Typography>{shortDesc}</Typography>
				<Stack
					direction={"row"}
					sx={{ alignItems: "center", justifyContent: "space-between", mt: 4 }}
				>
					<Stack
						direction="row"
						sx={{ alignItems: "center" }}
					>
						<Avatar
							alt="Remy Sharp"
							src="/default-user-avatar.jpg"
						/>
						<Typography sx={{ fontWeight: "bold" }}>{seller.name}</Typography>
					</Stack>
					<Box sx={{ textAlign: "start" }}>
						<Typography variant="h5">{price}$</Typography>
						<Typography>
							rating:{" "}
							<Typography
								component="span"
								sx={{ fontWeight: "bold" }}
							>
								{rating}
							</Typography>
						</Typography>
					</Box>
				</Stack>
			</Item>
		</CardActionArea>
	);
};

export default GigCard;
