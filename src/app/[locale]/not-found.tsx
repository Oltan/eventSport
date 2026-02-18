import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-dark">
      <h1 className="font-heading text-6xl font-bold text-accent">404</h1>
      <p className="mt-4 text-xl text-gray-400">Sayfa bulunamadı / Page not found</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-accent px-8 py-3 font-semibold text-white transition-transform hover:scale-105"
      >
        Ana Sayfa / Home
      </Link>
    </div>
  );
}
