// src/components/Hero.tsx
import { useEffect, useState } from "react";

export default function Hero() {
  const targetDate = new Date("2025-10-04T09:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining());

  function getTimeRemaining() {
    const now = new Date().getTime();
    const diff = targetDate - now;
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="flex flex-col md:flex-row items-center justify-between min-h-screen px-6 md:px-12 bg-gray-900 text-white">
      {/* Left Column */}
      <div className="max-w-xl space-y-6">
        <h1 className="text-5xl font-bold leading-tight">REGEN 2025</h1>
        <p className="text-lg text-gray-300">
          A 24-hour innovation marathon for sustainable technology solutions.
          Build, innovate, and showcase your best ideas with developers,
          designers, and creators.
        </p>
        <p className="text-xl font-semibold">
          📍 College of Engineering Kallooppara
        </p>
        <p className="text-lg">🗓️ October 4–5, 2025</p>
        <div className="flex space-x-4">
          <a
            href="#register"
            className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Register Now
          </a>
          <a
            href="#about"
            className="border border-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Right Column - Countdown Timer */}
      <div className="mt-10 md:mt-0">
        <h2 className="text-2xl font-bold mb-4">Countdown to Event</h2>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div className="bg-gray-800 p-4 rounded-lg">
            <span className="text-4xl font-bold">{timeLeft.days}</span>
            <p className="text-sm">Days</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <span className="text-4xl font-bold">{timeLeft.hours}</span>
            <p className="text-sm">Hours</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <span className="text-4xl font-bold">{timeLeft.minutes}</span>
            <p className="text-sm">Minutes</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <span className="text-4xl font-bold">{timeLeft.seconds}</span>
            <p className="text-sm">Seconds</p>
          </div>
        </div>
      </div>
    </section>
  );
}
