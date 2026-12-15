const Navbar = () => {
  return (
    <header className="flex min-h-[64px] items-center justify-between border-b border-[#e6e3dc] px-6 sm:px-8 lg:px-10">
      <p className="text-[13px] text-warm-gray">Store administration</p>
      <p className="text-[11px] font-medium tracking-[0.08em] text-forest">
        VELMORA <span className="px-1 text-warm-gray">/</span> Administrator
      </p>
    </header>
  );
};

export default Navbar;
