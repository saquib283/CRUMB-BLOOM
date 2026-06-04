"use client";

import {
  ArrowRight,
  CakeSlice,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  tag: string;
  image: string;
  color: string;
};

type CartItem = Product & {
  quantity: number;
};

const products: Product[] = [
  {
    id: "rose-croissant",
    name: "Rose Almond Croissant",
    description: "Laminated butter pastry, rose frangipane, toasted almond.",
    price: 7,
    tag: "Morning hero",
    image: "/images/product_croissant.png",
    color: "#ffe0e6",
  },
  {
    id: "berry-tart",
    name: "Market Berry Tart",
    description: "Vanilla custard, crisp shell, seasonal berries, basil sugar.",
    price: 12,
    tag: "Client favorite",
    image: "/images/product_lemon_tart.png",
    color: "#ffd6e3",
  },
  {
    id: "seeded-sourdough",
    name: "Seeded Sourdough",
    description: "Long-fermented loaf with millet, sesame, flax, and rye.",
    price: 10,
    tag: "Fresh daily",
    image: "/images/product_sourdough.png",
    color: "#e8f2da",
  },
  {
    id: "chocolate-layer",
    name: "Velvet Layer Cake",
    description: "Cocoa sponge, ganache, salted cream, black cherry finish.",
    price: 28,
    tag: "Celebration",
    image: "/images/product_opera_cake.png",
    color: "#fde5c8",
  },
  {
    id: "pistachio-macaron",
    name: "Pistachio Macaron Box",
    description: "Eight filled shells with pistachio praline and lemon zest.",
    price: 18,
    tag: "Gift ready",
    image: "/images/product_macaron.png",
    color: "#d9f0de",
  },
  {
    id: "citrus-brioche",
    name: "Citrus Brioche Bun",
    description: "Cloud-soft brioche, orange blossom glaze, pearl sugar.",
    price: 6,
    tag: "Limited bake",
    image: "/images/product_cinnamon_babka.png",
    color: "#fff0b8",
  },
];

const services = [
  {
    title: "Custom Cakes",
    copy: "Editorial cakes for birthdays, launches, weddings, and brand moments.",
    meta: "Consultation + tasting",
    image: "/images/product_mille_feuille.png",
  },
  {
    title: "Event Tables",
    copy: "A complete dessert table with tarts, cakes, cookies, and plated pastries.",
    meta: "20 to 250 guests",
    image: "/images/product_eclair.png",
  },
  {
    title: "Wholesale Bakes",
    copy: "Consistent morning deliveries for cafes, studios, and boutique hotels.",
    meta: "Weekly menus",
    image: "/images/product_baguette.png",
  },
];

