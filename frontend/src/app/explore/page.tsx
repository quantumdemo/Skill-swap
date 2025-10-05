"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import RequestSwapModal from '@/components/RequestSwapModal';

interface User {
  _id: string;
  name: string;
  location?: string;
  skillsToOffer: string[];
  skillsToLearn: string[];
}

const ExplorePage = () => {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [filters, setFilters] = useState({
    search: '',
  });

  useEffect(() => {
    const fetchInitialData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }
      api.defaults.headers.common['x-auth-token'] = token;

      try {
        const [usersRes, profileRes] = await Promise.all([
          api.get('/users'),
          api.get('/users/profile'),
        ]);
        setUsers(usersRes.data);
        setCurrentUser(profileRes.data);
      } catch (err) {
        console.error('Failed to fetch data', err);
        localStorage.removeItem('token');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, [router]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
        if (user._id === currentUser?._id) return false;

        const searchLower = filters.search.toLowerCase();
        if (!searchLower) return true;

        const nameMatch = user.name.toLowerCase().includes(searchLower);
        const skillsMatch = [...user.skillsToOffer, ...user.skillsToLearn].some(skill =>
          skill.toLowerCase().includes(searchLower)
        );
        return nameMatch || skillsMatch;
      });
  }, [users, filters, currentUser]);

  const handleRequestSwap = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-1/4">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Filters</h2>
              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Search by name or skill..."
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
          </aside>

          <main className="w-full md:w-3/4">
            <h1 className="text-3xl font-bold mb-6">Find Your Skill Swap</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUsers.map(user => (
                <div key={user._id} className="bg-white rounded-lg shadow-md p-6 flex flex-col">
                  <h3 className="text-xl font-semibold mb-2">{user.name}</h3>
                  <p className="text-gray-600 mb-4">{user.location || 'No location'}</p>
                  <div className="text-sm mb-2">
                    <span className="font-semibold">Offers:</span> {user.skillsToOffer.join(', ') || 'N/A'}
                  </div>
                  <div className="text-sm mb-4">
                    <span className="font-semibold">Wants:</span> {user.skillsToLearn.join(', ') || 'N/A'}
                  </div>
                  <div className="mt-auto">
                    <button onClick={() => handleRequestSwap(user)} className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                      Request Swap
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {filteredUsers.length === 0 && !loading && (
              <p className="text-center text-gray-500 mt-8">No users found.</p>
            )}
          </main>
        </div>
      </div>

      {selectedUser && currentUser && (
        <RequestSwapModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          responder={selectedUser}
          currentUserSkills={currentUser.skillsToOffer}
        />
      )}
    </>
  );
};

export default ExplorePage;