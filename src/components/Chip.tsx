export default function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border-2 border-foreground bg-card px-3 py-1 font-mono text-[11px] font-bold shadow-brutal-xs">
      {children}
    </li>
  );
}
