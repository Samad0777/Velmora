import { useState } from "react";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";

const links = ["Home", "Men", "Women", "About"];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative flex h-12 items-center justify-between border-t-2 border-forest border-b border-[#e6e3dc] bg-warm-ivory px-1 text-charcoal sm:h-16 sm:px-8 lg:h-14 lg:px-10">
      <button
        type="button"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-controls="mobile-navigation"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((open) => !open)}
        className="flex h-8 w-8 items-center justify-center sm:hidden"
      >
        {isMenuOpen ? (
          <X aria-hidden="true" size={18} strokeWidth={1.4} />
        ) : (
          <Menu aria-hidden="true" size={18} strokeWidth={1.4} />
        )}
      </button>

      <nav aria-label="Main navigation" className="hidden items-center gap-7 sm:flex">
        {links.map((label) => (
          <a
            key={label}
            href={label === "Home" ? "/" : `/${label.toLowerCase()}`}
            className="text-[16px] transition-colors hover:text-terracotta md:text-[17px] lg:text-[14px]"
          >
            {label}
          </a>
        ))}
      </nav>

      <a
        href="/"
        aria-label="Velmora home"
        className="absolute left-1/2 -translate-x-1/2 font-serif text-[16px] leading-none tracking-[0.14em] text-forest sm:text-[20px] lg:text-[18px]"
      >
        VELMORA
      </a>

      <div className="ml-auto flex items-center gap-0 sm:gap-2 lg:gap-5">
        <button
          type="button"
          aria-label="Search"
          className="flex h-8 w-8 items-center justify-center transition-colors hover:text-terracotta sm:h-10 sm:w-10 lg:h-8 lg:w-8"
        >
          <Search
            className="h-[17px] w-[17px] sm:h-5 sm:w-5 lg:h-[17px] lg:w-[17px]"
            aria-hidden="true"
            strokeWidth={1.4}
          />
        </button>
        <a
          href="/login"
          aria-label="Account"
          className="hidden h-10 w-10 items-center justify-center transition-colors hover:text-terracotta sm:flex lg:h-8 lg:w-8"
        >
          <UserRound
            className="h-5 w-5 lg:h-[17px] lg:w-[17px]"
            aria-hidden="true"
            strokeWidth={1.4}
          />
        </a>
        <button
          type="button"
          aria-label="Shopping bag"
          className="flex h-8 w-8 items-center justify-center transition-colors hover:text-terracotta sm:h-10 sm:w-10 lg:h-8 lg:w-8"
        >
          <ShoppingBag
            className="h-[17px] w-[17px] sm:h-5 sm:w-5 lg:h-[17px] lg:w-[17px]"
            aria-hidden="true"
            strokeWidth={1.4}
          />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`absolute top-full left-0 z-20 w-full flex-col border-b border-[#e6e3dc] bg-warm-ivory px-4 py-2 shadow-sm sm:hidden ${
          isMenuOpen ? "flex" : "hidden"
        }`}
      >
        {links.map((label) => (
          <a
            key={label}
            href={label === "Home" ? "/" : `/${label.toLowerCase()}`}
            onClick={() => setIsMenuOpen(false)}
            className="py-3 text-[15px] transition-colors hover:text-terracotta"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
