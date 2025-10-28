import "@/app/ui/global.css";
import { inter } from "@/app/ui/fonts";

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			{/* 
				We use `${inter.className}` to apply the custom Inter font (loaded via next/font) to the entire page.
				The Inter font provides a modern, legible typeface with variable font properties.
				The `inter` object is created in `app/ui/fonts.ts` when importing the Inter font from Google Fonts using next/font.
				Adding `inter.className` to the body ensures all text in the app uses this font family without needing to specify it for every element.
				We combine it with `antialiased` to make text rendering smoother for better visual quality.
			*/}
			<body className={`${inter.className} antialiased`}>{children}</body>
		</html>
	);
}
