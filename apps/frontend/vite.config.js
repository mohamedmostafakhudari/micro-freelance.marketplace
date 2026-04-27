import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	// This plugin tells Vite how to handle React's JSX syntax
	plugins: [react()],

	server: {
		// This is the "magic" line for monorepos.
		// It allows Vite to access files outside its own folder (like your shared folder)
		fs: {
			allow: [".."],
		},
	},
});
