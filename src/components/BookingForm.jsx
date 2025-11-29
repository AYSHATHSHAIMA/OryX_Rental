'use client';
import { useState } from 'react';

export default function BookingForm({ propertyId, onBookingSuccess }) {
  const [date, setDate] = useState('');
  const [persons, setPersons] = useState(1);
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const user = typeof window !== 'undefined' 
    ? JSON.parse(localStorage.getItem('user') || 'null') 
    : null;

  async function submit(e) {
    e.preventDefault();
    if (!user) return setMsg('You must be logged in');
    if (!date) return setMsg('Please select a date');
    if (persons < 1) return setMsg('Persons must be at least 1');

    setLoading(true);
    setMsg('');

    try {
      const res = await fetch('https://nest-api-urw9.onrender.com/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: Number(user.id),      
          property_id: propertyId,
          booking_date: new Date(date).toISOString(),
          persons: Number(persons),
        }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Booking failed');

      alert(' Booked successfully!');

      if (onBookingSuccess) {
        onBookingSuccess({ ...json.property, is_booked: true });
      }

      setDate('');
      setPersons(1);
    } catch (err) {
      setMsg('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="flex flex-col gap-2 mt-4" onSubmit={submit}>
      <input 
        type="date" 
        value={date} 
        onChange={e => setDate(e.target.value)} 
        required 
        className="border p-2 rounded"
      />
      <input 
        type="number" 
        min="1" 
        value={persons} 
        onChange={e => setPersons(e.target.value)} 
        required 
        className="border p-2 rounded"
      />
      <button 
        type="submit" 
        disabled={loading} 
        className="bg-darkgreen text-white py-2 rounded mt-2 hover:bg-lightgreen transition"
      >
        {loading ? 'Booking...' : 'Book'}
      </button>
      {msg && <p className="mt-2 text-center text-sm">{msg}</p>}
    </form>
  );
}
