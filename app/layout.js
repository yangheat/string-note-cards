import { Space_Grotesk, Spline_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "./providers.jsx";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const splineSans = Spline_Sans({
  variable: "--font-spline-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Guitar Practice Hub",
  description: "A toolkit for guitar practice modules",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${splineSans.variable}`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
