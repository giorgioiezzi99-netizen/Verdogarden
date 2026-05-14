import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Heart,
  Leaf,
  Mail,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Truck,
  X,
} from "lucide-react";

const navItems = ["Shop", "Products", "About", "Benefits"];

const products = [
  {
    title: "Herb Garden Kit",
    description: "Curated basil, rosemary, thyme and compostable seed pods.",
    price: "$49",
    image: "/assets/products/herb-garden-kit.png",
  },
  {
    title: "Indoor Tool Set",
    description: "Black steel essentials with warm oak handles.",
    price: "$39",
    image: "/assets/products/indoor-tool-set.png",
  },
  {
    title: "Smart Self-Watering Pot",
    description: "A ceramic planter that keeps roots perfectly hydrated.",
    price: "$89",
    image: "/assets/products/smart-pot.png",
  },
  {
    title: "Minimal Watering Can",
    description: "Balanced pour control in a sculptural olive finish.",
    price: "$34",
    image: "/assets/products/watering-can.png",
  },
  {
    title: "Elevated Planter",
    description: "A raised indoor planter for living rooms and sun corners.",
    price: "$64",
    image: "/assets/products/elevated-planter.png",
  },
  {
    title: "Organic Plant Food",
    description: "Gentle nutrient drops blended for herbs and houseplants.",
    price: "$24",
    image: "/assets/products/plant-food.png",
  },
  {
    title: "Balcony Planter Box",
    description: "Slim rail-ready container for compact outdoor rituals.",
    price: "$59",
    image: "/assets/products/balcony-planter.png",
  },
  {
    title: "Climbing Plant Trellis",
    description: "Natural wood support for vertical home greenery.",
    price: "$29",
    image: "/assets/products/climbing-trellis.png",
  },
];

const benefits = [
  {
    title: "Sustainable products",
    description: "Responsibly sourced materials, recyclable packaging, and fewer disposable routines.",
    icon: Leaf,
  },
  {
    title: "Fast shipping",
    description: "Essentials leave our studio quickly, protected in clean, compact packaging.",
    icon: Truck,
  },
  {
    title: "Beginner friendly",
    description: "Guided kits and simple tools make caring for plants feel natural from day one.",
    icon: Sprout,
  },
  {
    title: "Premium quality",
    description: "Durable finishes, balanced forms, and details designed to live beautifully at home.",
    icon: ShieldCheck,
  },
];

