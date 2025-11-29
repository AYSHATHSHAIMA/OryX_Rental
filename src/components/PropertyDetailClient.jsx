"use client";
import { useEffect, useState } from "react";
import BookingForm from "./BookingForm";

export default function PropertyDetailClient({ propertyId }) {
  const [property, setProperty] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  useEffect(() => {
    if (!propertyId) return;

    const loadProperty = async () => {
      try {
        const res = await fetch(
          `https://nest-api-urw9.onrender.com/properties/${propertyId}`
        );
        if (!res.ok) throw new Error("Failed to fetch property");
        const data = await res.json();
        console.log(" Property data:", data);
        setProperty(data);
      } catch (err) {
        console.error(" Error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProperty();
  }, [propertyId]);

  const handleBookingSuccess = () => {
    setProperty((prev) => ({ ...prev, is_booked: true }));
    alert("🎉 Property booked successfully!");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-3"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-lg shadow">
          <p className="text-red-600 text-xl font-semibold mb-4">
            Property not found
          </p>
          <a
            href="/properties"
            className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition"
          >
            ← Back to Properties
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-4xl mx-auto px-4">
        <a
          href="/properties"
          className="inline-flex items-center text-green-700 hover:text-green-800 font-medium mb-4 text-sm"
        >
          <svg
            className="w-4 h-4 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </a>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="w-full h-64 bg-gray-200 relative">
            <img
              src={
                property.image
                  ? property.image.startsWith("http")
                    ? property.image
                    : `https://nest-api-urw9.onrender.com${
                        property.image.startsWith("/")
                          ? property.image
                          : "/" + property.image
                      }`
                  : property.description &&
                    property.description.startsWith("http")
                  ? property.description
                  : "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop"
              }
              alt={property.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop";
              }}
            />
          </div>

          <div className="p-6">
            <div className="mb-4">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {property.name}
              </h1>

              <div className="flex flex-wrap gap-2">
                {property.approved ? (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                    ✓ Approved
                  </span>
                ) : (
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                    Pending..
                  </span>
                )}

                {property.is_booked && (
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                    Booked
                  </span>
                )}
              </div>
            </div>

            {property.description &&
              !property.description.startsWith("http") && (
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {property.description}
                </p>
              )}

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-green-50 rounded-lg p-3">
                <div className="text-xs text-green-600 font-semibold mb-1">
                  Price per Night
                </div>
                <div className="text-xl font-bold text-green-700">
                  ₹{property.cost?.toLocaleString() || "N/A"}
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-xs text-blue-600 font-semibold mb-1">
                  Capacity
                </div>
                <div className="text-xl font-bold text-blue-700">
                  {property.capacity || "N/A"}{" "}
                  {property.capacity === 1 ? "Guest" : "Guests"}
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              {property.is_booked ? (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                  <p className="text-red-700 font-semibold text-sm">
                    🔒 Already Booked
                  </p>
                  <p className="text-red-600 text-xs mt-1">
                    This property is unavailable
                  </p>
                </div>
              ) : !property.approved ? (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                  <p className="text-yellow-700 font-semibold text-sm">
                     Pending Approval..
                  </p>
                  <p className="text-yellow-600 text-xs mt-1">
                    Cannot be booked yet
                  </p>
                </div>
              ) : user ? (
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-3">
                    Book This Property
                  </h2>
                  <BookingForm
                    propertyId={property.id}
                    onBookingSuccess={handleBookingSuccess}
                  />
                </div>
              ) : (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                  <p className="text-blue-700 font-semibold text-sm mb-3">
                     Login Required..
                  </p>
                  <a
                    href="/login"
                    className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition"
                  >
                    Login to Book-
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
