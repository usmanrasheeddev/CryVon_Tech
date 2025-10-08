import { notFound } from 'next/navigation';

export default function Admin2Page() {
  // Return a real 404 for /admin2. The admin UI lives at /mainadmin.
  notFound();
}