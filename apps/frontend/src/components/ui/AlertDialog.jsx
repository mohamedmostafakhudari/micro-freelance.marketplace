import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import * as React from "react";

export default function AlertDialog({ open, setOpen, onConfirm }) {
	const handleClickOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
	};

	return (
		<React.Fragment>
			<Dialog
				open={open}
				onClose={handleClose}
				aria-labelledby="alert-dialog-title"
				aria-describedby="alert-dialog-description"
				role="alertdialog"
			>
				<DialogTitle id="alert-dialog-title">
					{"Are you sure you want to delete this Gig?"}
				</DialogTitle>
				<DialogContent>
					<DialogContentText id="alert-dialog-description">
						This action can't be undone.
					</DialogContentText>
				</DialogContent>
				<DialogActions>
					<Button
						onClick={handleClose}
						autoFocus
					>
						Cancel
					</Button>
					<Button onClick={onConfirm}>Confirm</Button>
				</DialogActions>
			</Dialog>
		</React.Fragment>
	);
}
