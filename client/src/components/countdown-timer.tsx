import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: string;
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const updateCountdown = () => {
      const eventDate = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    const timer = setInterval(updateCountdown, 1000);
    updateCountdown();

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex justify-center space-x-4">
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 min-w-[80px] text-center">
        <div className="text-2xl font-bold">{timeLeft.days.toString().padStart(3, '0')}</div>
        <div className="text-sm text-gray-400">Jours</div>
      </div>
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 min-w-[80px] text-center">
        <div className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
        <div className="text-sm text-gray-400">Heures</div>
      </div>
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 min-w-[80px] text-center">
        <div className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
        <div className="text-sm text-gray-400">Minutes</div>
      </div>
      <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 min-w-[80px] text-center">
        <div className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
        <div className="text-sm text-gray-400">Secondes</div>
      </div>
    </div>
  );
}
