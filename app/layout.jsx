import "../styles/globals.css";

export const metadata = {
  title:       "Rooted — focus grows",
  description: "A quiet place where focus grows into something alive.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  width:        "device-width",
  initialScale: 1,
  themeColor:   "#f6f3ec",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
