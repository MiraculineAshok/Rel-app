'use client';

interface CalculatorCardProps {
  type: string;
  title: string;
  description: string;
  emoji: string;
  color: string;
  onClick: () => void;
}

export default function CalculatorCard({
  title,
  description,
  emoji,
  color,
  onClick,
}: CalculatorCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-gradient-to-br ${color} rounded-xl p-6 text-white cursor-pointer hover:shadow-xl transition-all transform hover:scale-105`}
    >
      <div className="text-4xl mb-3">{emoji}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-white/90 text-sm">{description}</p>
    </div>
  );
}

