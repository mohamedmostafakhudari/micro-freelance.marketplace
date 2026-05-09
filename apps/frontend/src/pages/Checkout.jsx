import {
	Box,
	Button,
	Divider,
	Grid,
	TextField,
	Typography,
} from "@mui/material";
import { Elements } from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import PaymentForm from "../components/checkout/PaymentForm";
import Loading from "../Loading";
import { fetchGigBySlug } from "../services/gigs";
import { createPaymentIntent } from "../services/orders";
import { stripePromise } from "../services/stripe";

const initialCardDetails = {
	number: "",
	expiryDate: "",
	cvv: "",
	cardHolder: "",
};
const Checkout = () => {
	const [clientSecret, setClientSecret] = useState(null);
	const { slug } = useParams();
	const [gig, setGig] = useState(null);
	const [cardDetails, setCardDetails] = useState(initialCardDetails);
	const [requirements, setRequirements] = useState("");
	useEffect(() => {
		async function fetchGigData() {
			try {
				const response = await fetchGigBySlug(slug);
				const gigData = response.data;
				setGig(gigData);

				const createPaymentIntentResponse = await createPaymentIntent(
					gigData._id,
				);
				if (createPaymentIntentResponse) {
					const { clientSecret } = createPaymentIntentResponse.data;
					setClientSecret(clientSecret);
				}
				console.log(createPaymentIntentResponse);
			} catch (error) {
				console.log("Failed to fetch gig data", error);
			}
		}
		fetchGigData();
	}, [slug]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setCardDetails({
			...cardDetails,
			[name]: value,
		});
	};
	if (!gig) return <Loading />;

	return (
		<Box sx={{ minHeight: "100vh" }}>
			<Grid
				container
				spacing={{ xs: 2, md: 3 }}
				// columns={{ xs: 4, sm: 8, md: 12 }}
			>
				<Grid size={{ xs: 12, md: 6 }}>
					<Typography
						variant="h4"
						component={"h2"}
					>
						Order summary
					</Typography>
					<Typography
						variant="h5"
						component={"h3"}
					>
						{gig.title}
					</Typography>
					<Typography>
						{" "}
						<Typography
							component={"span"}
							sx={{ fontWeight: "bold" }}
						>
							Seller:{" "}
						</Typography>
						{gig.seller.name}
					</Typography>
					<Typography>
						{" "}
						<Typography
							component={"span"}
							sx={{ fontWeight: "bold" }}
						>
							Delivery time:{" "}
						</Typography>
						{gig.deliveryTime}
					</Typography>

					<Typography>
						{" "}
						<Typography
							component={"span"}
							sx={{ fontWeight: "bold" }}
						>
							Revisions:
						</Typography>
						{gig.revisions}
					</Typography>

					<Typography>
						{" "}
						<Typography
							component={"span"}
							sx={{ fontWeight: "bold" }}
						>
							Price:
						</Typography>
						${gig.price}
					</Typography>
				</Grid>
				<Grid size={{ xs: 12, md: 6 }}>
					<Box>
						<TextField
							fullWidth
							id="requirements"
							name="requirements"
							label="Requirements"
							multiline
							rows={4}
							value={requirements}
							onChange={(e) => setRequirements(e.target.value)}
						/>
						<Divider />
						<Box>
							<Typography
								variant="h4"
								component={"h2"}
							>
								Payment Details
							</Typography>
							{clientSecret && (
								<Elements
									stripe={stripePromise}
									options={{ clientSecret }}
								>
									<PaymentForm
										requirements={requirements}
										gigId={gig._id}
									/>
								</Elements>
							)}
						</Box>
						<Button
							variant="contained"
							type="submit"
						>
							Confirm Purchase
						</Button>
					</Box>
				</Grid>
			</Grid>
		</Box>
	);
};

export default Checkout;

/**
 * <Stack>
								<TextField
									fullWidth
									required
									id="cardNumber"
									name="cardNumber"
									value={cardDetails.number}
									onChange={handleChange}
									label="Card Number"
									placeholder="4242 4242 4242 4242"
									type="tel"
								/>
								<Stack direction="row">
									<TextField
										fullWidth
										required
										id="expiryDate"
										name="expiryDate"
										value={cardDetails.expiryDate}
										onChange={handleChange}
										label="Expiry Date"
										placeholder="MM/YY"
										type="tel"
									/>
									<TextField
										fullWidth
										required
										id="CVV"
										name="CVV"
										value={cardDetails.cvv}
										onChange={handleChange}
										label="CVV"
										placeholder="123"
										type="tel"
									/>
								</Stack>
								<TextField
									fullWidth
									required
									id="cardHolder"
									name="cardHolder"
									value={cardDetails.cardHolder}
									onChange={handleChange}
									label="Cardholder name"
									placeholder="Ahmed Mohamed"
								/>
							</Stack>
 */
