import "./globals.css";

export const metadata = {
  title: "FolioForge",
  description: "Portfolio Builder",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
