'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, Gavel, Shield, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '~/lib/supabase';
import { AuctionTimer } from '~/components/AuctionTimer';

// Extended Bid type to include user details from join
type BidWithUser = {
    id: string;
    watch_id: string;
    user_id: string;
    amount: number;
    timestamp: string;
    user: {
        name: string;
        badges: string[];
    };
};

type WatchFromDB = {
    id: string;
    title: string;
    description: string;
    images: string[];
    current_bid: number;
    starting_price: number;
    ends_at: string;
    status: 'active' | 'coming_soon' | 'ended';
    seller_id: string;
};

export default function WatchPage() {
    const params = useParams();
    const watchId = params.id as string;

    const [watch, setWatch] = useState<WatchFromDB | null>(null);
    const [bids, setBids] = useState<BidWithUser[]>([]);
    const [selectedImage, setSelectedImage] = useState(0);
    const [bidAmount, setBidAmount] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!watchId) return;

            try {
                // Fetch watch details
                const { data: watchData, error: watchError } = await supabase
                    .from('watches')
                    .select('*')
                    .eq('id', watchId)
                    .single();

                if (watchError) {
                    console.error('Error fetching watch:', watchError);
                    setLoading(false);
                    return;
                }

                setWatch(watchData);

                // Fetch bids with user details
                const { data: bidsData, error: bidsError } = await supabase
                    .from('bids')
                    .select(`
                        *,
                        user:users (
                            name,
                            badges
                        )
                    `)
                    .eq('watch_id', watchId)
                    .order('timestamp', { ascending: false });

                if (bidsError) {
                    console.error('Error fetching bids:', bidsError);
                } else if (bidsData) {
                    // Type assertion needed because supabase types are generated
                    setBids(bidsData as any as BidWithUser[]);
                }
            } catch (err) {
                console.error('Unexpected error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        // Real-time subscriptions
        const channel = supabase
            .channel(`watch-${watchId}`)
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'bids',
                    filter: `watch_id=eq.${watchId}`,
                },
                async (payload) => {
                    const newBid = payload.new as any;

                    // Fetch user details for the new bid
                    const { data: userData } = await supabase
                        .from('users')
                        .select('name, badges')
                        .eq('id', newBid.user_id)
                        .single();

                    if (userData) {
                        const bidWithUser: BidWithUser = {
                            ...newBid,
                            user: userData,
                        };
                        setBids((prev) => [bidWithUser, ...prev]);
                    }
                }
            )
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'watches',
                    filter: `id=eq.${watchId}`,
                },
                (payload) => {
                    const updatedWatch = payload.new as WatchFromDB;
                    setWatch((prev) => prev ? { ...prev, current_bid: updatedWatch.current_bid } : null);
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [watchId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!watch) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Watch Not Found</h1>
                    <Link href="/" className="text-blue-400 hover:text-blue-300">
                        Return to Home
                    </Link>
                </div>
            </div>
        );
    }

    const minBid = Math.max(watch.current_bid + 100, watch.starting_price);

    const handlePlaceBid = async () => {
        const amount = parseFloat(bidAmount);

        // Validation
        if (!bidAmount || isNaN(amount)) {
            alert('Please enter a valid bid amount');
            return;
        }

        if (amount < minBid) {
            alert(`Your bid must be at least $${minBid.toLocaleString()}`);
            return;
        }

        try {
            // Insert new bid
            // Using 'user_current' ID as defined in seed data for 'You'
            // In a real app, this would come from auth session
            const { error } = await supabase
                .from('bids')
                .insert({
                    id: crypto.randomUUID(),
                    watch_id: watchId,
                    user_id: 'user_current',
                    amount: amount
                } as any);

            if (error) {
                console.error('Error placing bid:', error);
                alert('Failed to place bid. Please try again.');
                return;
            }

            // UI updates will happen via real-time subscription
            setBidAmount('');
            alert(`Success! Your bid of $${amount.toLocaleString()} has been placed.`);

        } catch (err) {
            console.error('Error submitting bid:', err);
            alert('An unexpected error occurred.');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Back Button */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Auctions
                </Link>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column: Gallery */}
                    <div className="lg:col-span-2 space-y-4">
                        {/* Main Image */}
                        <div className="aspect-square bg-black rounded-xl overflow-hidden border border-zinc-800">
                            <img
                                src={watch.images[selectedImage]}
                                alt={watch.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Thumbnails */}
                        {watch.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-3">
                                {watch.images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`aspect-square bg-black rounded-lg overflow-hidden border-2 transition-all ${selectedImage === index
                                            ? 'border-blue-500 shadow-lg shadow-blue-500/50'
                                            : 'border-zinc-800 hover:border-zinc-600'
                                            }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${watch.title} - Image ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Description Section */}
                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mt-6">
                            <h2 className="text-2xl font-bold text-white mb-4">Description</h2>
                            <p className="text-gray-300 leading-relaxed">{watch.description}</p>
                        </div>

                        {/* Bid History */}
                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <TrendingUp className="w-5 h-5 text-blue-400" />
                                <h2 className="text-2xl font-bold text-white">Bid History</h2>
                                <span className="text-sm text-gray-500">({bids.length} bids)</span>
                            </div>

                            {bids.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No bids yet. Be the first!</p>
                            ) : (
                                <div className="space-y-3">
                                    {bids.map((bid) => {
                                        const timeAgo = new Date(bid.timestamp).toLocaleString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                        });

                                        return (
                                            <div
                                                key={bid.id}
                                                className="flex items-center justify-between p-4 bg-black border border-zinc-800 rounded-lg hover:border-zinc-700 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                                        {bid.user?.name.charAt(0) ?? '?'}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-white font-medium">{bid.user?.name ?? 'Unknown User'}</span>
                                                            {bid.user?.badges.map((badge) => (
                                                                <span
                                                                    key={badge}
                                                                    className="flex items-center gap-1 text-xs px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/30"
                                                                >
                                                                    <Shield className="w-3 h-3" />
                                                                    {badge}
                                                                </span>
                                                            ))}
                                                        </div>
                                                        <p className="text-sm text-gray-500">{timeAgo}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xl font-bold text-blue-400">
                                                        ${bid.amount.toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 sticky top-8 space-y-6">
                            <h1 className="text-3xl font-bold text-white">{watch.title}</h1>

                            <div className="space-y-2">
                                <p className="text-sm text-gray-500">Current Bid</p>
                                <p className="text-4xl font-bold text-blue-400">
                                    ${watch.current_bid.toLocaleString()}
                                </p>
                                {watch.current_bid === 0 && (
                                    <p className="text-sm text-gray-400">
                                        Starting price: ${watch.starting_price.toLocaleString()}
                                    </p>
                                )}
                            </div>

                            <div className="pt-4 pb-4 border-t border-b border-zinc-800">
                                <p className="text-sm text-gray-500 mb-2">Time Remaining</p>
                                <AuctionTimer endDate={new Date(watch.ends_at)} />
                            </div>

                            <div className="space-y-3">
                                <label className="block text-sm font-medium text-gray-300">
                                    Your Bid (USD)
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                                        $
                                    </span>
                                    <input
                                        type="number"
                                        value={bidAmount}
                                        onChange={(e) => setBidAmount(e.target.value)}
                                        placeholder={minBid.toString()}
                                        className="w-full pl-8 pr-4 py-3 bg-black border border-zinc-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    />
                                </div>
                                <p className="text-xs text-gray-500">
                                    Minimum bid: ${minBid.toLocaleString()}
                                </p>
                            </div>

                            <button
                                onClick={handlePlaceBid}
                                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg shadow-blue-500/50"
                            >
                                <Gavel className="w-5 h-5" />
                                Place Bid
                            </button>

                            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                                <div className="flex items-start gap-2">
                                    <Shield className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                                    <div className="text-xs text-blue-300">
                                        <strong>Protected Transaction</strong>
                                        <p className="text-blue-400/80 mt-1">
                                            All bids are secured with buyer protection. Authenticity guaranteed.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
