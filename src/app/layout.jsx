"use client";
import "./globals.css";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden flex flex-col bg-white">
        <Navbar />

        <main className="flex-1 p-6 text-black">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
