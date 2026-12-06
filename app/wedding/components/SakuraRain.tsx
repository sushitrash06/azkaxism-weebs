"use client";

const PETALS = [
  { left: "6%", delay: "0s", duration: "11s", size: 16, opacity: 0.7 },
  { left: "16%", delay: "2.5s", duration: "13s", size: 12, opacity: 0.55 },
  { left: "28%", delay: "1.2s", duration: "10s", size: 18, opacity: 0.75 },
  { left: "42%", delay: "4.1s", duration: "14s", size: 14, opacity: 0.6 },
  { left: "58%", delay: "0.7s", duration: "12s", size: 15, opacity: 0.65 },
  { left: "72%", delay: "3.2s", duration: "11.5s", size: 13, opacity: 0.55 },
  { left: "84%", delay: "1.8s", duration: "13.5s", size: 17, opacity: 0.7 },
  { left: "93%", delay: "5s", duration: "10.5s", size: 12, opacity: 0.6 },
];

export default function SakuraRain({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-30">
      {PETALS.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          width={petal.size}
          height={petal.size}
          className="sakura-petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            opacity: petal.opacity,
          }}
        >
          <path
            d="M12 2C14.5 5 18 8 18 13C18 17.5 14.8 21 12 22C9.2 21 6 17.5 6 13C6 8 9.5 5 12 2Z"
            fill="#F9A8D4"
            stroke="#E94E89"
            strokeWidth="1.2"
          />
        </svg>
      ))}
    </div>
  );
}
