'use client'

import { useState } from 'react'
import { ChevronDown, Play, MapPin, Mail, Phone, Globe } from 'lucide-react'

export default function Page() {
  const [language, setLanguage] = useState('EN')
  const [activeCity, setActiveCity] = useState('hargeisa')
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)

  const cities = {
    hargeisa: {
      name: 'Hargeisa',
      role: 'Main Headquarters',
      phone: '+252 63 406 4000',
      details: 'Primary distribution and administrative hub for all operations across the region.'
    },
    burco: {
      name: 'Burco',
      role: 'Regional Hub',
      phone: '+252 65 580 2000',
      details: 'Strategic regional center for supply chain management and logistics coordination.'
    },
    wajale: {
      name: 'Wajale',
      role: 'Border Logistics Center',
      phone: '+252 65 411 3000',
      details: 'Cross-border trading post and clearance facility for international shipments.'
    },
    jigjiga: {
      name: 'Jigjiga',
      role: 'Distribution Center',
      phone: '+251 25 554 1000',
      details: 'Eastern Ethiopia distribution hub connecting to regional markets.'
    },
    direDawa: {
      name: 'Dire Dawa',
      role: 'Logistics Center',
      phone: '+251 25 111 0500',
      details: 'Central transport hub for nationwide distribution and consolidation.'
    },
    addisAbaba: {
      name: 'Addis Ababa',
      role: 'Trading Office',
      phone: '+251 11 552 2000',
      details: 'Corporate liaison office for East African market coordination.'
    }
  }

  const products = [
    {
      title: 'Building Materials',
      description: 'Premium construction materials including cement, steel, and finished goods imported from global manufacturers.'
    },
    {
      title: 'Essential Commodities',
      description: 'Daily consumables, food products, and household essentials serving wholesale and retail networks.'
    },
    {
      title: 'Electronics',
      description: 'Consumer electronics, appliances, and technical equipment for regional distribution.'
    },
    {
      title: 'Logistics Services',
      description: 'Comprehensive supply chain solutions including warehousing, transport, and customs clearance.'
    }
  ]

  const partners = [
    { name: 'Global Partner 1', initials: 'GP1' },
    { name: 'Global Partner 2', initials: 'GP2' },
    { name: 'Global Partner 3', initials: 'GP3' },
    { name: 'Global Partner 4', initials: 'GP4' },
    { name: 'Global Partner 5', initials: 'GP5' },
    { name: 'Global Partner 6', initials: 'GP6' }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">S</span>
              </div>
              <span className="text-lg font-semibold text-foreground hidden sm:inline">Samaale Trading</span>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Home</a>
              <a href="#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">About Us</a>
              <a href="#products" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Product Directory</a>
              <a href="#regions" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Regional Hubs</a>
              <a href="#media" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Media Gallery</a>
            </div>

            {/* Language Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span>{language}</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              {showLanguageMenu && (
                <div className="absolute right-0 mt-2 w-32 rounded-lg border border-border bg-background shadow-lg">
                  {['EN', 'SO', 'AR'].map(lang => (
                    <button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang)
                        setShowLanguageMenu(false)
                      }}
                      className="block w-full px-4 py-2 text-left text-sm hover:bg-muted first:rounded-t-lg last:rounded-b-lg"
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Connecting Supply with Demand: Your Gateway to Regional Markets
          </h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto text-balance">
            For over two decades, Samaale General Trading Company has been the trusted link between global manufacturers and East African wholesale markets, delivering reliability and excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Browse Product Catalog
            </button>
            <button className="px-8 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/5 transition-colors flex items-center justify-center gap-2">
              <Play className="h-4 w-4" />
              Watch Company Video Introduction
            </button>
          </div>
        </div>
      </section>

      {/* About & Brand Narrative Section */}
      <section id="about" className="px-4 py-20 sm:px-6 lg:px-8 bg-background">
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Company History */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Company History</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in the early 2000s, Samaale General Trading Company emerged from a vision to transform cross-border commerce in the Horn of Africa. What began as a modest trading operation has grown into a regional powerhouse connecting manufacturers, wholesalers, and retailers across multiple countries.
                </p>
                <p>
                  Our journey is built on integrity, reliability, and an unwavering commitment to understanding the unique needs of East African markets. We have navigated complex international logistics, regulatory frameworks, and market dynamics to establish ourselves as the preferred trading partner for enterprises seeking efficient, trustworthy access to quality products.
                </p>
                <p>
                  Today, with operational hubs spanning Somaliland, Ethiopia, and beyond, we continue to innovate and expand our service offerings while maintaining the personal touch and accountability that define our brand.
                </p>
              </div>
            </div>

            {/* Mission & Values Cards */}
            <div className="space-y-6">
              <div className="p-8 rounded-lg bg-accent/10 border border-accent/20">
                <h3 className="text-xl font-bold text-foreground mb-4">Our Mission Statement</h3>
                <p className="text-muted-foreground">
                  To be the premier cross-border trading enterprise that seamlessly connects global supply with regional demand, enabling our partners to access quality products reliably while driving sustainable economic growth across East Africa.
                </p>
              </div>
              <div className="p-8 rounded-lg bg-secondary/10 border border-secondary/20">
                <h3 className="text-xl font-bold text-foreground mb-4">Core Corporate Values</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span><strong>Reliability:</strong> Consistent delivery and dependable partnerships</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span><strong>Integrity:</strong> Transparent dealings and honest communication</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span><strong>Excellence:</strong> Quality products and superior service</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span><strong>Innovation:</strong> Continuous improvement and adaptation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="px-4 py-20 sm:px-6 lg:px-8 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Product Directory</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, idx) => (
              <div key={idx} className="rounded-lg border border-border bg-background p-8 hover:shadow-lg transition-shadow">
                <div className="mb-6 h-40 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-border">
                  <span className="text-sm text-muted-foreground">Product Image</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{product.title}</h3>
                <p className="text-muted-foreground mb-6">{product.description}</p>
                <button className="w-full py-2 rounded-lg border border-primary text-primary font-medium hover:bg-primary/5 transition-colors">
                  Inquire for Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Footprint Map Component */}
      <section id="regions" className="px-4 py-20 sm:px-6 lg:px-8 bg-background">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Our Regional Footprint</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Strategic operational hubs across the Horn of Africa enabling seamless supply chain coordination and local market expertise.
          </p>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* City Tabs */}
            <div className="space-y-3">
              {Object.entries(cities).map(([key, city]) => (
                <button
                  key={key}
                  onClick={() => setActiveCity(key)}
                  className={`w-full p-4 rounded-lg text-left transition-all border ${
                    activeCity === key
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-border hover:border-primary/50 text-foreground'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 flex-shrink-0" />
                    <div>
                      <div className="font-bold">{city.name}</div>
                      <div className="text-sm opacity-90">{city.role}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* City Details Popup */}
            <div className="rounded-lg border-2 border-primary bg-primary/5 p-8">
              {activeCity && (
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{cities[activeCity as keyof typeof cities].name}</h3>
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6">
                    {cities[activeCity as keyof typeof cities].role}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {cities[activeCity as keyof typeof cities].details}
                  </p>
                  <div className="flex items-center gap-2 text-foreground">
                    <Phone className="h-5 w-5 text-primary" />
                    <a href={`tel:${cities[activeCity as keyof typeof cities].phone}`} className="font-medium hover:text-primary transition-colors">
                      {cities[activeCity as keyof typeof cities].phone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Credibility & Media Region */}
      <section id="media" className="px-4 py-20 sm:px-6 lg:px-8 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          {/* Key Partners */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Key Partners & Suppliers</h2>
            <p className="text-center text-muted-foreground mb-12">We collaborate with industry-leading manufacturers and service providers worldwide</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {partners.map((partner, idx) => (
                <div key={idx} className="h-20 rounded-lg border border-border bg-background flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg font-bold text-muted-foreground">{partner.initials}</div>
                    <div className="text-xs text-muted-foreground">{partner.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Media Gallery */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Media Gallery</h2>
            <p className="text-center text-muted-foreground mb-12">Office spaces, regional warehouses, and operational hubs across our network</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-48 rounded-lg border border-border bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center hover:shadow-lg transition-shadow"
                >
                  <span className="text-sm text-muted-foreground">Gallery Image {idx + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-bold text-foreground mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#products" className="text-muted-foreground hover:text-primary transition-colors">Products</a></li>
                <li><a href="#regions" className="text-muted-foreground hover:text-primary transition-colors">Regional Hubs</a></li>
                <li><a href="#media" className="text-muted-foreground hover:text-primary transition-colors">Media</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-4">Services</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Trading Solutions</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Logistics</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Distribution</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Consulting</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-4">Stay Updated</h3>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Localized Contact Info */}
          <div className="rounded-lg bg-muted/50 p-6 mb-12">
            <h3 className="font-bold text-foreground mb-4">Hargeisa Headquarters</h3>
            <div className="grid sm:grid-cols-3 gap-6 text-sm">
              <div>
                <div className="text-muted-foreground mb-1">Address</div>
                <div className="text-foreground">Sheikh Ali Majeerteen Road, Hargeisa, Somaliland</div>
              </div>
              <div>
                <div className="text-muted-foreground mb-1">Phone</div>
                <a href="tel:+252634064000" className="text-primary hover:underline">+252 63 406 4000</a>
              </div>
              <div>
                <div className="text-muted-foreground mb-1">Email</div>
                <a href="mailto:info@samaaletrading.com" className="text-primary hover:underline">info@samaaletrading.com</a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Samaale General Trading Company Limited. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-primary transition-colors">Facebook</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
