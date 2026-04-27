import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [react()],

	server: {
		//allows Vite to access files outside its own folder (to find shared folder)
		fs: {
			allow: [".."],
		},
	},
});
