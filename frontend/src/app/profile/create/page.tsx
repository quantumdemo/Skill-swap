"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const CreateProfilePage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    bio: '',
    skillsToOffer: [] as string[],
    skillsToLearn: [] as string[],
  });

  const [newSkillOffer, setNewSkillOffer] = useState('');
  const [newSkillLearn, setNewSkillLearn] = useState('');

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
        const { name, location, bio, skillsToOffer, skillsToLearn } = res.data;
        setFormData({
          name: name || '',
          location: location || '',
          bio: bio || '',
          skillsToOffer: skillsToOffer || [],
          skillsToLearn: skillsToLearn || [],
        });
      } catch (err) {
        console.error('Failed to fetch profile', err);
        localStorage.removeItem('token');
        router.push('/login');
      }
    };
    fetchProfile();
  }, [router]);

  const { name, location, bio, skillsToOffer, skillsToLearn } = formData;

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const addSkill = (listName: 'skillsToOffer' | 'skillsToLearn', skill: string, setSkill: React.Dispatch<React.SetStateAction<string>>) => {
    if (skill.trim()) {
      setFormData({
        ...formData,
        [listName]: [...formData[listName], skill.trim()],
      });
      setSkill('');
    }
  };

  const removeSkill = (listName: 'skillsToOffer' | 'skillsToLearn', skillToRemove: string) => {
    setFormData({
      ...formData,
      [listName]: formData[listName].filter((skill) => skill !== skillToRemove),
    });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put('/users/profile', formData);
      alert('Profile updated successfully!');
      router.push('/profile');
    } catch (err) {
      console.error('Failed to update profile', err);
      alert('Failed to update profile.');
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Create Your Profile</h1>
        <p className="text-gray-600 mb-8">Share your skills and discover new ones to learn.</p>

        <form onSubmit={onSubmit}>
          <div className="bg-white p-8 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" id="name" name="name" value={name} onChange={onChange} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Enter your full name" />
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input type="text" id="location" name="location" value={location} onChange={onChange} className="w-full p-3 border border-gray-300 rounded-md" placeholder="City, Country" />
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
              <textarea id="bio" name="bio" value={bio} onChange={onChange} rows={4} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Tell us a little about yourself..."></textarea>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-6">Skills to Offer</h2>
            <div className="flex items-center gap-4 mb-4">
                <input type="text" value={newSkillOffer} onChange={(e) => setNewSkillOffer(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md" placeholder="e.g., Web Development, Graphic Design" />
                <button type="button" onClick={() => addSkill('skillsToOffer', newSkillOffer, setNewSkillOffer)} className="bg-blue-500 text-white px-6 py-3 rounded-md whitespace-nowrap">Add Skill</button>
            </div>
            <div className="flex flex-wrap gap-2">
                {skillsToOffer.map((skill) => (
                <div key={skill} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                    <span>{skill}</span>
                    <button type="button" onClick={() => removeSkill('skillsToOffer', skill)} className="ml-2 text-blue-600 hover:text-blue-800">&times;</button>
                </div>
                ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-6">Skills to Learn</h2>
            <div className="flex items-center gap-4 mb-4">
                <input type="text" value={newSkillLearn} onChange={(e) => setNewSkillLearn(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md" placeholder="e.g., Public Speaking, Creative Writing" />
                <button type="button" onClick={() => addSkill('skillsToLearn', newSkillLearn, setNewSkillLearn)} className="bg-blue-500 text-white px-6 py-3 rounded-md whitespace-nowrap">Add Skill</button>
            </div>
            <div className="flex flex-wrap gap-2">
                {skillsToLearn.map((skill) => (
                <div key={skill} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                    <span>{skill}</span>
                    <button type="button" onClick={() => removeSkill('skillsToLearn', skill)} className="ml-2 text-blue-600 hover:text-blue-800">&times;</button>
                </div>
                ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" className="bg-green-500 text-white px-8 py-3 rounded-md font-semibold">Save Profile</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProfilePage;