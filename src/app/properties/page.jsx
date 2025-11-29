'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [bookingStatus, setBookingStatus] = useState('all'); 

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('https://nest-api-urw9.onrender.com/properties');
        const data = await res.json();
        setProperties(data);
      } catch (error) {
        console.error('Failed to load properties', error);
      }
      setLoading(false);
    };
    load();
  }, []);


  const filteredProperties = properties.filter((p) => {

    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBooking = 
      bookingStatus === 'all' ||
      (bookingStatus === 'booked' && p.is_booked) ||
      (bookingStatus === 'available' && !p.is_booked);

    return matchesSearch && matchesBooking;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setBookingStatus('all');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-3"></div>
          <p className="text-gray-600 font-medium">Loading properties...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-green-700">All Properties</h2>

     
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
            <button
              onClick={clearFilters}
              className="text-sm text-green-600 hover:text-green-700 font-medium"
            >
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Property
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

          
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Booking Status
              </label>
              <select
                value={bookingStatus}
                onChange={(e) => setBookingStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Properties</option>
                <option value="available">Available</option>
                <option value="booked">Booked</option>
              </select>
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing <span className="font-semibold text-green-700">{filteredProperties.length}</span> of{' '}
            <span className="font-semibold">{properties.length}</span> properties
          </div>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((p) => (
              <Link
                key={p.id}
                href={`/properties/${p.id}`}
                className="bg-white border rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
              
                <div className="h-48 overflow-hidden bg-gray-200">
                  <img
                    src={
                      p.image 
                        ? (p.image.startsWith('http') 
                            ? p.image 
                            : `https://nest-api-urw9.onrender.com${p.image.startsWith('/') ? p.image : '/' + p.image}`
                          )
                        : p.description && p.description.startsWith('http')
                          ? p.description
                          : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop'
                    }
                    alt={p.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop';
                    }}
                  />
                </div>

             
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">{p.name}</h3>
                  
                  <div className="space-y-2">
                    <p className="text-2xl font-bold text-green-600">₹ {p.cost.toLocaleString()}</p>
                    
                    <div className="flex items-center gap-2 text-gray-600">
                      <span>Capacity: {p.capacity} guests</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {p.approved ? (
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                          ✓ Approved
                        </span>
                      ) : (
                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                           Pending..
                        </span>
                      )}
                      
                      {p.is_booked ? (
                        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                          Booked
                        </span>
                      ) : (
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                          ✓ Available
                        </span>
                      )}
                    </div>
                  </div>

                  <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                    View Details
                  </button>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <div className="text-6xl mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No properties found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters</p>
            <button
              onClick={clearFilters}
              className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}