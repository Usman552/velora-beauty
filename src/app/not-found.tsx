import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[80svh] flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="display h-lg">This page has slipped away.</h1>
      <p className="lede mt-5">The page you’re looking for doesn’t exist or has moved.</p>
      <Link href="/shop" className="btn btn-solid mt-8">Explore the collection</Link>
    </div>
  );
}
