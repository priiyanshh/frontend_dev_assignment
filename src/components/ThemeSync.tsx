"use client";
import { useEffect } from "react";
import { useThemeStore } from "@/store/useThemeStore";

export default function ThemeSync() {
	const theme = useThemeStore((s) => s.theme);

	useEffect(() => {
		try {
			localStorage.setItem("zustand-theme", theme);
		} catch {}
		document.body.classList.toggle("dark", theme === "dark");

		if (theme === "dark") {
			document.body.classList.remove("bg-white", "text-black");
			document.body.classList.add("bg-black", "text-white");
		} else {
			document.body.classList.remove("bg-black", "text-white");
			document.body.classList.add("bg-white", "text-black");
		}
	}, [theme]);

	return null;
}