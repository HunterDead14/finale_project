'use client';

import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="page-shell notfound-page">
      <div className="notfound-inner">
        <span className="eyebrow">Помилка 404</span>
        <p className="notfound-code" aria-hidden="true">
          404
        </p>
        <h1 className="notfound-title">Ця сторінка зійшла зі сцени.</h1>
        <p className="notfound-text">
          Можливо, її перенесли, видалили або вона ніколи не існувала. Повернімося до колекції — там
          точно є щось варте уваги.
        </p>
        <Link href="/catalog" className="btn-primary">
          Повернутися до колекції
        </Link>
      </div>
      <div className="notfound-vinyl" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
