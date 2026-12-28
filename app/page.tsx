import Link from "next/link";

export default function Home() {
  return (
    <section className="card">
      <h1>Tasty Bites</h1>
      <p>
        Welcome to Tasty Bites! Enjoy freshly prepared dishes made daily with
        the finest ingredients.
      </p>
      <div className="actions">
        <Link href="/menu" className="btn">
          Menu
        </Link>
        <Link href="/about" className="btn btn-outline">
          About
        </Link>
      </div>
    </section>
  );
}
