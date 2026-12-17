import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Сторінку не знайдено');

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
        <Link to="/catalog" className="btn-primary">
          Повернутися до колекції
        </Link>
      </div>
      <div className="notfound-vinyl" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
