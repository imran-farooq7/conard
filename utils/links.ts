type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  // { href: "/", label: "home" },

  { href: "/favourites", label: "favourites" },
  { href: "/cart", label: "cart" },
  { href: "/orders", label: "orders" },
];
export const adminNavLinks: NavLink[] = [
  // { href: "/", label: "home" },

  { href: "/admin/sales", label: "Sales" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/products/create", label: "Create product" },
];
