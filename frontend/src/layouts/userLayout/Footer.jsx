const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Shop Men", href: "/men" },
      { label: "Shop Women", href: "/women" },
      { label: "Our story", href: "/about" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { label: "hello@velmora.com", href: "mailto:hello@velmora.com" },
      { label: "Mon-Fri, 9am-5pm" },
    ],
  },
  {
    title: "Follow along",
    links: [
      {
        label: "Instagram ↗",
        href: "https://www.instagram.com/",
        external: true,
      },
      {
        label: "Pinterest ↗",
        href: "https://www.pinterest.com/",
        external: true,
      },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-forest text-warm-ivory">
      <div className="px-6 pt-9 pb-5 sm:px-8 sm:pt-10 lg:px-10">
        <section
          aria-labelledby="footer-heading"
          className="grid gap-8 pb-14 sm:grid-cols-2 sm:gap-10 md:pb-[4.5rem]"
        >
          <div>
            <p className="text-[9px] font-medium tracking-[0.14em] uppercase sm:text-[10px]">
              A little everyday luxury
            </p>
            <h2
              id="footer-heading"
              className="mt-4 font-serif text-[30px] leading-[1.12] sm:text-[34px] md:text-[30px]"
            >
              Good things,
              <br />
              worn on repeat.
            </h2>
            <p className="mt-8 text-[12px] leading-relaxed text-warm-ivory/85 sm:mt-10 sm:text-[11px]">
              Made to be part of your life, not just your wardrobe.
            </p>
          </div>

          <div className="sm:pt-5">
            <p className="max-w-[310px] text-[13px] leading-relaxed text-warm-ivory/90 sm:text-[12px]">
              Discover your new favorites. Enjoy free shipping on your first
              order over ₹500.
            </p>
            <a
              href="/men"
              className="mt-5 inline-flex items-center gap-2 text-[12px] transition-colors hover:text-white sm:text-[11px]"
            >
              Find your everyday <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section
          aria-label="More about Velmora"
          className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-8 md:grid-cols-[2fr_0.75fr_1fr_0.75fr] md:gap-6"
        >
          <div className="col-span-2 sm:col-span-2 md:col-span-1">
            <a
              href="/"
              className="font-serif text-[20px] tracking-[0.1em] sm:text-[19px]"
            >
              VELMORA
            </a>
            <p className="mt-3 max-w-[240px] text-[12px] leading-[1.7] text-warm-ivory/85 sm:text-[11px]">
              Considered pieces. Everyday ease.
              <br />
              An independent wardrobe, made for you.
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[12px] font-medium sm:text-[11px]">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer" : undefined}
                        className="text-[11px] text-warm-ivory/85 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <span className="text-[11px] text-warm-ivory/85">
                        {link.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <div className="mt-8 flex flex-col gap-4 border-t border-warm-ivory/20 pt-4 text-[10px] text-warm-ivory/85 sm:mt-7 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 VELMORA. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-6 sm:gap-8">
            <a href="/shipping-returns" className="hover:text-white">
              Shipping &amp; returns
            </a>
            <a href="/privacy" className="hover:text-white">
              Privacy
            </a>
            <a href="/terms" className="hover:text-white">
              Terms
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
