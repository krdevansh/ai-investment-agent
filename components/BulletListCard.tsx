interface BulletListCardProps {
  title: string;
  items: string[];
  accentColor?: "emerald" | "red" | "amber" | "blue" | "purple";
}

const colorMap = {
  emerald: { dot: "bg-emerald-500", border: "border-emerald-500/20", title: "text-emerald-400" },
  red: { dot: "bg-red-500", border: "border-red-500/20", title: "text-red-400" },
  amber: { dot: "bg-amber-500", border: "border-amber-500/20", title: "text-amber-400" },
  blue: { dot: "bg-blue-500", border: "border-blue-500/20", title: "text-blue-400" },
  purple: { dot: "bg-purple-500", border: "border-purple-500/20", title: "text-purple-400" },
};

export default function BulletListCard({ title, items, accentColor = "emerald" }: BulletListCardProps) {
  const colors = colorMap[accentColor] || colorMap.emerald;

  return (
    <div
      className={`rounded-2xl border ${colors.border} bg-white/50 p-6 dark:bg-gray-800/40 backdrop-blur-sm`}
    >
      <h3 className={`text-xs font-medium uppercase tracking-wider mb-4 ${colors.title}`}>
        {title}
      </h3>
      {items.length > 0 ? (
        <ul className="space-y-3">
          {items.map((item, i) => (
            <li key={i} className="flex gap-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              <span className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${colors.dot} opacity-70`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-400 dark:text-gray-500 italic">No data available</p>
      )}
    </div>
  );
}
