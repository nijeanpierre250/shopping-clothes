import { useEffect, useMemo, useRef, useState } from "react";
import flowerMark from "../../assets/SF.png";
import Header from "../Header";

const fashionImage = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;

const products = [
  {
    id: "after-hours",
    name: "The Modern Tailored Set",
    description: "Black · Men's wear",
    category: "Men's Wear",
    price: 185000,
    image: fashionImage("photo-1529139574466-a303027c1d8b"),
    imageAlt: "Fashion model in a contemporary tailored outfit",
    badge: "THE EDIT",
  },
  {
    id: "weekend-puffer",
    name: "City Lights Jacket",
    description: "Black · Outerwear",
    category: "Men's Wear",
    price: 220000,
    image: fashionImage("photo-1551028719-00167b16eac5"),
    imageAlt: "Black leather jacket styled for a city look",
    badge: "BESTSELLER",
  },
  {
    id: "city-leather",
    name: "Everyday Essentials",
    description: "Neutral · Men's wear",
    category: "Men's Wear",
    price: 98000,
    image: fashionImage("photo-1523398002811-999ca8dec234"),
    imageAlt: "Modern casual menswear collection",
    badge: "NEW",
  },
  {
    id: "botanical-set",
    name: "Soft Form Co-ord",
    description: "Earth tones · Women's wear",
    category: "Women's Wear",
    price: 160000,
    image: fashionImage("photo-1539109136881-3be0616acf4b"),
    imageAlt: "Woman wearing a polished contemporary outfit",
    badge: "JUST IN",
  },
  {
    id: "weekend-denim",
    name: "Weekend Denim",
    description: "Classic blue · Women's wear",
    category: "Women's Wear",
    price: 125000,
    image: fashionImage("photo-1543076447-215ad9ba6923"),
    imageAlt: "Woman styling a relaxed denim outfit",
    badge: "",
  },
  {
    id: "city-dress",
    name: "The City Dress",
    description: "Black · Women's wear",
    category: "Women's Wear",
    price: 145000,
    image: fashionImage("photo-1515886657613-9f3515b0c78f"),
    imageAlt: "Model in a confident street-style fashion look",
    badge: "BESTSELLER",
  },
  {
    id: "red-runner",
    name: "Redline Runner",
    description: "Varsity red · Sneakers",
    category: "Sneakers",
    price: 185000,
    image: fashionImage("photo-1542291026-7eec264c27ff"),
    imageAlt: "Bright red performance sneaker photographed on a clean backdrop",
    badge: "JUST DROPPED",
  },
  {
    id: "blue-sneakers",
    name: "Velocity Runner",
    description: "Black / Racer Blue · Sneakers",
    category: "Sneakers",
    price: 145000,
    image: fashionImage("photo-1552346154-21d32810aba3"),
    imageAlt: "Modern athletic sneakers in a studio setting",
    badge: "BESTSELLER",
    sale: true,
  },
  {
    id: "navy-sneakers",
    name: "Everyday Low",
    description: "Sail / Midnight Navy · Sneakers",
    category: "Sneakers",
    price: 98000,
    image: fashionImage("photo-1600185365483-26d7a4cc7519"),
    imageAlt: "Neutral-toned lifestyle sneaker",
    badge: "",
    sale: true,
  },
  {
    id: "street-high-top",
    name: "Street High-Top",
    description: "White / Heritage · Sneakers",
    category: "Sneakers",
    price: 155000,
    image: fashionImage("photo-1608231387042-66d1773070a5"),
    imageAlt: "High-top streetwear sneakers",
    badge: "NEW",
  },
  {
    id: "weekender-sneaker",
    name: "Weekender Knit",
    description: "Cream / Sand · Sneakers",
    category: "Sneakers",
    price: 112000,
    image: fashionImage("photo-1495555961986-6d4c1ecb7be3"),
    imageAlt: "Minimal cream-colored everyday sneakers",
    badge: "",
    sale: true,
  },
  {
    id: "canvas-low",
    name: "Canvas Low",
    description: "White / Natural · Sneakers",
    category: "Sneakers",
    price: 85000,
    image: fashionImage("photo-1525966222134-fcfa99b8ae77"),
    imageAlt: "Classic white canvas low-top shoes",
    badge: "",
  },
];

const categories = ["All", "Women's Wear", "Men's Wear", "Sneakers", "Sale"];
const apparelSizes = ["S", "M", "L", "XL", "XXL"];
const shoeSizes = ["39", "40", "41", "42", "43", "44"];
const colors = [
  { name: "Sand", value: "#bd9b78" },
  { name: "Black", value: "#171717" },
  { name: "Red", value: "#b82027" },
  { name: "Slate", value: "#727579" },
];

