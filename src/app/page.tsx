export default function Home() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-4">Welcome to Trendzyy</h2>
      <p className="text-lg mb-6 text-gray-700">
        Discover the latest fashion trends, lifestyle inspiration, and style tips that keep you ahead in the world of fashion.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        <img src="/home.jpg" alt="Trendy Outfit" className="rounded-2x1 shadow-md" />
        <img src="/ho.jpg" alt="Stylish Accessories" className="rounded-2xl shadow-md" />
        <img src="/h.jpg" alt="Modern Lifestyle" className="rounded-2xl shadow-md" />
      </div>
    </section>
  );
}
