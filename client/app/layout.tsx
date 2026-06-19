import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "Personal Portfolio Management",
  description: "Private editable portfolio with public pages"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}