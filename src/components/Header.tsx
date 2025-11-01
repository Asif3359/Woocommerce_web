import Link from "next/link";
import MenuButton from "./utilComponents/Menu";
import CartHome from "./utilComponents/CartHome";

export default function Header() {
  const categories = [
    { name: "Electronics", href: "/categories/electronics" },
    { name: "Clothing", href: "/categories/clothing" },
    { name: "Home & Garden", href: "/categories/home-garden" },
    { name: "Sports", href: "/categories/sports" },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span>🔥 Free shipping on orders over $50!</span>
          <div className="flex space-x-4">
            <Link href="/track-order" className="hover:text-gray-300">
              Track Order
            </Link>
            <Link href="/support" className="hover:text-gray-300">
              Support
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="text-2xl font-bold text-gray-900">
              Woo<span className="text-blue-600 ml-2">commerce</span>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700">
                Search
              </button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <Link href="/account" className="text-gray-700 hover:text-blue-600">
              <div className="flex items-center space-x-1">
                <UserIcon />
                <span className="hidden sm:block">Account</span>
              </div>
            </Link>

            <Link
              href="/wishlist"
              className="text-gray-700 hover:text-blue-600"
            >
              <div className="flex items-center space-x-1">
                <HeartIcon />
                <span className="hidden sm:block">Wishlist</span>
              </div>
            </Link>

            <CartHome></CartHome>

            {/* Mobile menu button */}
            <MenuButton></MenuButton>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center justify-between py-4 border-t border-gray-200">
          <div className="flex space-x-8">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                {category.name}
              </Link>
            ))}
          </div>
          <div className="flex space-x-4 text-sm">
            <span className="text-green-600">
              🟢 Live now: 50% off on selected items
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}

// Icon components
function UserIcon() {
  return <span>👤</span>;
}
function HeartIcon() {
  return <span>❤️</span>;
}
function CartIcon() {
  return <span>🛒</span>;
}
function MenuIcon() {
  return <span>☰</span>;
}

export { MenuIcon, UserIcon, HeartIcon, CartIcon };
