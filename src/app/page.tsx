import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* <Header></Header> */}
      <div className="min-h-screen bg-white font-sans">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Summer
                  <span className="block text-yellow-300">Collection 2024</span>
                </h1>
                <p className="text-xl text-blue-100 max-w-lg">
                  Discover the latest trends in fashion, electronics, and home
                  goods. Limited time offers with up to 50% off!
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/shop"
                    className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors text-center"
                  >
                    Shop Now
                  </Link>
                  <Link
                    href="/sale"
                    className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-gray-900 transition-colors text-center"
                  >
                    View Sale
                  </Link>
                </div>
              </div>
              <div className="relative h-96 lg:h-[500px]">
                <img
                  src="/api/placeholder/600/500"
                  alt="Summer Collection"
                  className="object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <FeatureCard
                icon="🚚"
                title="Free Shipping"
                description="Free delivery on orders over $50"
              />
              <FeatureCard
                icon="💳"
                title="Secure Payment"
                description="100% secure payment processing"
              />
              <FeatureCard
                icon="↩️"
                title="Easy Returns"
                description="30-day return policy"
              />
              <FeatureCard
                icon="📞"
                title="24/7 Support"
                description="Round the clock customer support"
              />
            </div>
          </div>
        </section>

        {/* Featured Categories */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Shop by Category
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our wide range of products across different categories
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <CategoryCard
                href="/categories/electronics"
                image="/api/placeholder/300/300"
                title="Electronics"
                count="200+ Products"
              />
              <CategoryCard
                href="/categories/clothing"
                image="/api/placeholder/300/300"
                title="Fashion"
                count="500+ Products"
              />
              <CategoryCard
                href="/categories/home"
                image="/api/placeholder/300/300"
                title="Home & Garden"
                count="300+ Products"
              />
              <CategoryCard
                href="/categories/sports"
                image="/api/placeholder/300/300"
                title="Sports"
                count="150+ Products"
              />
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Featured Products
                </h2>
                <p className="text-lg text-gray-600">
                  Handpicked items just for you
                </p>
              </div>
              <Link
                href="/products"
                className="hidden md:block text-blue-600 hover:text-blue-700 font-semibold"
              >
                View All Products →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <ProductCard
                id="1"
                name="Wireless Bluetooth Headphones"
                price={99.99}
                originalPrice={129.99}
                image="/api/placeholder/300/300"
                rating={4.5}
              />
              <ProductCard
                id="2"
                name="Smart Watch Series 5"
                price={299.99}
                originalPrice={399.99}
                image="/api/placeholder/300/300"
                rating={4.8}
              />
              <ProductCard
                id="3"
                name="Running Shoes"
                price={79.99}
                originalPrice={99.99}
                image="/api/placeholder/300/300"
                rating={4.3}
              />
              <ProductCard
                id="4"
                name="Organic Cotton T-Shirt"
                price={29.99}
                originalPrice={39.99}
                image="/api/placeholder/300/300"
                rating={4.7}
              />
            </div>
            <div className="text-center mt-8 md:hidden">
              <Link
                href="/products"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                View All Products →
              </Link>
            </div>
          </div>
        </section>

        {/* Special Offer Banner */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl p-8 md:p-12 text-white">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <span className="bg-white text-red-600 px-4 py-1 rounded-full text-sm font-bold">
                    Limited Time
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold">
                    Flash Sale!
                  </h2>
                  <p className="text-xl text-red-100">
                    Up to 60% off on selected items. Offer ends in:
                  </p>
                  <div className="flex gap-4">
                    <CountdownBox value="02" label="Days" />
                    <CountdownBox value="12" label="Hours" />
                    <CountdownBox value="45" label="Minutes" />
                    <CountdownBox value="30" label="Seconds" />
                  </div>
                  <Link
                    href="/flash-sale"
                    className="inline-block bg-white text-red-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
                  >
                    Shop Sale Items
                  </Link>
                </div>
                <div className="relative h-64 lg:h-80">
                  <img
                    src="/api/placeholder/500/400"
                    alt="Flash Sale"
                    className="object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What Our Customers Say
              </h2>
              <p className="text-lg text-gray-600">
                Don't just take our word for it
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <TestimonialCard
                name="Sarah Johnson"
                location="New York"
                rating={5}
                comment="The quality of products exceeded my expectations. Fast shipping and great customer service!"
                avatar="/api/placeholder/100/100"
              />
              <TestimonialCard
                name="Mike Chen"
                location="California"
                rating={5}
                comment="Best online shopping experience ever! The prices are unbeatable and delivery was lightning fast."
                avatar="/api/placeholder/100/100"
              />
              <TestimonialCard
                name="Emily Davis"
                location="Texas"
                rating={4}
                comment="Love the variety of products. The return process was hassle-free when I needed to exchange a size."
                avatar="/api/placeholder/100/100"
              />
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Subscribe to our newsletter and get 15% off your first order
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </div>
      {/* <Footer></Footer> */}
    </>
  );
}

// Component for Feature Cards
function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

// Component for Category Cards
function CategoryCard({
  href,
  image,
  title,
  count,
}: {
  href: string;
  image: string;
  title: string;
  count: string;
}) {
  return (
    <Link href={href} className="group">
      <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-200">
        <img
          src={image}
          alt={title}
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-sm text-gray-200">{count}</p>
        </div>
      </div>
    </Link>
  );
}

// Component for Product Cards
function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  rating,
}: {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
}) {
  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
      <div className="relative aspect-square bg-gray-200">
        <img
          src={image}
          alt={name}
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
            -{discount}%
          </div>
        )}
        <button className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full transition-colors">
          ❤️
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {name}
        </h3>
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {"★".repeat(Math.floor(rating))}
            {"☆".repeat(5 - Math.floor(rating))}
          </div>
          <span className="text-sm text-gray-600 ml-2">({rating})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900">${price}</span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${originalPrice}
              </span>
            )}
          </div>
          <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
            🛒
          </button>
        </div>
      </div>
    </div>
  );
}

// Component for Countdown Timer
function CountdownBox({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
        <span className="text-2xl md:text-3xl font-bold block">{value}</span>
      </div>
      <span className="text-sm mt-1 block">{label}</span>
    </div>
  );
}

// Component for Testimonials
function TestimonialCard({
  name,
  location,
  rating,
  comment,
  avatar,
}: {
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="flex items-center mb-4">
        <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
          <img src={avatar} alt={name} className="object-cover" />
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">{name}</h4>
          <p className="text-sm text-gray-600">{location}</p>
        </div>
      </div>
      <div className="flex text-yellow-400 mb-3">
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </div>
      <p className="text-gray-700 italic">"{comment}"</p>
    </div>
  );
}