function formatPrice(price) {
  return `RWF ${price.toLocaleString("en-RW")}`;
}

export default function Home() {
  const [bag, setBag] = useState([]);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedShoeSizes, setSelectedShoeSizes] = useState(
    Object.fromEntries(products.filter((product) => product.category === "Sneakers").map((product) => [product.id, "42"])),
  );
  const [activeColor, setActiveColor] = useState("Black");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        (activeCategory === "Sale" ? product.sale : product.category === activeCategory);
      const matchesSearch =
        !query || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const itemCount = bag.reduce((total, item) => total + item.quantity, 0);
  const subtotal = bag.reduce((total, item) => total + item.price * item.quantity, 0);
  const wishlistProducts = products.filter((product) => favorites.includes(product.id));

  function showToast(message) {
    window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  }

  function addToBag(product) {
    const size = product.category === "Sneakers" ? selectedShoeSizes[product.id] : selectedSize;
    const color = product.category === "Sneakers"
      ? product.description.split(" · ")[0]
      : colors.find((item) => item.name === activeColor)?.name ?? activeColor;
    setBag((currentBag) => {
      const existing = currentBag.find((item) => item.id === product.id && item.size === size && item.color === color);
      if (existing) {
        return currentBag.map((item) =>
          item.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...currentBag, { ...product, size, color, quantity: 1 }];
    });
    showToast(`${product.name} · ${size} added to your bag`);
  }

  function updateQuantity(productId, size, color, change) {
    setBag((currentBag) =>
      currentBag
        .map((item) =>
          item.id === productId && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function toggleFavorite(product) {
    const isFavorite = favorites.includes(product.id);
    setFavorites((current) =>
      isFavorite ? current.filter((id) => id !== product.id) : [...current, product.id],
    );
    showToast(isFavorite ? "Removed from your wishlist" : "Saved to your wishlist");
  }

  function closeCart() {
    setCartOpen(false);
  }

  function openCart() {
    setWishlistOpen(false);
    setCartOpen(true);
  }

  function openWishlist() {
    setCartOpen(false);
    setWishlistOpen(true);
  }

  return (
    <>
      <Header
        cartCount={itemCount}
        onOpenCart={openCart}
        wishlistCount={wishlistProducts.length}
        onOpenWishlist={openWishlist}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCategoryChange={setActiveCategory}
      />
      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Kigali, Rwanda · Est. © {new Date().getFullYear()}</p>
            <h1>RUT<br /><span>BRAND</span></h1>
            <p className="hero-description">
              Everyday essentials, standout sneakers, and considered pieces. Discover the new season of <strong>Rut Brand</strong>, inspired by Kigali and made to move with you.
            </p>
            <a className="button button-gold" href="#collections">Shop now <span aria-hidden="true">→</span></a>
          </div>

          <div className="hero-portrait">
            <div className="portrait-shape" />
            <img src={fashionImage("photo-1529139574466-a303027c1d8b")} alt="Model in a red top and black streetwear jacket" fetchPriority="high" />
            <span className="portrait-caption">THE CITY UNIFORM · 01</span>
          </div>

          <a className="hero-order" href="#collections">
            <span>ORDER<br />NOW</span>
            <svg viewBox="0 0 170 30" aria-hidden="true"><path d="M5 22C43 5 102 2 165 12" /></svg>
            <small>SHOP THE NEW EDIT <span aria-hidden="true">↗</span></small>
          </a>
          <span className="hero-mark" aria-hidden="true">R / B</span>
        </section>

        <section className="collection-section" id="collections">
          <div className="collection-heading">
            <span className="heading-rule" />
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> THE RUT BRAND EDIT</p>
              <h2>THE COLLECTION</h2>
              <p>GOOD STYLE. EVERY DAY.</p>
            </div>
            <span className="heading-rule" />
            <img className="collection-flower" src={flowerMark} alt="SF flower emblem" loading="lazy" />
          </div>

          <div className="collection-toolbar">
            <div className="style-chooser">
              <div className="chooser-row">
                <span className="chooser-label">Size</span>
                <div className="size-options" role="group" aria-label="Choose your clothing size">
                  {apparelSizes.map((size) => (
                    <button
                      className={selectedSize === size ? "size-button selected" : "size-button"}
                      key={size}
                      type="button"
                      aria-pressed={selectedSize === size}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div className="chooser-row">
                <span className="chooser-label">Colors</span>
                <div className="color-options" role="group" aria-label="Choose a color">
                  {colors.map((color) => (
                    <button
                      className={activeColor === color.name ? "color-swatch selected" : "color-swatch"}
                      key={color.name}
                      type="button"
                      aria-label={color.name}
                      aria-pressed={activeColor === color.name}
                      title={color.name}
                      style={{ "--swatch-color": color.value }}
                      onClick={() => setActiveColor(color.name)}
                    />
                  ))}
                </div>
              </div>
              <p className="chooser-note">The details make it yours.</p>
            </div>

            <div className="category-gallery" aria-label="Shop our collections">
              <a className="category-card category-card-gold" href="#products" onClick={() => setActiveCategory("Men's Wear")}>
                <img src={fashionImage("photo-1523398002811-999ca8dec234")} alt="Modern menswear collection" loading="lazy" />
                <span className="category-card-label"><small>01 · THE STATEMENT</small><strong>Men&apos;s edit <span>↗</span></strong></span>
              </a>
              <a className="category-card category-card-puffer" href="#products" onClick={() => setActiveCategory("Men's Wear")}>
                <img src={fashionImage("photo-1551028719-00167b16eac5")} alt="Black leather jacket styled for the city" loading="lazy" />
                <span className="category-card-label"><small>02 · OUTERWEAR</small><strong>Layer up <span>↗</span></strong></span>
              </a>
              <a className="category-card category-card-floral" href="#products" onClick={() => setActiveCategory("Women's Wear")}>
                <img src={fashionImage("photo-1539109136881-3be0616acf4b")} alt="Contemporary women's fashion look" loading="lazy" />
                <span className="category-card-label"><small>03 · THE EVERYDAY</small><strong>Women&apos;s edit <span>↗</span></strong></span>
              </a>
            </div>
          </div>
        </section>

        <section className="shop-section" id="products">
          <div className="shop-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> FIND YOUR FIT</p>
              <h2>Find your<br /><span>next favourite.</span></h2>
            </div>
            <div className="catalog-tools">
              <div className="category-filters" role="group" aria-label="Filter products by category">
                {categories.map((category) => (
                  <button
                    className={activeCategory === category ? "filter-button active" : "filter-button"}
                    key={category}
                    type="button"
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <span className="product-count">{visibleProducts.length} pieces</span>
            </div>
          </div>

          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product) => {
                const isShoe = product.category === "Sneakers";
                const isFavorite = favorites.includes(product.id);
                return (
                  <article className={`product-card${isShoe ? " shoe-card" : ""}`} key={product.id}>
                    <div className="product-image">
                      <img src={product.image} alt={product.imageAlt} loading="lazy" />
                      {product.badge && <span className="product-badge">{product.badge}</span>}
                      <button
                        className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
                        type="button"
                        aria-label={isFavorite ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                        aria-pressed={isFavorite}
                        onClick={() => toggleFavorite(product)}
                      >
                        {isFavorite ? "♥" : "♡"}
                      </button>
                      <button className="quick-add" type="button" onClick={() => addToBag(product)}>
                        Add to bag <span aria-hidden="true">＋</span>
                      </button>
                    </div>
                    <div className="product-info">
                      <div><p className="product-category">{product.category.toUpperCase()}</p><h3>{product.name}</h3><p className="product-description">{product.description}</p></div>
                      <span className="product-price">{formatPrice(product.price)}</span>
                    </div>
                    {isShoe && (
                      <label className="shoe-size-select">
                        <span>EU size</span>
                        <select
                          value={selectedShoeSizes[product.id]}
                          aria-label={`Size for ${product.name}`}
                          onChange={(event) => setSelectedShoeSizes((current) => ({ ...current, [product.id]: event.target.value }))}
                        >
                          {shoeSizes.map((size) => <option key={size} value={size}>{size}</option>)}
                        </select>
                      </label>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-search">
              <p>No pieces found for “{searchQuery}”. Try another search.</p>
              <button type="button" onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}>View all collections</button>
            </div>
          )}
        </section>

        <section className="benefits" id="discover" aria-label="The Rut Brand difference">
          <div className="benefit"><span className="benefit-icon" aria-hidden="true">◇</span><div><h3>Premium quality</h3><p>Made with care, worn with confidence.</p></div></div>
          <div className="benefit"><span className="benefit-icon" aria-hidden="true">♧</span><div><h3>A trusted brand</h3><p>Good people. Considered pieces.</p></div></div>
          <div className="benefit"><span className="benefit-icon" aria-hidden="true">➜</span><div><h3>Fast delivery</h3><p>Free shipping in Rwanda.</p></div></div>
          <div className="benefit"><span className="benefit-icon" aria-hidden="true">☏</span><div><h3>Here to help</h3><p>Thoughtful service, every time.</p></div></div>
        </section>

        <footer className="site-footer">
          <a className="footer-wordmark" href="#home">RUT BRAND<span>®</span></a>
          <p>STYLE <i>·</i> CULTURE <i>·</i> IDENTITY</p>
          <a className="back-top" href="#home">Back to top ↑</a>
        </footer>
      </main>

      {cartOpen && (
        <div className="cart-layer">
          <button className="drawer-backdrop" type="button" aria-label="Close shopping bag" onClick={closeCart} />
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="drawer-heading">
              <div><p className="eyebrow"><span className="eyebrow-line" /> YOUR SELECTION</p><h2 id="cart-title">Shopping bag <span>({itemCount})</span></h2></div>
              <button className="drawer-close" type="button" aria-label="Close shopping bag" onClick={closeCart}>×</button>
            </div>
            {bag.length ? (
              <>
                <div className="cart-items">
                  {bag.map((item) => (
                    <article className="cart-item" key={`${item.id}-${item.size}-${item.color}`}>
                      <img src={item.image} alt={item.imageAlt} />
                      <div className="cart-item-details">
                        <h3>{item.name}</h3>
                        <p>{item.color} · Size {item.size}</p>
                        <div className="quantity-control" aria-label={`Quantity of ${item.name}`}>
                          <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => updateQuantity(item.id, item.size, item.color, -1)}>−</button>
                          <span>{item.quantity}</span>
                          <button type="button" aria-label={`Add one ${item.name}`} onClick={() => updateQuantity(item.id, item.size, item.color, 1)}>＋</button>
                        </div>
                      </div>
                      <span className="cart-item-price">{formatPrice(item.price * item.quantity)}</span>
                    </article>
                  ))}
                </div>
                <div className="cart-summary">
                  <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
                  <p>Delivery and payment options will be available at checkout.</p>
                  <button className="button button-gold checkout-button" type="button" onClick={() => showToast("Checkout is coming soon — we’re getting things ready!")}>Continue to checkout <span aria-hidden="true">→</span></button>
                </div>
              </>
            ) : (
              <div className="cart-empty">
                <span aria-hidden="true">◇</span><h3>Your bag is waiting.</h3><p>Explore the latest Rut Brand collection.</p>
                <button className="button button-gold" type="button" onClick={closeCart}>Explore the edit <span aria-hidden="true">→</span></button>
              </div>
            )}
          </aside>
        </div>
      )}
      {wishlistOpen && (
        <div className="cart-layer">
          <button className="drawer-backdrop" type="button" aria-label="Close wishlist" onClick={() => setWishlistOpen(false)} />
          <aside className="cart-drawer wishlist-drawer" role="dialog" aria-modal="true" aria-labelledby="wishlist-title">
            <div className="drawer-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> THE PIECES YOU LOVE</p>
                <h2 id="wishlist-title">Wishlist <span>({wishlistProducts.length})</span></h2>
              </div>
              <button className="drawer-close" type="button" aria-label="Close wishlist" onClick={() => setWishlistOpen(false)}>×</button>
            </div>
            {wishlistProducts.length ? (
              <div className="wishlist-items">
                {wishlistProducts.map((product) => (
                  <article className="wishlist-item" key={product.id}>
                    <img src={product.image} alt={product.imageAlt} />
                    <div className="wishlist-item-details">
                      <p className="product-category">{product.category.toUpperCase()}</p>
                      <h3>{product.name}</h3>
                      <span>{formatPrice(product.price)}</span>
                      <button className="wishlist-add" type="button" onClick={() => addToBag(product)}>
                        Add to bag <span aria-hidden="true">→</span>
                      </button>
                    </div>
                    <button
                      className="wishlist-remove"
                      type="button"
                      aria-label={`Remove ${product.name} from wishlist`}
                      onClick={() => toggleFavorite(product)}
                    >
                      ♥
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="wishlist-empty">
                <span aria-hidden="true">♡</span>
                <h3>Your next favourite belongs here.</h3>
                <p>Save the pieces you love with the heart button.</p>
                <button className="button button-gold" type="button" onClick={() => setWishlistOpen(false)}>
                  Explore the collection <span aria-hidden="true">→</span>
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
