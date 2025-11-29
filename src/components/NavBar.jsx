"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const path = usePathname();
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsMenuOpen(false);
    location.reload();
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-darkgreen p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="text-3xl font-bold text-white z-20"
          style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}
        >
          OryX
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 flex-1 ml-8">
          {mounted && user?.isAdmin && (
            <Link
              href="/admin/properties"
              className="text-white font-bold hover:text-green-300 transition"
            >
              Dashboard
            </Link>
          )}

          {mounted && user && !user.isAdmin && (
            <Link
              href="/bookings"
              className="text-white font-bold hover:text-green-300 transition"
            >
              My Bookings
            </Link>
          )}

          <Link
            href="/about"
            className="text-white font-bold hover:text-green-300 transition"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-white font-bold hover:text-green-300 transition"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          {mounted && user && (
            <span className="text-white font-medium">
              Welcome, {user.name || user.email}
            </span>
          )}

          {mounted && user ? (
            <button
              className="bg-red-600 text-white px-4 py-2 rounded font-semibold hover:bg-red-700 transition"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="bg-white text-black px-4 py-2 rounded font-semibold hover:bg-gray-100 transition"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="bg-white text-black px-4 py-2 rounded font-semibold hover:bg-gray-100 transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Hamburger Button */}
        <button
          className="md:hidden text-white z-20 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-10 bg-darkgreen">
          <div className="flex flex-col items-center justify-center h-full gap-6 p-6">
            {mounted && user && (
              <div className="text-white font-medium text-lg mb-4">
                Welcome, {user.name || user.email}
              </div>
            )}

            {mounted && user?.isAdmin && (
              <Link
                href="/admin/properties"
                className="text-white text-xl font-bold hover:text-green-300 transition"
                onClick={closeMenu}
              >
                Dashboard
              </Link>
            )}

            {mounted && user && !user.isAdmin && (
              <Link
                href="/bookings"
                className="text-white text-xl font-bold hover:text-green-300 transition"
                onClick={closeMenu}
              >
                My Bookings
              </Link>
            )}

            <Link
              href="/about"
              className="text-white text-xl font-bold hover:text-green-300 transition"
              onClick={closeMenu}
            >
              About
            </Link>

            <Link
              href="/contact"
              className="text-white text-xl font-bold hover:text-green-300 transition"
              onClick={closeMenu}
            >
              Contact
            </Link>

            <div className="flex flex-col gap-4 mt-6 w-full max-w-xs">
              {mounted && user ? (
                <button
                  className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition w-full"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-center"
                    onClick={closeMenu}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-center"
                    onClick={closeMenu}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
