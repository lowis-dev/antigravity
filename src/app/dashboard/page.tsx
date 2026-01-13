'use client';

import { useState } from 'react';
import { User, Mail, Phone, Shield, Save } from 'lucide-react';

export default function DashboardPage() {
    const [formData, setFormData] = useState({
        username: 'John Collector',
        contactNumber: '+1 (555) 123-4567',
        email: 'john@example.com',
    });

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('User profile updated:', formData);
        alert('Profile updated successfully! (Check console for data)');
    };

    const userBadges = ['Verified Seller', 'Power Buyer'];

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">My Dashboard</h1>
                    <p className="text-gray-400">Manage your profile and view your activity</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left Sidebar - Profile Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4">
                                    {formData.username.charAt(0)}
                                </div>
                                <h2 className="text-xl font-bold text-white">{formData.username}</h2>
                                <p className="text-sm text-gray-400">{formData.email}</p>
                            </div>

                            <div className="pt-4 border-t border-zinc-800 space-y-2">
                                <h3 className="text-sm font-medium text-gray-400 mb-3">Badges</h3>
                                {userBadges.map((badge) => (
                                    <div
                                        key={badge}
                                        className="flex items-center gap-2 px-3 py-2 bg-blue-500/10 border border-blue-500/30 rounded-lg"
                                    >
                                        <Shield className="w-4 h-4 text-blue-400" />
                                        <span className="text-sm text-blue-300 font-medium">{badge}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-4 border-t border-zinc-800 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Total Bids</span>
                                    <span className="text-white font-bold">47</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Items Won</span>
                                    <span className="text-white font-bold">12</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Items Listed</span>
                                    <span className="text-white font-bold">8</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Edit Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
                            <h2 className="text-2xl font-bold text-white mb-6">Edit Profile</h2>

                            <form onSubmit={handleSave} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        <div className="flex items-center gap-2 mb-2">
                                            <User className="w-4 h-4" />
                                            Username
                                        </div>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.username}
                                        onChange={(e) =>
                                            setFormData({ ...formData, username: e.target.value })
                                        }
                                        className="w-full px-4 py-3 bg-black border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Mail className="w-4 h-4" />
                                            Email Address
                                        </div>
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        className="w-full px-4 py-3 bg-black border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    />
                                    <p className="text-xs text-gray-500 mt-2">
                                        This email is used for auction notifications and account recovery.
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Phone className="w-4 h-4" />
                                            Contact Number
                                        </div>
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.contactNumber}
                                        onChange={(e) =>
                                            setFormData({ ...formData, contactNumber: e.target.value })
                                        }
                                        className="w-full px-4 py-3 bg-black border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    />
                                    <p className="text-xs text-gray-500 mt-2">
                                        Used for urgent auction updates and verification.
                                    </p>
                                </div>

                                <div className="pt-6 border-t border-zinc-800">
                                    <button
                                        type="submit"
                                        className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg shadow-blue-500/50"
                                    >
                                        <Save className="w-5 h-5" />
                                        Save Changes
                                    </button>
                                </div>
                            </form>

                            <div className="mt-6 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <p className="text-yellow-300 text-sm">
                                    <strong>Note:</strong> Since there is no backend, changes will be logged to the console only.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
