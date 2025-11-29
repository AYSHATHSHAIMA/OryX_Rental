'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();

    try {
   
      if (name === 'Admin' && email === 'admin@oryX.com') {
        const adminData = { name, email, isAdmin: true };
        localStorage.setItem('user', JSON.stringify(adminData));
        return router.push('/admin/properties');
      }

   
      const res = await fetch(`https://nest-api-urw9.onrender.com/users`);
      const users = await res.json();

      const found = users.find(u => u.name === name && u.email === email);

      if (!found) throw new Error('Invalid credentials');

  
      localStorage.setItem(
        'user',
        JSON.stringify({ ...found, isAdmin: false })
      );

      router.push('/properties');
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white text-black p-6 rounded shadow">
      <h2 className="text-xl mb-4 font-semibold">Login</h2>

      <form className="flex flex-col gap-3" onSubmit={submit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="p-2 border rounded"
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="p-2 border rounded"
        />

        <button className="bg-darkgreen text-white py-2 rounded">Login</button>
      </form>

      {msg && <p className="mt-2 text-red-600">{msg}</p>}
    </div>
  );
}
