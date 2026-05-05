const links = [
  ["圖庫OS", "/inblooom-gallery"],
  ["關於", "/about"],
  ["方法", "/method"],
  ["個案", "/session"],
  ["FAQ", "/faq"],
  ["課程", "/course"],
  ["聯絡", "/contact"],
];

export function Navigation() {
  return (
    <header className="px-6 py-7 sm:px-10">
      <nav
        className="mx-auto flex max-w-5xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
        aria-label="Main navigation"
      >
        <a className="text-base tracking-[0.18em] text-accent-dark" href="/">
          樂見｜內在探索空間
        </a>
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-xs tracking-[0.12em] text-text-primary/62">
          {links.map(([label, href]) => (
            <a className="transition-colors hover:text-accent-dark" href={href} key={href}>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
