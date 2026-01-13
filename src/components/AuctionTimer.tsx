'use client';

import { useEffect, useState } from 'react';

interface AuctionTimerProps {
    endDate: Date;
}

interface TimeRemaining {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isEnded: boolean;
}

function calculateTimeRemaining(endDate: Date): TimeRemaining {
    const now = new Date().getTime();
    const end = endDate.getTime();
    const difference = end - now;

    if (difference <= 0) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
            isEnded: true,
        };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return {
        days,
        hours,
        minutes,
        seconds,
        isEnded: false,
    };
}

export function AuctionTimer({ endDate }: AuctionTimerProps) {
    const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(
        calculateTimeRemaining(endDate)
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeRemaining(calculateTimeRemaining(endDate));
        }, 1000);

        return () => clearInterval(interval);
    }, [endDate]);

    if (timeRemaining.isEnded) {
        return (
            <div className="text-red-500 font-semibold text-lg">
                Auction Ended
            </div>
        );
    }

    const formatNumber = (num: number): string => {
        return num.toString().padStart(2, '0');
    };

    return (
        <div className="flex items-center gap-1 font-mono text-2xl font-bold">
            <div className="flex flex-col items-center">
                <span className="text-white">{formatNumber(timeRemaining.days)}</span>
                <span className="text-xs text-gray-400 font-sans">days</span>
            </div>
            <span className="text-gray-500">:</span>
            <div className="flex flex-col items-center">
                <span className="text-white">{formatNumber(timeRemaining.hours)}</span>
                <span className="text-xs text-gray-400 font-sans">hrs</span>
            </div>
            <span className="text-gray-500">:</span>
            <div className="flex flex-col items-center">
                <span className="text-white">{formatNumber(timeRemaining.minutes)}</span>
                <span className="text-xs text-gray-400 font-sans">min</span>
            </div>
            <span className="text-gray-500">:</span>
            <div className="flex flex-col items-center">
                <span className="text-white">{formatNumber(timeRemaining.seconds)}</span>
                <span className="text-xs text-gray-400 font-sans">sec</span>
            </div>
        </div>
    );
}
