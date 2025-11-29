"use client";
import { useEffect, useState } from "react";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [user, setUser] = useState(null);

  const fetchBookings = async (userId) => {
    try {
      const res = await fetch(
        `https://nest-api-urw9.onrender.com/bookings?userId=${userId}`
      );
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const userData =
      typeof window !== "undefined" &&
      JSON.parse(localStorage.getItem("user") || "null");
    if (!userData) return setLoading(false);
    setUser(userData);
    fetchBookings(userData.id);
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md">
          <div className="text-6xl mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Login Required
          </h2>
          <p className="text-gray-600 mb-6">
            Please login to view your bookings
          </p>
          <a
            href="/login"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-3"></div>
          <p className="text-gray-600 font-medium">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md">
          <div className="text-6xl mb-4"></div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">
            Error Loading Bookings
          </h2>
          <p className="text-gray-600 mb-6">
            Something went wrong. Please try again later.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            No Bookings Yet
          </h2>
          <p className="text-gray-600 mb-6">
            You haven't made any bookings. Start exploring properties!
          </p>
          <a
            href="/properties"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Browse Properties
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="text-4xl"></div>
            <h2 className="text-3xl font-bold text-green-700">My Bookings</h2>
          </div>
          <p className="text-gray-600 ml-14">
            View and manage all your property bookings
          </p>
          <div className="mt-4 ml-14">
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
              {bookings.length} {bookings.length === 1 ? "Booking" : "Bookings"}
            </span>
          </div>
        </div>

        {/* Bookings List */}
        <div className="grid gap-6">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="bg-white border-l-4 border-green-500 rounded-lg shadow-md hover:shadow-xl transition-all p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {b.property?.name || `Property ID: ${b.property_id}`}
                  </h3>

                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <span className="text-lg">📅</span>
                    <span className="font-medium">
                      Booking Date:{" "}
                      {new Date(b.booking_date).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  {b.property?.cost && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <span className="text-lg"></span>
                      <span className="font-medium">
                        Price: ₹{b.property.cost.toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>

                {b.status && (
                  <div>
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-bold ${
                        b.status === "confirmed"
                          ? "bg-green-100 text-green-700 border-2 border-green-300"
                          : "bg-yellow-100 text-yellow-700 border-2 border-yellow-300"
                      }`}
                    >
                      {b.status === "confirmed" ? " " : " "}
                      {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                    </span>
                  </div>
                )}
              </div>

              {/* Additional Info */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex flex-wrap gap-3 text-sm">
                  <div className="flex items-center gap-1 bg-green-50 px-3 py-1 rounded-full">
                    <span></span>
                    <span className="text-green-700 font-medium">
                      OryX Rental
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <a
            href="/properties"
            className="inline-block bg-white text-green-700 border-2 border-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition"
          >
            ← Browse More Properties
          </a>
        </div>
      </div>
    </div>
  );
}
