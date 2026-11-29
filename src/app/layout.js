import "./globals.css";

export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        // required styles
        className="min-h-screen"
      >
        {children}
      </body>
    </html>
  );
}