function FadeIn({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-forest/10 bg-ivory/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#top" className="flex items-center" aria-label="Verdeo home">
          <img className="h-10 w-auto sm:h-11" src="/assets/verdeo-logo.png" alt="Verdeo" />
        </a>

        <nav className="hidden items-center gap-9 text-sm font-medium text-ink/70 md:flex">
          {navItems.map((item) => (
            <a
              className="transition hover:text-forest"
              href={item === "About" ? "#about" : item === "Benefits" ? "#benefits" : "#products"}
              key={item}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="icon-button" aria-label="Search products">
            <Search size={18} strokeWidth={1.75} />
          </button>
          <button className="icon-button" aria-label="View wishlist">
            <Heart size={18} strokeWidth={1.75} />
          </button>
          <a className="icon-button bg-forest text-white hover:bg-forest/90" href="#products" aria-label="Shop">
            <ShoppingBag size={18} strokeWidth={1.75} />
          </a>
        </div>

        <button className="icon-button ml-auto md:hidden" onClick={() => setIsOpen((value) => !value)} aria-label="Open menu">
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isOpen ? (
        <motion.nav
          className="border-t border-forest/10 bg-ivory px-5 py-5 md:hidden"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24 }}
        >
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                className="rounded-lg px-2 py-3 text-base font-medium text-ink/75 transition hover:bg-white hover:text-forest"
                href={item === "About" ? "#about" : item === "Benefits" ? "#benefits" : "#products"}
                key={item}
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </motion.nav>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[92vh] overflow-hidden bg-ivory pt-20">
      <img
        className="absolute inset-0 h-full w-full object-cover object-[63%_center]"
        src="/assets/verdeo-hero.png"
        alt="Modern home filled with refined indoor greenery"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(250,247,241,0.98)_0%,rgba(250,247,241,0.9)_31%,rgba(250,247,241,0.42)_54%,rgba(250,247,241,0.06)_78%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ivory to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(92vh-5rem)] w-full max-w-7xl items-center px-5 py-20 sm:px-8 lg:px-10">
        <motion.div
          className="min-w-0 max-w-xl sm:max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="max-w-[9.8ch] font-display text-5xl leading-[0.98] text-forest sm:max-w-[11ch] sm:text-7xl lg:text-[6.9rem]">
            Bring Nature Into Your Home
          </h1>
          <p className="mt-7 max-w-sm text-lg leading-8 text-ink/70 sm:mt-8 sm:max-w-md sm:text-xl">
            Premium gardening essentials designed for modern living.
          </p>
          <div className="mt-9 flex w-full max-w-sm flex-col gap-3 sm:mt-10 sm:max-w-none sm:flex-row">
            <a className="primary-button w-full sm:w-auto" href="#products">
              Shop Now <ArrowRight size={18} />
            </a>
            <a className="secondary-button w-full sm:w-auto" href="#about">
              Our philosophy
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeader({ title, description, action }) {
  return (
    <FadeIn className="mb-11 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="font-display text-4xl leading-tight text-forest sm:text-5xl">{title}</h2>
        {description ? <p className="mt-4 max-w-2xl text-base leading-7 text-ink/60">{description}</p> : null}
      </div>
      {action}
    </FadeIn>
  );
}

function ProductCard({ product, index }) {
  return (
    <FadeIn delay={index * 0.04}>
      <motion.article
        className="group h-full overflow-hidden rounded-lg border border-forest/10 bg-white/80 shadow-[0_1px_0_rgba(13,59,42,0.04)] backdrop-blur"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="aspect-square overflow-hidden bg-oat/40">
          <img
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            src={product.image}
            alt={product.title}
          />
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-base font-semibold text-ink">{product.title}</h3>
            <p className="shrink-0 text-sm font-semibold text-forest">{product.price}</p>
          </div>
          <p className="mt-3 min-h-12 text-sm leading-6 text-ink/60">{product.description}</p>
          <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest opacity-80 transition group-hover:gap-3 group-hover:opacity-100">
            View details <ChevronRight size={16} />
          </button>
        </div>
      </motion.article>
    </FadeIn>
  );
}

function Products() {
  return (
    <section id="products" className="bg-ivory px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Featured essentials"
          description="Quietly beautiful tools, planters, and kits for a greener home ritual."
          action={
            <a className="outline-button" href="#products">
              View all products
            </a>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard product={product} index={index} key={product.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-[#fffdf8] px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.88fr_1.12fr]">
        <FadeIn>
          <div className="max-w-xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.26em] text-forest/60">About Verdeo</p>
            <h2 className="font-display text-5xl leading-tight text-forest sm:text-6xl">
              Gardening for elegant, modern living.
            </h2>
            <p className="mt-7 text-lg leading-8 text-ink/70">
              Verdeo is built around a simple belief: the objects that help us grow should feel as considered as the
              homes they live in.
            </p>
            <p className="mt-5 text-base leading-8 text-ink/60">
              We design premium gardening essentials for people who want to reconnect with nature without adding visual
              noise. Clean forms, responsible materials, and tactile rituals make plant care feel calm, intuitive, and
              quietly luxurious.
            </p>
            <a className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:gap-3" href="#benefits">
              Learn more <ArrowRight size={16} />
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative">
            <div className="absolute -left-6 -top-6 hidden h-24 w-24 rounded-full bg-sage/30 blur-3xl sm:block" />
            <img
              className="relative aspect-[1.24] w-full rounded-lg object-cover shadow-soft"
              src="/assets/editorial/leaf-closeup.png"
              alt="Lush indoor leaves in warm natural light"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="benefits" className="bg-[#fffdf8] px-5 pb-24 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;

          return (
            <FadeIn delay={index * 0.05} key={benefit.title}>
              <article className="h-full rounded-lg border border-forest/10 bg-ivory/70 p-7 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card">
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white">
                  <Icon size={22} strokeWidth={1.7} />
                </div>
                <h3 className="text-lg font-semibold text-ink">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/60">{benefit.description}</p>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section id="newsletter" className="overflow-hidden bg-ivory px-5 pb-24 sm:px-8 lg:px-10">
      <FadeIn>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-lg bg-forest px-6 py-12 text-white shadow-soft sm:px-10 lg:px-14">
          <img
            className="absolute -right-10 bottom-0 hidden h-full w-[36%] object-cover opacity-38 mix-blend-screen md:block"
            src="/assets/editorial/window-herbs.png"
            alt=""
          />
          <div className="relative grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">Join the Verdeo community</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
                Plant care notes, considered product releases, and calm seasonal rituals for a greener home.
              </p>
            </div>

            <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <div className="relative min-w-0 flex-1">
                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-forest/50" size={18} />
                <input
                  id="email"
                  className="h-14 w-full rounded-lg border border-white/10 bg-white pl-12 pr-4 text-sm font-medium text-ink outline-none transition placeholder:text-ink/35 focus:border-sage focus:ring-4 focus:ring-sage/20"
                  onChange={(event) => {
                    setSubmitted(false);
                    setEmail(event.target.value);
                  }}
                  placeholder="Enter your email"
                  required
                  type="email"
                  value={email}
                />
              </div>
              <button className="h-14 rounded-lg bg-white px-7 text-sm font-semibold text-forest transition hover:bg-sage/20 sm:w-auto" type="submit">
                Subscribe
              </button>
            </form>
            {submitted ? (
              <p className="text-sm font-medium text-sage lg:col-start-2">Welcome in. Your first Verdeo note is on its way.</p>
            ) : null}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function Footer() {
  const footerColumns = [
    ["Shop", "All products", "Plant kits", "Planters", "Accessories"],
    ["Support", "Plant care guide", "Shipping", "FAQ", "Contact"],
    ["Company", "About", "Sustainability", "Quality", "Careers"],
  ];

  return (
    <footer className="border-t border-forest/10 bg-[#fffdf8] px-5 py-14 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_2fr_0.9fr]">
        <div>
          <img className="h-12 w-auto" src="/assets/verdeo-logo.png" alt="Verdeo" />
          <p className="mt-5 max-w-xs text-sm leading-6 text-ink/60">Premium gardening essentials for greener, calmer modern homes.</p>
          <div className="mt-6 flex gap-3">
            {[Heart, Leaf, Mail].map((Icon, index) => (
              <a className="icon-button" href="#top" aria-label={`Social link ${index + 1}`} key={index}>
                <Icon size={17} strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <div key={column[0]}>
              <h3 className="text-sm font-semibold text-ink">{column[0]}</h3>
              <ul className="mt-4 grid gap-3 text-sm text-ink/60">
                {column.slice(1).map((item) => (
                  <li key={item}>
                    <a className="transition hover:text-forest" href="#top">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-sm leading-7 text-ink/60 lg:text-right">
          <p>hello@verdeo.garden</p>
          <p>Mon-Fri, 9:00-18:00</p>
          <p className="mt-6">© 2026 Verdeo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Header />
      <main>
        <Hero />
        <Products />
        <About />
        <Benefits />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
