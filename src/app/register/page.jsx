'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const [msg, setMsg] = useState('');
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('https://nest-api-urw9.onrender.com/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({ name, email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');

      localStorage.setItem('user', JSON.stringify(data));
      router.push('/properties');
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white text-black p-6 rounded shadow">
      <h2 className="text-xl mb-4 font-semibold">Register</h2>

      <form className="flex flex-col gap-3" onSubmit={submit}>
        
  
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="p-2 border rounded"
        />

     
        <input
          placeholder="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="p-2 border rounded"
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="p-2 border rounded"
        />

    
        <textarea
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={3}
          className="p-2 border rounded"
        ></textarea>

        <button className="bg-darkgreen text-white py-2 rounded">
          Register
        </button>
      </form>

      {msg && <p className="mt-2 text-red-600">{msg}</p>}
    </div>
  );
}
