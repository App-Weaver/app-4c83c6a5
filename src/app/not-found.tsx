import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="mb-2 text-3xl font-bold text-stone-900">Page not found</h1>
      <p className="mb-6 text-stone-600">We couldn&apos;t find that page or fabric.</p>
      <Link href="/" className="font-semibold text-teal-700 hover:underline">Back to the fabric guide</Link>
    </div>
  );
}
