import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CASHBACK_RATE, MAX_BONUS_SHARE, useLoyaltyStore } from '../store/loyaltyStore';
import { formatPrice } from '../utils/format';

const CASHBACK_PERCENT = Math.round(CASHBACK_RATE * 100);
const MAX_BONUS_PERCENT = Math.round(MAX_BONUS_SHARE * 100);

export default function LoyaltyPage() {
  useDocumentTitle('N!KO Club');

  const balance = useLoyaltyStore((state) => state.balance);
  const totalEarned = useLoyaltyStore((state) => state.totalEarned);

  return (
    <div className="page-shell loyalty-page">
      <div className="page-head">
        <div>
          <span className="eyebrow">Програма лояльності</span>
          <h1 className="page-title">N!KO Club</h1>
        </div>
        <span className="page-count">Кешбек {CASHBACK_PERCENT}%</span>
      </div>

      <div className="loyalty-balance-grid">
        <article className="loyalty-balance-card">
          <span className="loyalty-balance-label">Доступні бонуси</span>
          <strong className="loyalty-balance-value">{formatPrice(balance)}</strong>
          <p className="loyalty-balance-note">
            Ними можна оплатити до {MAX_BONUS_PERCENT}% наступного замовлення.
          </p>
        </article>

        <article className="loyalty-balance-card">
          <span className="loyalty-balance-label">Усього нараховано</span>
          <strong className="loyalty-balance-value">{formatPrice(totalEarned)}</strong>
          <p className="loyalty-balance-note">
            Бонуси зберігаються у цьому браузері й доступні після перезавантаження.
          </p>
        </article>
      </div>

      <section className="loyalty-rules" aria-labelledby="loyalty-rules-title">
        <div className="section-head">
          <span className="eyebrow">Як це працює</span>
          <h2 id="loyalty-rules-title" className="section-title">
            Три прості кроки
          </h2>
        </div>

        <div className="values-grid">
          <article className="value-card">
            <span className="value-index">01</span>
            <h3>Оформлюйте замовлення</h3>
            <p>
              Підтвердьте замовлення на сторінці оформлення. Після успішної відповіді сервера бонуси
              нараховуються автоматично.
            </p>
          </article>
          <article className="value-card">
            <span className="value-index">02</span>
            <h3>Отримуйте {CASHBACK_PERCENT}% кешбеку</h3>
            <p>
              Від сплаченої суми замовлення нараховується {CASHBACK_PERCENT}% бонусами. Один бонус
              дорівнює одній гривні.
            </p>
          </article>
          <article className="value-card">
            <span className="value-index">03</span>
            <h3>Списуйте до {MAX_BONUS_PERCENT}%</h3>
            <p>
              На сторінці оформлення можна використати бонуси для знижки. Максимум —{' '}
              {MAX_BONUS_PERCENT}% від суми кошика.
            </p>
          </article>
        </div>
      </section>

      <div className="loyalty-actions">
        <Link to="/catalog" className="btn-primary">
          До колекції
        </Link>
        <Link to="/cart" className="btn-secondary">
          Перейти до кошика
        </Link>
      </div>
    </div>
  );
}
