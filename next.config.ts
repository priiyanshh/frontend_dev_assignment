import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{ protocol: "https", hostname: "images.unsplash.com" },
			{ protocol: "https", hostname: "randomuser.me", pathname: "/api/portraits/**" },
		],
		// Optional: keep domains too if you want
		domains: ["images.unsplash.com", "randomuser.me"],
	},
};

export default nextConfig;