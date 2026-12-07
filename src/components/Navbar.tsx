import { useEffect, useState } from 'react';
import { CornerUpLeft, Menu, Search, ShoppingBag, X } from 'lucide-react';

const avatarUrl = 'https://polo-pecan-73837341.figma.site/_assets/v11/ca8093996e970200cbcf8bde8744175e52da5a79.png';

const links = [
  { label: 'О бренде', href: '#about' },
  { label: 'Продукты', href: '#products' },
  { label: 'Акции', href: '#promotions' },
  { label: 'Контакты', href: '#contacts' },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <a className="brand-mark" href="#top" aria-label="TerraElix — на главную">
        TerraElix
      </a>

      <nav className="desktop-nav" aria-label="Основная навигация">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <div className="desktop-actions" aria-label="Быстрые действия">
          <a href="#products" aria-label="Перейти к каталогу"><Search /></a>
          <a href="#products" aria-label="Перейти к корзине"><ShoppingBag /></a>
          <a href="#top" aria-label="Вернуться в начало"><CornerUpLeft /></a>
        </div>
        <button className="menu-toggle" type="button" aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMenuOpen((open) => !open)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
        <img className="user-avatar" src={avatarUrl} alt="Профиль пользователя" onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }} />
      </div>

      <div id="mobile-navigation" className={`mobile-menu ${isMenuOpen ? 'mobile-menu--open' : ''}`} aria-hidden={!isMenuOpen}>
        <nav aria-label="Мобильная навигация" aria-hidden={!isMenuOpen}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
