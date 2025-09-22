import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Trendzyy",
  description: "Stay stylish with Trendzyy",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <header className="shadow-md bg-pink-500 text-white">
          <nav className="container mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">Trendzyy</h1>
            <ul className="flex space-x-6">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="text-center bg-gray-100 p-4 mt-10">
          <p>© 2025 Trendzyy - All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
