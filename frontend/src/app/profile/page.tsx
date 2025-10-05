"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Link from 'next/link';

interface UserProfile {
  name: string;
  location: string;
  bio: string;
  skillsToOffer: string[];
  skillsToLearn: string[];
}

const ProfilePage = () => {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }
      api.defaults.headers.common['x-auth-token'] = token;
      try {
        const res = await api.get('/users/profile');
        setProfile(res.data);
      } catch (err) {
        console.error('Failed to fetch profile', err);
        localStorage.removeItem('token');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [router]);

  if (loading) {
    return <div className="text-center py-10">Loading profile...</div>;
  }

  if (!profile) {
    return (
      <div className="text-center py-10">
        <p>Could not load profile.</p>
        <Link href="/profile/create" className="text-blue-600 hover:underline">
          Try creating it again.
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex flex-col md:flex-row items-start">
          <div className="md:w-1/4 text-center md:text-left mb-6 md:mb-0">
            <h1 className="text-3xl font-bold">{profile.name}</h1>
            <p className="text-gray-600">{profile.location}</p>
            <Link href="/profile/create">
              <button className="mt-4 w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                Edit Profile
              </button>
            </Link>
          </div>
          <div className="md:w-3/4 md:pl-8">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4 border-b pb-2">About Me</h2>
              <p className="text-gray-700 whitespace-pre-wrap">{profile.bio || 'No bio provided.'}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Skills to Offer</h2>
                {profile.skillsToOffer.length > 0 ? (
                  <ul className="flex flex-wrap gap-2">
                    {profile.skillsToOffer.map((skill) => (
                      <li key={skill} className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                        {skill}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500">No skills to offer yet.</p>
                )}
              </div>
              <div>
                <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Skills to Learn</h2>
                {profile.skillsToLearn.length > 0 ? (
                  <ul className="flex flex-wrap gap-2">
                    {profile.skillsToLearn.map((skill) => (
                      <li key={skill} className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">
                        {skill}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500">No skills to learn yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;