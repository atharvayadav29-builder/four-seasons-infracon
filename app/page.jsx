'use client'

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-4">
          Four Seasons Infracon
        </h1>
        <p className="text-lg text-gray-700">
          Building durable, compliant, and future-ready infrastructure
        </p>
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e"
          alt="Construction"
          className="rounded-2xl shadow-lg mt-8"
        />
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 bg-white">
        <h2 className="text-3xl font-semibold mb-6">About Us</h2>
        <p className="text-gray-700 leading-relaxed">
          <strong>Four Seasons Infracon</strong> is a construction and infrastructure
          firm led by <strong>Atharv Yadav</strong>, Civil Engineer.
          We specialize in executing public works and government infrastructure
          projects with a strong focus on quality, safety, and timely delivery.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Our team brings technical expertise and on-ground execution capability
          to complex civil and infrastructure developments.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-6">Contact Us</h2>
        <p><strong>Owner:</strong> Atharv Yadav</p>
        <p><strong>Email:</strong> atharvyadav29@gmail.com</p>
        <p><strong>Phone:</strong> +91 84597 71122</p>
        <p><strong>Office:</strong> India</p>
      </section
