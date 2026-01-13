'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, TrendingUp } from 'lucide-react';
import { supabase } from '~/lib/supabase';
import { AuctionTimer } from '~/components/AuctionTimer';

// Define DB Type
type Watch = {
  id: string;
  title: string;
  description: string;
  images: string[];
  current_bid: number;
  starting_price: number;
  ends_at: string;
  status: 'active' | 'coming_soon' | 'ended';
  seller_id: string;
  created_at: string;
};

// Updated WatchCard to use DB snake_case fields
function WatchCard({ watch }: { watch: Watch }) {
  const isComingSoon = watch.status === 'coming_soon';
  const dropDate = new Date(watch.ends_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Link href={`/watch/${watch.id}`}>
      <div className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-black">
          <img
            src={watch.images[0]}
            alt={watch.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Status Badge */}
          {isComingSoon && (
            <div className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">
              COMING SOON
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <h3 className="text-lg font-bold text-white line-clamp-1 group-hover:text-blue-400 transition-colors">
            {watch.title}
          </h3>

          {/* Current Bid or Coming Soon Date */}
          <div className="flex items-baseline gap-2">
            {isComingSoon ? (
              <div className="flex items-center gap-2 text-yellow-400">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">Drops on {dropDate}</span>
              </div>
            ) : (
              <>
                <span className="text-sm text-gray-500">Current Bid:</span>
                <span className="text-2xl font-bold text-blue-400">
                  ${watch.current_bid.toLocaleString()}
                </span>
              </>
            )}
          </div>

          {/* Timer or Bids Icon */}
          {!isComingSoon && (
            <div className="pt-3 border-t border-zinc-800">
              <div className="flex items-center justify-between">
                <div className="text-xs">
                  <AuctionTimer endDate={new Date(watch.ends_at)} />
                </div>
                <div className="flex items-center gap-1 text-gray-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs">
                    {/* Bids count would require a separate query or join, keeping simple for now */}
                    Live Auction
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'live' | 'coming_soon'>('live');
  const [watches, setWatches] = useState<Watch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWatches = async () => {
      try {
        const { data, error } = await supabase
          .from('watches')
          .select('*')
          .order('ends_at', { ascending: true });

        if (error) {
          console.error('Error fetching watches:', error);
        } else if (data) {
          setWatches(data);
        }
      } catch (err) {
        console.error('Unexpected error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWatches();

    // Subscribe to real-time updates for current_bid changes
    const channel = supabase
      .channel('public:watches')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'watches',
        },
        (payload) => {
          const updatedWatch = payload.new as Watch;
          setWatches((prevWatches) =>
            prevWatches.map((w) => w.id === updatedWatch.id ? updatedWatch : w)
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filteredWatches = watches.filter((watch) =>
    activeTab === 'live' ? watch.status === 'active' : watch.status === 'coming_soon'
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-black border-b border-zinc-800">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjEiLz48L2c+PC9zdmc+')] opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-6xl font-bold text-white mb-4">
            Antigravity
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            The world's premier destination for luxury watch auctions. Discover rare timepieces and bid with confidence.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              href="/sell/new"
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg shadow-blue-500/50"
            >
              List Your Watch
            </Link>
            <button className="px-8 py-3 bg-zinc-800 text-white rounded-lg font-medium hover:bg-zinc-700 transition-all border border-zinc-700">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Tabs and Listings */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-zinc-900 border border-zinc-800 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('live')}
              className={`px-8 py-3 rounded-md font-medium transition-all ${activeTab === 'live'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                : 'text-gray-400 hover:text-white'
                }`}
            >
              Live Auctions
            </button>
            <button
              onClick={() => setActiveTab('coming_soon')}
              className={`px-8 py-3 rounded-md font-medium transition-all ${activeTab === 'coming_soon'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                : 'text-gray-400 hover:text-white'
                }`}
            >
              Coming Soon
            </button>
          </div>
        </div>

        {/* Watch Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWatches.map((watch) => (
            <WatchCard key={watch.id} watch={watch} />
          ))}
        </div>

        {/* Empty State */}
        {filteredWatches.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              No {activeTab === 'live' ? 'live auctions' : 'upcoming watches'} at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
