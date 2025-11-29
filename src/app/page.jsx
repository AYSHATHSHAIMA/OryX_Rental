'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loggedInUser, setLoggedInUser] = useState(null);

  
  const images = [
    'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=500&fit=crop',
    'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=500&fit=crop',
    'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=500&fit=crop',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=500&fit=crop'
  ];

  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setLoggedInUser(JSON.parse(userData));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
   
      {loggedInUser && (
        <div className="bg-green-100 text-green-800 p-3 text-center font-semibold">
          Welcome, {loggedInUser.name || loggedInUser.email}
          {loggedInUser.role === 'admin' && ' (Admin)'}!
        </div>
      )}

   
      <div className="max-w-4xl mx-auto text-black p-6 mt-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <h1 className="text-4xl font-bold text-center py-6 text-green-600">
            OryX Rental
          </h1>
          
    
          <div className="relative w-full h-96 overflow-hidden">
            {images.map((image, index) => (
              <div
                key={index}
                className={`absolute w-full h-full transition-opacity duration-1000 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={image}
                  alt={`Property ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}


            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide
                      ? 'bg-green-600 w-8'
                      : 'bg-white hover:bg-white/80'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="p-8 text-center">
            <p className="text-xl mb-6">
              {loggedInUser 
                ? loggedInUser.role === 'admin'
                  ? 'Manage properties and bookings from your admin dashboard!'
                  : 'Explore properties and manage your bookings!'
                : 'Register, login, and book your favorite property!'}
            </p>
            <div className="flex gap-4 justify-center">
              <Link 
                href="/properties" 
                className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all"
              >
                Browse Properties
              </Link>
              
              {loggedInUser ? (
                loggedInUser.role === 'admin' ? (
                  <Link 
                    href="/admin/properties" 
                    className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-green-700/50 transition-all"
                  >
                    Admin Dashboard
                  </Link>
                ) : (
                  <Link 
                    href="/login" 
                    className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-green-700/50 transition-all"
                  >
                    Login
                  </Link>
                )
              ) : (
                <Link 
                  href="/login" 
                  className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-green-700/50 transition-all"
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}