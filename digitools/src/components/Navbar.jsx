function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-purple-500">
        DigiTools
      </h1>

      {/* Menu */}
      <ul className="hidden md:flex gap-8 text-gray-700">
        <li>Products</li>
        <li>Features</li>
        <li>Pricing</li>
        <li>Testimonials</li>
        <li>FAQ</li>
      </ul>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <button className="text-gray-700">Login</button>
        <button className="bg-purple-500 text-white px-5 py-2 rounded-full">
          Get Started
        </button>
      </div>

    </nav>
  );
}

export default Navbar;