"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

interface User {
  _id: string;
  name: string;
  avatar?: string;
}

interface Swap {
  _id: string;
  requester: User;
  responder: User;
  skillOffered: string;
  skillRequested: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}

const MySkillSwapsPage = () => {
  const router = useRouter();
  const [swaps, setSwaps] = useState<Swap[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchSwaps = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }
      api.defaults.headers.common['x-auth-token'] = token;

      try {
        // Decode the JWT to get the user ID
        const payload = JSON.parse(atob(token.split('.')[1]));
        setCurrentUserId(payload.user.id);

        const res = await api.get('/skill-swaps');
        setSwaps(res.data);
      } catch (err) {
        console.error('Failed to fetch swaps', err);
        localStorage.removeItem('token');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchSwaps();
  }, [router]);

  const handleUpdateStatus = async (id: string, status: 'accepted' | 'declined') => {
    try {
      const res = await api.put(`/skill-swaps/${id}`, { status });
      setSwaps(swaps.map((swap) => (swap._id === id ? res.data : swap)));
    } catch (err) {
      console.error('Failed to update swap status', err);
      alert('Failed to update swap status.');
    }
  };

  const getStatusClass = (status: Swap['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'declined': return 'bg-red-100 text-red-800';
    }
  };

  const renderSwapList = (list: Swap[]) => {
    if (loading) return <p className="text-center mt-4">Loading swaps...</p>;
    if (list.length === 0) return <p className="text-gray-500 mt-4 text-center">No swaps to display.</p>;

    return (
      <div className="space-y-4 mt-4">
        {list.map((swap) => (
          <div key={swap._id} className="bg-white p-4 rounded-lg shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center w-full">
              <div className="ml-4 flex-grow">
                <p className="font-semibold">{activeTab === 'received' ? swap.requester.name : swap.responder.name}</p>
                <p className="text-sm text-gray-600">
                  Wants to learn <span className="font-medium text-blue-600">{swap.skillRequested}</span> in exchange for <span className="font-medium text-blue-600">{swap.skillOffered}</span>.
                </p>
                <p className="text-xs text-gray-400 mt-1">{new Date(swap.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 self-end sm:self-center">
              <span className={`px-2 py-1 text-xs font-semibold rounded-full whitespace-nowrap ${getStatusClass(swap.status)}`}>
                {swap.status.charAt(0).toUpperCase() + swap.status.slice(1)}
              </span>
              {activeTab === 'received' && swap.status === 'pending' && (
                <>
                  <button onClick={() => handleUpdateStatus(swap._id, 'accepted')} className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm">Accept</button>
                  <button onClick={() => handleUpdateStatus(swap._id, 'declined')} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm">Decline</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const receivedSwaps = swaps.filter(swap => swap.responder._id === currentUserId);
  const sentSwaps = swaps.filter(swap => swap.requester._id === currentUserId);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Skill Swaps</h1>
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
        <div className="flex border-b self-start">
          <button onClick={() => setActiveTab('received')} className={`px-4 py-2 text-lg font-medium ${activeTab === 'received' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>
            Received ({receivedSwaps.length})
          </button>
          <button onClick={() => setActiveTab('sent')} className={`px-4 py-2 text-lg font-medium ${activeTab === 'sent' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>
            Sent ({sentSwaps.length})
          </button>
        </div>
        <div className="relative w-full sm:w-auto">
          <input type="text" placeholder="Search by name or skill" className="border rounded-md py-2 px-4 pl-10 w-full"/>
          <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
      </div>
      {activeTab === 'received' ? renderSwapList(receivedSwaps) : renderSwapList(sentSwaps)}
    </div>
  );
};

export default MySkillSwapsPage;