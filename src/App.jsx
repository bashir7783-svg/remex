import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-rose-100 to-yellow-100 font-sans">

      {/* ================= HEADER ================= */}
      {/* HEIGHT WIDENED HERE */}
      <header className="relative flex items-center px-8 py-10 bg-black shadow-lg">
        
        {/* Centered Title */}
        <h1 className="absolute left-1/2 -translate-x-1/2 text-pink-700 mb-2 text-2xl font-bold tracking-wide">
          The Pensive Tone Flower boutique
        </h1>

        {/* Right Navigation */}
        <nav className="ml-auto space-x-6 text-white font-semibold">
          <a href="#" className="hover:text-yellow-200">Home</a>
          <a href="#" className="hover:text-yellow-200">Flowers</a>
          <a href="#" className="hover:text-yellow-200">Occasions</a>
          <a href="#" className="hover:text-yellow-200">Gallery</a>
          <a href="#" className="hover:text-yellow-200">Contact</a>
        </nav>
      </header>

      {/* ================= BANNER IMAGE (ADDED) ================= */}
      <section className="w-full h-[420px]">
        <img
          src="https://images.unsplash.com/photo-1632809447881-c938a83de8d7?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Flower Banner"
          className="w-full h-full object-cover"
        />
      </section>

      {/* ================= HERO ================= */}
      <section className="text-center py-20 px-6">
        <h2 className="text-5xl font-bold text-pink-700 mb-4">
          Fresh Flowers for Every Moment
        </h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Handpicked, fresh, and beautifully arranged flowers to express love, joy, and celebration.
        </p>

        <button className="mt-8 px-8 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-lg font-semibold shadow-lg hover:scale-105 transition">
          Shop Now 🌷
        </button>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section className="px-8 py-16 bg-white">
        <h3 className="text-4xl font-bold text-center text-rose-600 mb-12">
          Our Popular Flowers
        </h3>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="rounded-2xl shadow-xl bg-gradient-to-b from-pink-100 to-white p-6 text-center hover:scale-105 transition">
            <img
              src="https://media.istockphoto.com/id/1303006633/photo/colorful-roses-in-rose-flower-bouquet-with-bokeh-background.jpg?s=1024x1024&w=is&k=20&c=eSg-5K4Pd7d6qCswK7K8jFgxaczSUzisW-bsRcPt8cw="
              className="w-full h-56 object-cover rounded-xl mb-4"
            />
            <h4 className="text-2xl font-bold text-pink-600">Red Roses</h4>
            <p className="text-gray-600 mt-2">Perfect for love & romance</p>
            <p className="mt-3 font-bold text-rose-500">BDT 1500 / bouquet</p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl shadow-xl bg-gradient-to-b from-yellow-100 to-white p-6 text-center hover:scale-105 transition">
            <img
              src="https://media.istockphoto.com/id/544120864/photo/red-and-pink-roses-with-green-leaves-in-jar.jpg?s=1024x1024&w=is&k=20&c=H-SGGzA5yPwKI1z1sDYCK1eKcQXdAB9YbZCSKwQBt1M="
              className="w-full h-56 object-cover rounded-xl mb-4"
            />
            <h4 className="text-2xl font-bold text-amber-600">Sunflowers</h4>
            <p className="text-gray-600 mt-2">Brighten every smile</p>
            <p className="mt-3 font-bold text-amber-500">BDT 700 / bouquet</p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl shadow-xl bg-gradient-to-b from-purple-100 to-white p-6 text-center hover:scale-105 transition">
            <img
              src="https://media.istockphoto.com/id/1139881500/photo/garden-roses-in-vintage-white-vase-outdoors.jpg?s=2048x2048&w=is&k=20&c=knbtYZuMULq_OIww1sGYiJX1WnNzseL7ulSsLNpWpOI="
              className="w-full h-56 object-cover rounded-xl mb-4"
            />
            <h4 className="text-2xl font-bold text-purple-600">Tulips</h4>
            <p className="text-gray-600 mt-2">Elegant & graceful</p>
            <p className="mt-3 font-bold text-purple-500">BDT 500 / bouquet</p>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="px-8 py-20 bg-gradient-to-r from-rose-100 to-pink-100 text-center">
        <h3 className="text-4xl font-bold text-pink-700 mb-6">
          About Our Flower Shop
        </h3>
        <p className="max-w-3xl mx-auto text-gray-700 text-lg">
          Bloomify Flower Shop is dedicated to delivering happiness through flowers.
          We source fresh blooms daily and design elegant arrangements for weddings,
          birthdays, anniversaries, and all special moments.
        </p>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="px-8 py-20 bg-white">
        <h3 className="text-4xl font-bold text-center text-rose-600 mb-10">
          Contact Us
        </h3>

        <form className="max-w-xl mx-auto space-y-5">
          <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400" />
          <input type="email" placeholder="Email Address" className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400" />
          <textarea rows="4" placeholder="Your Message" className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400"></textarea>

          <button className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold hover:scale-105 transition">
            Send Message 💐
          </button>
        </form>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gradient-to-r from-pink-600 to-rose-600 text-white text-center py-6">
        <p className="font-semibold">
          © 2025 Bloomify Flower Shop | Made with 🌸 & ❤️
        </p>
      </footer>

    </div>
  )
}

export default App
