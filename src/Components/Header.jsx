import { useState } from "react";

const links = [
  { label: "Women's wear", href: "#collections", category: "Women's Wear" },
  { label: "Men's wear", href: "#collections", category: "Men's Wear" },
  { label: "Sale", href: "#products", category: "Sale" },
  { label: "Discover", href: "#discover", category: "All" },
];

export default function Header({
  cartCount,
  onOpenCart,
  wishlistCount,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  onCategoryChange,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  function chooseCategory(category) {
    onCategoryChange(category);
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="service-bar" aria-label="Customer service information">
        <div className="service-item"><span aria-hidden="true">▰</span> Free shipping in Rwanda</div>
        <span className="service-divider" />
        <div className="service-item"><span aria-hidden="true">◆</span> Secure payment</div>
        <span className="service-divider" />
        <div className="service-item"><span aria-hidden="true">☏</span> 24/7 support</div>
      </div>
      <div className="nav-wrap">
        <a className="wordmark" href="#home" aria-label="Rut Brand home" onClick={() => setMenuOpen(false)}>
          <span className="wordmark-mark" aria-hidden="true">R<span>B</span></span>
          <span className="wordmark-name">RUT<br />BRAND</span>
        </a>

        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={() => chooseCategory(link.category)}>{link.label}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <form className="header-search" role="search" onSubmit={(event) => { event.preventDefault(); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>
            <label className="visually-hidden" htmlFor="header-search">Search the collection</label>
            <input id="header-search" type="search" placeholder="Search..." value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} />
            <button type="submit" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg></button>
          </form>
          <button
            className="mobile-search-toggle"
            type="button"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
          </button>
          <button className="wishlist-button" type="button" onClick={onOpenWishlist} aria-label={`Open wishlist, ${wishlistCount} saved items`} aria-haspopup="dialog">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg>
            <span className="wishlist-count">{wishlistCount}</span>
          </button>
          <button className="cart-button" type="button" onClick={onOpenCart} aria-label={`Open shopping bag, ${cartCount} items`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1.2 12H3.8L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
            <span className="cart-count">{cartCount}</span>
          </button>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span />
          </button>
        </div>
      </div>

      {searchOpen && (
        <form className="mobile-search-panel" role="search" onSubmit={(event) => { event.preventDefault(); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>
          <label className="visually-hidden" htmlFor="mobile-search">Search the collection</label>
          <input id="mobile-search" type="search" placeholder="Search the collection..." value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} autoFocus />
          <button type="submit">Search</button>
        </form>
      )}
    </header>
  );
}
