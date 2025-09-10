import React, { useState, useEffect } from 'react';

const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Event date: September 27, 2025
    const eventDate = new Date('2025-09-27T00:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
      <h3 className="text-center text-lavender-gray text-sm font-medium mb-6 uppercase tracking-wider">
        Event Starts In
      </h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {timeUnits.map((unit, index) => (
          <div key={unit.label} className="text-center">
            <div className="relative">
              <div className="bg-gradient-to-br from-resolution-blue/20 to-new-car/20 backdrop-blur-sm border border-resolution-blue/30 rounded-xl p-4 mb-2 hover:scale-105 transition-transform duration-300">
                <div className="text-3xl sm:text-4xl font-bold font-poppins text-resolution-blue drop-shadow-lg animate-pulse">
                  {unit.value.toString().padStart(2, '0')}
                </div>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-resolution-blue/20 rounded-xl blur-xl opacity-50 -z-10" />
            </div>
            <div className="text-xs sm:text-sm text-lavender-gray uppercase tracking-wide font-medium">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;