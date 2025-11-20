/**
 * StatsCard Component
 * Stereotype: Component
 */

interface StatsCardProps {
  title: string;
  value: string | number;
}

export default function StatsCard({ title, value }: StatsCardProps) {
  return (
    <div className="stats-card">
      <h3>{title}</h3>
      <p className="stats-value">{value}</p>
    </div>
  );
}

