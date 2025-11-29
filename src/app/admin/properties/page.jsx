'use client';
import { Input } from 'postcss';
import { useEffect, useState } from 'react';

export default function AdminProperties() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ 
    name: '', 
    cost: 0, 
    capacity: 1, 
    description: '', 
    image: '' 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const r = await fetch('https://nest-api-urw9.onrender.com/properties');
      if (!r.ok) throw new Error('Failed to load properties');
      const data = await r.json();
      console.log('Loaded properties:', data); 
      setList(data);
    } catch (err) {
      console.error(' Error loading properties:', err);
      setError('Failed to load properties');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function create(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Validation
    if (!form.name || !form.cost || !form.capacity) {
      setError('⚠️ Please fill all required fields');
      setLoading(false);
      return;
    }

    try {
      const payload = {
        name: form.name,
        cost: Number(form.cost),
        capacity: Number(form.capacity),
        description: form.description || '',
        image: form.image || '' 
      };

      console.log('Sending property data:', payload);

      const res = await fetch('https://nest-api-urw9.onrender.com/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      console.log(' Response status:', res.status);
      
      if (!res.ok) {
        const errorData = await res.json();
        console.error(' Error response:', errorData); 
        throw new Error(errorData.message || 'Failed to create property');
      }

      const data = await res.json();
      console.log('Created property:', data); 

      setSuccess('Property created successfully!');
      alert(' Property created successfully!');
      setForm({ name: '', cost: 0, capacity: 1, description: '', image: '' });
      await load();
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(' Error creating property:', err);
      setError(' ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function remove(id) {
    if (!confirm('Are you sure you want to delete this property?')) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`https://nest-api-urw9.onrender.com/properties/${id}`, { 
        method: 'DELETE' 
      });
      if (!res.ok) throw new Error('Failed to delete property');
      setSuccess(' Property deleted successfully!');
      await load();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(' Error deleting property:', err);
      setError('Failed to delete property');
    } finally {
      setLoading(false);
    }
  }

  async function approve(id) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`https://nest-api-urw9.onrender.com/properties/${id}/approve`, { 
        method: 'PATCH' 
      });
      if (!res.ok) throw new Error('Failed to approve property');
      setSuccess(' Property approved successfully!');
      await load();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(' Error approving property:', err);
      setError(' Failed to approve property');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      
      <div className="bg-gradient-to-r from-green-900 to-green-700 text-white rounded-lg shadow-lg p-8 mb-8">
        <h1 className="text-3xl font-bold mb-2">Property Management</h1>
        <p className="text-green-100">Create and manage property listings</p>
      </div>

   
      {success && (
        <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <span>✅</span>
          <span>{success}</span>
        </div>
      )}
      {error && (
        <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <span></span>
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Property Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Property</h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Property Name <span className="text-red-500">*</span>
                </label>
                <input 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                  placeholder="e.g., Sunset Villa" 
                  value={form.name} 
                  onChange={e=>setForm({...form, name:e.target.value})} 
                  required 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cost  (₹) <span className="text-red-500">*</span>
                </label>
                <input 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                  placeholder="0" 
                  type="number" 
                  value={form.cost} 
                  onChange={e=>setForm({...form, cost:Number(e.target.value)})} 
                  required 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Capacity (Guests) <span className="text-red-500">*</span>
                </label>
                <input 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                  placeholder="1-4 guests" 
                  type="number" 
                  min="1"
                  max="4"
                  value={form.capacity} 
                  onChange={e=>setForm({...form, capacity:Number(e.target.value)})} 
                  required 
                />
                <p className="text-xs text-gray-500 mt-1">Maximum 4 guests</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Img_Url</label>
                <input
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none" 
                  placeholder="Paste Url....." 
                  rows="4"
                  value={form.description} 
                  onChange={e=>setForm({...form, description:e.target.value})} 
                />
              </div>
              
              <div>
             
                <input 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" 
                  placeholder="https://example.com/image.jpg" 
                  type="url"
                  value={form.image} 
                  onChange={e=>setForm({...form, image:e.target.value})} 
                />
                {form.image && form.image.startsWith('http') && (
                  <div className="mt-2 rounded-lg overflow-hidden border border-gray-200">
                    <img 
                      src={form.image} 
                      alt="Preview" 
                      className="w-full h-32 object-cover" 
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const parent = e.target.parentElement;
                        if (parent && !parent.querySelector('.error-msg')) {
                          const errorMsg = document.createElement('p');
                          errorMsg.className = 'text-red-500 text-sm p-2 text-center error-msg';
                          errorMsg.textContent = '❌ Invalid image URL';
                          parent.appendChild(errorMsg);
                        }
                      }} 
                    />
                  </div>
                )}
              </div>
              
              <button 
                onClick={create}
                className="bg-green-900 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? '⏳ Creating...' : '✨ Create Property'}
              </button>
            </div>
          </div>
        </div>

        {/* Properties List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">All Properties</h2>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                {list.length} {list.length === 1 ? 'Property' : 'Properties'}
              </span>
            </div>

            {loading && list.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                Loading properties...
              </div>
            ) : list.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <p className="text-lg font-medium">No properties yet</p>
                <p className="text-sm mt-1">Create your first property to get started</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {list.map(p => (
                  <div key={p.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                   
                    {p.image && (
                      <img 
                        src={p.image.startsWith('http') 
                          ? p.image 
                          : `https://nest-api-urw9.onrender.com${p.image.startsWith('/') ? p.image : '/' + p.image}`
                        }
                        alt={p.name} 
                        className="w-full h-48 object-cover" 
                        onError={(e) => {
                          console.error('Image failed to load:', p);
                          e.target.style.display = 'none';
                        }}
                      />
                    )}
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800 mb-1">{p.name}</h3>
                          {p.description && (
                            <p className="text-gray-600 text-sm mb-2">{p.description}</p>
                          )}
                          <div className="flex gap-4 text-sm mt-2">
                            <span className="flex items-center gap-1 text-gray-700 font-medium">
                               ₹{p.cost?.toLocaleString()}/night
                            </span>
                            <span className="flex items-center gap-1 text-gray-700">
                               {p.capacity} {p.capacity === 1 ? 'guest' : 'guests'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-end gap-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            p.approved 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {p.approved ? '✓ Approved' : ' Pending'}
                          </span>
                          {p.is_booked && (
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                               Booked
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                        {!p.approved && (
                          <button 
                            onClick={()=>approve(p.id)} 
                            className="flex-1 bg-green-50 text-green-700 px-4 py-2 rounded-lg font-medium hover:bg-green-100 transition-colors disabled:opacity-50"
                            disabled={loading}
                          >
                            ✓ Approve
                          </button>
                        )}
                        <button 
                          onClick={()=>remove(p.id)} 
                          className={`${p.approved ? 'flex-1' : 'flex-1'} bg-red-50 text-red-700 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition-colors disabled:opacity-50`}
                          disabled={loading}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


