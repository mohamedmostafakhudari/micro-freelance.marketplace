import { createClient as createBrowserClient } from "@supabase/supabase-js";

function createClient() {
	return createBrowserClient(
		process.env.SUPABASE_URL,
		process.env.SUPABASE_PUBLISHABLE_KEY,
	);
}

export { createClient };
