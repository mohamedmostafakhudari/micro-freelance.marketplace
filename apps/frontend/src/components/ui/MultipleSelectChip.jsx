import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import Select from "@mui/material/Select";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
	slotProps: {
		paper: {
			style: {
				maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
				width: 250,
			},
		},
	},
};

// const names = [
//   'Oliver Hansen',
//   'Van Henry',
//   'April Tucker',
//   'Ralph Hubbard',
//   'Omar Alexander',
//   'Carlos Abbott',
//   'Miriam Wagner',
//   'Bradley Wilkerson',
//   'Virginia Andrews',
//   'Kelly Snyder',
// ];

// function getStyles(name, personName, theme) {
//   return {
//     fontWeight: personName.includes(name)
//       ? theme.typography.fontWeightMedium
//       : theme.typography.fontWeightRegular,
//   };
// }

export default function MultipleSelectChip({
	label,
	labelId,
	name,
	features,
	onFeaturesChange,
}) {
	// const theme = useTheme();
	// const [personName, setPersonName] = React.useState([]);

	// const handleChange = (event) => {
	//   const {
	//     target: { value },
	//   } = event;
	//   setPersonName(
	//     // On autofill we get a stringified value.
	//     typeof value === 'string' ? value.split(',') : value,
	//   );
	// };

	return (
		<div>
			<FormControl sx={{ m: 1, width: 300 }}>
				<InputLabel id={labelId}>{label}</InputLabel>
				<Select
					labelId={labelId}
					id={name}
					name={name}
					multiple
					value={features}
					onChange={onFeaturesChange}
					input={
						<OutlinedInput
							id="select-multiple-chip"
							label="Chip"
						/>
					}
					renderValue={(selected) => (
						<Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
							{selected.map((value) => (
								<Chip
									key={value}
									label={value}
								/>
							))}
						</Box>
					)}
					MenuProps={MenuProps}
				>
					{features.map((f) => (
						<MenuItem
							key={f}
							value={f}
						>
							{f}
						</MenuItem>
					))}
				</Select>
			</FormControl>
		</div>
	);
}
