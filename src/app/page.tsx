import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: 20 }}>
      <h1>Leads Manager (Starter)</h1>
      <p>
        Use the <Link href="/buyers">Buyers list</Link> to start.
      </p>
    </main>
  );
}
