import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 pt-24 text-center">
      <h1 className="text-8xl font-black tracking-tighter">
        404<span className="text-secondary">.</span>
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">This page does not exist.</p>
      <Link
        href="/"
        className="press-effect mt-8 rounded-lg border-2 border-foreground bg-primary px-6 py-3 font-bold text-primary-foreground shadow-brutal-md"
      >
        Back to home
      </Link>
    </div>
  );
}
