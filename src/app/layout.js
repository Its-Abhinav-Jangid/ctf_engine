import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body
        // required styles
        className="min-h-screen"
      >
        {children}
      </body>
    </html>
  );
}
