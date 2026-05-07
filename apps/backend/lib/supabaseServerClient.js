import {
	createServerClient,
	parseCookieHeader,
	serializeCookieHeader,
} from "@supabase/ssr";

function createClient(req, res) {
	return createServerClient(
		process.env.SUPABASE_URL,
		process.env.SUPABASE_PUBLISHABLE_KEY,
		{
			cookies: {
				getAll() {
					return parseCookieHeader(req.headers.cookie ?? "");
				},
				setAll(cookiesToSet, headers) {
					cookiesToSet.forEach(({ name, value, options }) =>
						res.appendHeader(
							"Set-Cookie",
							serializeCookieHeader(name, value, options),
						),
					);
					Object.entries(headers).forEach(([key, value]) =>
						res.setHeader(key, value),
					);
				},
			},
		},
	);
}

export { createClient };
