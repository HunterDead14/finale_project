import { Link } from 'react-router-dom';

export function BrandMark() {
  return (
    <Link to="/" className="brand-mark">
      <span className="brand-wordmark">
        N<span className="accent-bang">!</span>KO
      </span>
      <span className="brand-sub">STORE</span>
    </Link>
  );
}
