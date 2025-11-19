import Navbar from '@/components/Navbar';
import '@/app/globals.css';
import Image from 'next/image';
import { client } from '@/sanity/client';
import { urlFor } from '@/sanity/image';
import GallerySection from '@/components/GallerySection';

// Revalidate every 60 seconds
export const revalidate = 60;

export default async function Home() {
  // Fetch all content in a single query
  const data = await client.fetch(`{
    "gallery": *[_type == "gallery"] {
      _id, title, type, category, image, video { asset->{ url } }
    },
    "founder": *[_type == "founder"][0] {
      name, role, bio, image
    },
    "services": *[_type == "service"] {
      title, description, image
    },
    "testimonials": *[_type == "testimonial"] {
      name, role, "quote": text
    }
  }`);

  const { gallery, founder, services, testimonials } = data;

  return (
    <>
      <Navbar />

      {/* Fixed Background Overlay for Gold Dust Effect */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20"
        style={{
          backgroundColor: 'var(--color-primary)',
          maskImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")',
          WebkitMaskImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")'
        }}></div>

      {/* Main Content Wrapper - Suspended Effect */}
      <div className="relative z-10 flex flex-col gap-24 md:gap-32 pb-24">

        {/* Hero Section - Full Screen but floating */}
        <section
          id="hero"
          className="relative min-h-screen flex items-center justify-center overflow-hidden mx-4 md:mx-8 mt-4 md:mt-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          style={{
            background: 'linear-gradient(135deg, rgba(10,10,10,0.8) 0%, rgba(26,26,26,0.8) 100%)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Animated gold particles */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
              style={{ background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)' }}></div>
            <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full opacity-15 blur-3xl animate-pulse"
              style={{ background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)', animationDelay: '1s' }}></div>
          </div>

          <div className="text-center p-8 z-10 max-w-5xl">
            <h1
              className="text-7xl md:text-9xl font-extrabold mb-8 tracking-tighter uppercase"
              style={{
                color: 'var(--color-primary)',
                textShadow: '0 0 80px rgba(212, 175, 55, 0.4), 0 0 40px rgba(212, 175, 55, 0.2)',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '-0.02em'
              }}
            >
              AURA <span className="text-white font-light italic">EVENTS</span>
            </h1>
            <p className="text-2xl md:text-3xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
              Curating <span style={{ color: 'var(--color-primary)' }}>unforgettable</span> moments with timeless elegance.
            </p>
            <button
            // onClick handled via simple anchor or client component if needed, but for now simple link or just let it be.
            // Since this is server component, onClick won't work directly on button unless we use client component or simple href.
            // I'll change it to an anchor tag for simplicity and better SEO.
            >
              <a href="#gallery" className="group relative px-12 py-4 text-lg font-medium tracking-widest uppercase overflow-hidden rounded-full transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.3)] cursor-pointer inline-block"
                style={{
                  color: 'var(--color-primary)',
                  background: 'rgba(255,255,255,0.03)'
                }}>
                <span className="relative z-10 group-hover:text-black transition-colors duration-500">Explore Portfolio</span>
                <div className="absolute inset-0 bg-gold-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" style={{ background: 'var(--color-primary)' }}></div>
              </a>
            </button>
          </div>
        </section>

        {/* About Section - Floating Card */}
        <section id="about" className="mx-4 md:mx-auto max-w-5xl w-full">
          <div className="bg-gradient-to-b from-white/5 to-transparent p-12 md:p-20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform hover:scale-[1.01] transition-transform duration-700">
            <h2
              className="text-4xl md:text-5xl font-bold mb-8 text-center"
              style={{ color: 'var(--color-primary)' }}
            >
              About Us
            </h2>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed text-center font-light">
              At AURA EVENTS, we believe every occasion deserves to be extraordinary. With meticulous attention to detail
              and a passion for perfection, we transform your vision into reality. From intimate gatherings to grand celebrations,
              our team of professionals ensures every moment is crafted to perfection.
            </p>
          </div>
        </section>

        {/* Founder Section - Dynamic */}
        {founder && (
          <section id="founder" className="mx-4 md:mx-auto max-w-6xl w-full">
            <div className="flex flex-col md:flex-row items-center gap-12 bg-white/5 p-8 md:p-12 rounded-3xl shadow-2xl border border-white/5">
              <div className="relative w-full md:w-1/2 aspect-[3/4] md:aspect-square rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
                {founder.image && (
                  <Image
                    src={urlFor(founder.image).width(800).height(1000).url()}
                    alt={founder.name || "Founder"}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
              </div>
              <div className="w-full md:w-1/2 text-center md:text-left">
                <h4 className="text-gold-500 tracking-widest uppercase text-sm mb-4 font-bold">The Visionary</h4>
                <h2
                  className="text-4xl md:text-5xl font-bold mb-6 text-white"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {founder.name}
                </h2>
                <div className="w-24 h-1 bg-gold-500 mb-8 mx-auto md:mx-0" style={{ background: 'var(--color-primary)' }}></div>
                <p className="text-lg text-gray-300 leading-relaxed font-light mb-6">
                  "{founder.bio}"
                </p>
                <p className="text-gray-400 italic">
                  — {founder.role || 'Founder & Creative Director'}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Services Section - Dynamic */}
        <section id="services" className="mx-4 md:mx-auto max-w-7xl w-full">
          <h2
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
            style={{ color: 'var(--color-primary)' }}
          >
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services?.map((service: any, i: number) => (
              <div
                key={i}
                className="relative p-10 rounded-3xl shadow-lg hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-500 hover:-translate-y-2 group overflow-hidden min-h-[300px] flex flex-col justify-end"
              >
                {/* Translucent Background Image */}
                <div className="absolute inset-0 z-0">
                  {service.image && (
                    <Image
                      src={urlFor(service.image).width(600).height(800).url()}
                      alt={service.title}
                      fill
                      className="object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-500"
                      style={{ mixBlendMode: 'luminosity' }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-4 text-white group-hover:text-gold-400 transition-colors" style={{ color: 'var(--color-primary)' }}>
                    {service.title}
                  </h3>
                  <p className="text-gray-300 group-hover:text-white transition-colors leading-relaxed font-light text-lg">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Section - Dynamic from Sanity */}
        <GallerySection items={gallery} />

        {/* Testimonials Section - Dynamic */}
        <section id="testimonials" className="w-full overflow-hidden py-12">
          <div className="container mx-auto px-4 mb-12 text-center">
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-4"
              style={{ color: 'var(--color-primary)' }}
            >
              Client Love
            </h2>
            <p className="text-gray-400">Stories from those we've celebrated with</p>
          </div>

          <div className="relative w-full flex overflow-hidden">
            <div className="flex animate-marquee gap-8 whitespace-nowrap px-4">
              {[...testimonials, ...testimonials].map((t: any, i: number) => (
                <div
                  key={i}
                  className="w-[350px] md:w-[450px] p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/5 shadow-xl flex-shrink-0 whitespace-normal"
                >
                  <div className="text-4xl text-gold-500 opacity-50 font-serif mb-4">"</div>
                  <p className="text-lg text-gray-200 italic mb-6 leading-relaxed min-h-[80px]">
                    {t.quote}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-black font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold" style={{ color: 'var(--color-primary)' }}>{t.name}</h4>
                      <span className="text-xs text-gray-500 uppercase tracking-wider">{t.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section - Floating */}
        <section id="contact" className="mx-auto max-w-4xl w-full px-4 text-center mb-12">
          <div className="bg-gradient-to-b from-white/5 to-transparent p-12 rounded-3xl shadow-2xl">
            <h2
              className="text-4xl md:text-5xl font-bold mb-8"
              style={{ color: 'var(--color-primary)' }}
            >
              Get In Touch
            </h2>
            <p className="text-xl text-gray-300 mb-12 font-light">
              Follow us on social media for daily inspiration.
            </p>
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center flex-wrap">
              <a href="https://wa.me/256770948430" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-full hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all group">
                <svg className="w-6 h-6 text-white group-hover:text-green-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span className="font-semibold text-white">WhatsApp</span>
              </a>
              <a href="tel:+256770948430" className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-full hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all group">
                <span className="text-2xl group-hover:scale-110 transition-transform">📞</span>
                <span className="font-semibold text-white">+256 770 948 430</span>
              </a>
              <a href="https://www.instagram.com/aura_events_ug_" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-full hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all group">
                <svg className="w-6 h-6 text-white group-hover:text-pink-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span className="font-semibold text-white">Instagram</span>
              </a>
              <a href="https://www.tiktok.com/@aura_event_planners_?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-full hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all group">
                <svg className="w-6 h-6 text-white group-hover:text-cyan-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.16c0 3.13-2.46 5.67-5.59 5.67-3.08 0-5.61-2.46-5.61-5.55 0-3.09 2.53-5.62 5.63-5.62 1.1 0 2.18.32 3.13.93V4.93c-.16-.03-.32-.06-.49-.08-1.53-.17-3.05-.19-4.57-.19-5.25 0-9.59 4.13-9.73 9.37-.15 5.35 4.09 9.81 9.4 9.96 5.31.15 9.76-4.04 9.91-9.35V.02h-6.16z" />
                </svg>
                <span className="font-semibold text-white">TikTok</span>
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-gray-500 text-sm">
          <p>© 2025 AURA EVENTS. Crafted with excellence in Kampala, Uganda.</p>
        </footer>

      </div>
    </>
  );
}
