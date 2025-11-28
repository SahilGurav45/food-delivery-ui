import "./globals.css";

export const metadata = {
  title: "Food Delivery",
  description: "Delicious meals delivered fast",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
