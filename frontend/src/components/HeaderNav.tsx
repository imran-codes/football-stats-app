type NavItem<T extends string> = {
  id: T;
  label: string;
};

type HeaderNavProps<T extends string> = {
  brand?: string;
  items: NavItem<T>[];
  activeItem: T;
  onChange: (nextPage: T) => void;
};

function HeaderNav<T extends string>({
  brand = "Football Insights",
  items,
  activeItem,
  onChange,
}: HeaderNavProps<T>) {
  return (
    <header className="app-header">
      <div className="brand">
        <h1>{brand}</h1>
      </div>
      <nav className="primary-nav">
        {items.map((item) => (
          <button
            key={item.id}
            className={`nav-link${item.id === activeItem ? " is-active" : ""}`}
            type="button"
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default HeaderNav;
