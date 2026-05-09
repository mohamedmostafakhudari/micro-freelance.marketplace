import { Box, Button } from "@mui/material";
import {
	PaymentElement,
	useElements,
	useStripe,
} from "@stripe/react-stripe-js";
import { useState } from "react";

const PaymentForm = ({ requirements, gigId }) => {
	const stripe = useStripe();
	const elements = useElements();
	const [message, setMessage] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!stripe || !elements) {
			return;
		}
		setIsLoading(true);

		sessionStorage.setItem("gigId", gigId);
		sessionStorage.setItem("requirements", requirements);

		const { error } = await stripe.confirmPayment({
			elements,
			confirmParams: {
				return_url: `http://localhost:5173/buyer/orders/complete`,
			},
		});
		// everything below that doesn't run except in case of an error
		if (error.type === "card_error" || error.type === "validation_error") {
			setMessage(error.message);
		} else {
			setMessage("An unexpected error occurred.");
		}

		setIsLoading(false);
	};
	const paymentElementOptions = {
		layout: "accordion",
	};

	return (
		<Box
			component={"form"}
			onSubmit={handleSubmit}
		>
			<PaymentElement
				id="payment-element"
				options={paymentElementOptions}
			/>
			<Button
				variant="contained"
				disabled={isLoading || !stripe || !elements}
				id="submit"
				type="submit"
				loading={isLoading}
			>
				Pay now
			</Button>
			{/* Show any error or success messages */}
			{message && <div id="payment-message">{message}</div>}
		</Box>
	);
};

export default PaymentForm;
