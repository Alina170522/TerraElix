import { useEffect, useState } from "react";
import { Menu, Minus, Plus, ShoppingBag, X } from "lucide-react";

type Category = "all" | "capsules" | "tablets" | "powders";
const PRODUCT_PRICE = 30;

const categories: { id: Category; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "capsules", label: "Капсулы" },
  { id: "tablets", label: "Таблетки" },
  { id: "powders", label: "Функциональные порошки" },
];

function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<Category>("capsules");
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(() => {
    try {
      return Number(window.localStorage.getItem("terraelix-cart-count")) || 0;
    } catch {
      return 0;
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const hasProducts = activeCategory === "all" || activeCategory === "capsules";

  useEffect(() => {
    try {
      window.localStorage.setItem("terraelix-cart-count", String(cartCount));
    } catch {
      /* Storage may be disabled. */
    }
  }, [cartCount]);
  const addToCart = () => {
    setCartCount((count) => count + quantity);
    setAdded(true);
    setCartOpen(true);
  };

  return (
    <section
      className="product-catalog"
      id="products"
      aria-labelledby="catalog-title"
    >
      <div className="catalog-topbar">
        <button
          className="catalog-icon-button catalog-menu-button"
          type="button"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <a className="catalog-brand" href="#top">
          TerraElix
        </a>
        <button
          className="catalog-icon-button catalog-cart-button"
          type="button"
          aria-label={`Корзина, товаров: ${cartCount}`}
          aria-expanded={cartOpen}
          onClick={() => setCartOpen((open) => !open)}
        >
          <ShoppingBag />
          <span className="cart-count">{cartCount}</span>
        </button>
        {menuOpen && (
          <nav className="catalog-menu" aria-label="Навигация по сайту">
            <a href="#top" onClick={() => setMenuOpen(false)}>
              Главная
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              О бренде
            </a>
            <a href="#products" onClick={() => setMenuOpen(false)}>
              Продукты
            </a>
            <a href="#contacts" onClick={() => setMenuOpen(false)}>
              Контакты
            </a>
          </nav>
        )}
        {cartOpen && (
          <div
            className="catalog-cart-popover"
            role="dialog"
            aria-label="Корзина"
          >
            <button
              className="cart-popover-close"
              type="button"
              aria-label="Закрыть корзину"
              onClick={() => setCartOpen(false)}
            >
              <X />
            </button>
            <strong>Корзина</strong>
            {cartCount > 0 ? (
              <>
                <p>Herbix 60 · {cartCount} шт.</p>
                <strong className="cart-total">
                  Итого: ${(cartCount * PRODUCT_PRICE).toFixed(2)}
                </strong>
                <button
                  className="cart-clear"
                  type="button"
                  onClick={() => {
                    setCartCount(0);
                    setAdded(false);
                  }}
                >
                  Очистить корзину
                </button>
              </>
            ) : (
              <p>Пока ничего нет</p>
            )}
            <span>Демонстрационный режим — заказ и оплата не подключены.</span>
          </div>
        )}
      </div>
      <div className="catalog-content">
        <div className="catalog-heading-row">
          <div>
            <p className="catalog-eyebrow">TERRAELIX / КАТАЛОГ</p>
            <h2 id="catalog-title">Добавки</h2>
          </div>
          <p className="catalog-intro">
            Выберите продукт для ежедневного ухода за собой.
          </p>
        </div>
        <div
          className="catalog-categories"
          role="tablist"
          aria-label="Категории товаров"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={
                activeCategory === category.id
                  ? "catalog-category catalog-category--active"
                  : "catalog-category"
              }
              onClick={() => {
                setActiveCategory(category.id);
                setAdded(false);
              }}
            >
              {category.label}
            </button>
          ))}
        </div>
        {hasProducts ? (
          <article className="catalog-product">
            <div
              className="catalog-gallery"
              role="group"
              aria-label="Три продукта TerraElix"
            >
              <img
                className="catalog-products-image"
                src={`${import.meta.env.BASE_URL}products/terraelix-three-jars.png`}
                alt="Три прозрачные банки TerraElix с зелёными, голубыми и розовыми капсулами"
              />
            </div>
            <div className="catalog-product-info">
              <div className="catalog-product-title">
                <div>
                  <p className="catalog-product-type">КАПСУЛЫ / 60 ШТ.</p>
                  <h3>Herbix 60</h3>
                  <p className="catalog-product-description">
                    Витаминный комплекс
                  </p>
                  <p className="catalog-product-dose">250 мг</p>
                </div>
                <span className="catalog-product-index">01 / 01</span>
              </div>
              <div className="catalog-purchase-row">
                <strong className="catalog-price">$30.00</strong>
                <div
                  className="quantity-control"
                  aria-label="Количество товара"
                >
                  <button
                    type="button"
                    aria-label="Уменьшить количество"
                    onClick={() =>
                      setQuantity((value) => Math.max(1, value - 1))
                    }
                  >
                    <Minus />
                  </button>
                  <output aria-live="polite">{quantity}</output>
                  <button
                    type="button"
                    aria-label="Увеличить количество"
                    onClick={() =>
                      setQuantity((value) => Math.min(99, value + 1))
                    }
                  >
                    <Plus />
                  </button>
                </div>
              </div>
              <button
                className="catalog-buy-button"
                type="button"
                onClick={addToCart}
              >
                {added ? "Добавлено в корзину" : "Купить сейчас"}
                <span>{added ? `(${cartCount})` : "↗"}</span>
              </button>
              <p className="catalog-demo-note">
                Демонстрационный каталог. Оплата и оформление заказа не
                подключены.
              </p>
            </div>
          </article>
        ) : (
          <div className="catalog-empty-state">
            <span>Скоро</span>
            <h3>В этой категории пока нет товаров</h3>
            <p>Посмотрите доступные продукты в разделе «Капсулы».</p>
            <button type="button" onClick={() => setActiveCategory("capsules")}>
              Перейти к капсулам
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
export default ProductCatalog;
