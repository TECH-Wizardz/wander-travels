'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Breadcrumbs() {
  const pathname = usePathname();

  // e.g. "/tours/sri-lanka" → ["tours", "sri-lanka"]
  const segments = pathname.split('/').filter(Boolean);

  return (
    <nav className="text-sm text-gray-600 my-4">
      <ol className="flex space-x-1">
        <li>
          <Link href="/" className="hover:underline">
            Home
          </Link>
        </li>

        {segments.map((segment, index) => {
          const href = '/' + segments.slice(0, index + 1).join('/');
          const isLast = index === segments.length - 1;

          // Optional: convert slug to readable text (e.g. sri-lanka → Sri Lanka)
          const label = segment
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (l) => l.toUpperCase());

          return (
            <li key={href} className="flex items-center">
              <span className="mx-1">{'>'}</span>
              {isLast ? (
                <span className="text-gray-500">{label}</span>
              ) : (
                <Link href={href} className=" hover:underline">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
