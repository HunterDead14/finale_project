import Link from 'next/link';

export function BrandMark() {
  return (
    <Link href="/" className="brand-mark">
      <span className="brand-wordmark">
        N<span className="accent-bang">!</span>KO
      </span>
      <span className="brand-sub">STORE</span>
    </Link>
  );
}
