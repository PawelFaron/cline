import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		environment: "node",
		include: ["src/**/*.test.ts"],
		exclude: ["src/**/*.e2e.test.ts"],
		// Several suites spawn Git processes, HTTP servers, and SDK runtimes.
		// Unbounded file-level parallelism can starve them long enough to hit
		// Vitest's default five-second timeout on higher-core machines.
		maxWorkers: 4,
	},
});