function currency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function BakeryExperience() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.dataset.revealed = "true";
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.16 },
    );

    reveals.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handlePointer = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

      hero.style.setProperty("--hero-x", `${x * 18}px`);
      hero.style.setProperty("--hero-y", `${y * 12}px`);
      hero.style.setProperty("--hero-tilt-x", `${y * -2.4}deg`);
      hero.style.setProperty("--hero-tilt-y", `${x * 3.2}deg`);
    };

    const resetPointer = () => {
      hero.style.setProperty("--hero-x", "0px");
      hero.style.setProperty("--hero-y", "0px");
      hero.style.setProperty("--hero-tilt-x", "0deg");
      hero.style.setProperty("--hero-tilt-y", "0deg");
    };

    hero.addEventListener("pointermove", handlePointer);
    hero.addEventListener("pointerleave", resetPointer);

    return () => {
      hero.removeEventListener("pointermove", handlePointer);
      hero.removeEventListener("pointerleave", resetPointer);
    };
  }, []);

  const categories = useMemo(() => ["All", ...products.map((product) => product.tag)], []);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") return products;
    return products.filter((product) => product.tag === activeFilter);
  }, [activeFilter]);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id: string) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Crumb and Bloom home">
          <span className="brand-mark">
            <CakeSlice size={18} strokeWidth={2.2} />
          </span>
          <span>Crumb & Bloom</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#menu">Menu</a>
          <a href="#services">Services</a>
          <a href="#studio">Studio</a>
        </nav>

        <button className="cart-trigger" type="button" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={19} />
          <span>Cart</span>
          <strong>{itemCount}</strong>
        </button>
      </header>

      <section className="hero" id="top" ref={heroRef}>
        <div className="hero-bg" />
        <div className="hero-veils" />
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={15} />
            Open daily from 6am
          </span>
          <h1>Crumb & Bloom</h1>
          <p>
            A modern neighborhood bakery for laminated pastries, custom cakes,
            and event-ready dessert tables with a soft editorial finish.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#menu">
              Explore bakes
              <ArrowRight size={18} />
            </a>
            <a className="secondary-action" href="#services">
              View services
            </a>
          </div>
          <dl className="hero-stats" aria-label="Bakery highlights">
            <div>
              <dt>42</dt>
              <dd>weekly specials</dd>
            </div>
            <div>
              <dt>6am</dt>
              <dd>first bake</dd>
            </div>
            <div>
              <dt>24h</dt>
              <dd>cake inquiry reply</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual" aria-label="Croissant, berry tart, and pistachio macaron">
          <div className="hero-image-card">
            <img
              src="/images/hero_bakery.png"
              alt="Realistic croissant, berry tart, and pistachio macaron on a marble bakery counter"
            />
          </div>
          <div className="hero-note top-note" aria-hidden="true">
            <span>Laminated</span>
            <strong>48 layers</strong>
          </div>
          <div className="hero-note bottom-note" aria-hidden="true">
            <span>Today</span>
            <strong>Fresh counter</strong>
          </div>
          <span className="crumb-dot dot-one" aria-hidden="true" />
          <span className="crumb-dot dot-two" aria-hidden="true" />
          <span className="crumb-dot dot-three" aria-hidden="true" />
        </div>

        <div className="hero-ribbon" aria-hidden="true">
          <span>Pastries</span>
          <span>Cakes</span>
          <span>Wholesale</span>
          <span>Events</span>
        </div>
      </section>

      <section className="intro-strip" aria-label="Bakery positioning">
        <p>
          Small-batch breads, jewel-toned tarts, and celebration cakes made for
          slow mornings, beautiful tables, and last-minute cravings.
        </p>
        <span>Counter pickup. Events. Wholesale.</span>
      </section>

      <section className="section menu-section" id="menu">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">Signature bakes</span>
          <h2>Fresh work, styled like a lookbook.</h2>
          <p>
            A seasonal counter of buttery layers, custard-filled shells, and
            slow-fermented loaves baked before the city fully wakes up.
          </p>
        </div>

        <div className="filter-row" aria-label="Filter products" data-reveal>
          {categories.map((category) => (
            <button
              className={activeFilter === category ? "active" : ""}
              key={category}
              type="button"
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <article
              className="product-card"
              data-reveal
              key={product.id}
              style={
                {
                  "--accent": product.color,
                  "--delay": `${index * 70}ms`,
                } as React.CSSProperties
              }
            >
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} />
                <span>{product.tag}</span>
              </div>
              <div className="product-body">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
                <div className="product-foot">
                  <strong>{currency(product.price)}</strong>
                  <button
                    aria-label={`Add ${product.name} to cart`}
                    className="icon-action"
                    type="button"
                    onClick={() => addToCart(product)}
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="showcase-band" id="studio">
        <div className="showcase-media" data-reveal>
          <img
            src="/images/hero_bakery.png"
            alt="Bakery counter with pastries and cakes"
          />
        </div>
        <div className="showcase-copy" data-reveal>
          <span className="eyebrow">Inside the studio</span>
          <h2>Quiet luxury for a daily bakery ritual.</h2>
          <p>
            Every morning starts with folded dough, hand-finished cakes, and a
            counter reset that feels calm, generous, and just a little cinematic.
          </p>
          <div className="studio-points">
            <span>Same-day pastry counter</span>
            <span>Seasonal cake menu</span>
            <span>Counter pickup basket</span>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">Services</span>
          <h2>Built for the work bakeries actually sell.</h2>
          <p>
            From intimate birthdays to boutique hotel pastry programs, the bakery
            team keeps the menu precise and the presentation quietly memorable.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <article
              className="service-card"
              data-reveal
              key={service.title}
              style={{ "--delay": `${index * 90}ms` } as React.CSSProperties}
            >
              <img src={service.image} alt={service.title} />
              <div>
                <span>{service.meta}</span>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-panel" data-reveal>
        <div>
          <span className="eyebrow">Today at the counter</span>
          <h2>Pick a few favorites and bring the softest part of the morning home.</h2>
        </div>
        <a className="primary-action" href="#menu">
          Build an order
          <ArrowRight size={18} />
        </a>
      </section>

      <footer className="footer">
        <span>Crumb & Bloom</span>
        <span>Fresh pastry, cakes, and events</span>
      </footer>

      <div
        className={`cart-scrim ${cartOpen ? "open" : ""}`}
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />
      <aside className={`cart-drawer ${cartOpen ? "open" : ""}`} aria-label="Cart">
        <div className="cart-head">
          <div>
            <span className="eyebrow">Order basket</span>
            <h2>Your cart</h2>
          </div>
          <button className="icon-action ghost" type="button" onClick={() => setCartOpen(false)}>
            <X size={19} />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={34} />
              <p>Add a few signature bakes to start your basket.</p>
            </div>
          ) : (
            cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt="" />
                <div>
                  <h3>{item.name}</h3>
                  <span>{currency(item.price)}</span>
                  <div className="quantity-row">
                    <button
                      aria-label={`Decrease ${item.name}`}
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <strong>{item.quantity}</strong>
                    <button
                      aria-label={`Increase ${item.name}`}
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      aria-label={`Remove ${item.name}`}
                      className="remove"
                      type="button"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        <div className="cart-summary">
          <div>
            <span>Subtotal</span>
            <strong>{currency(total)}</strong>
          </div>
          <button className="primary-action full" disabled={cart.length === 0} type="button">
            Review order
            <ArrowRight size={18} />
          </button>
        </div>
      </aside>
    </main>
  );
}
