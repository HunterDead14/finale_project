import { useLocation } from 'react-router-dom';

export function PageTransition({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="page-transition" key={pathname}>
      {children}
    </div>
  );
}
