import { defineConfig } from "cf/config";

// Previews use the same configuration as production (the old wrangler.jsonc had an empty `previews: {}`).
export default defineConfig({
	worker: {
		name: "hurlbut-dot-me",
		compatibilityDate: "2026-11-01",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "@tanstack/react-start/server-entry",
		observability: {
			logs: {
				enabled: true,
				invocationLogs: true,
				persist: true,
			},
		},
	},
});
