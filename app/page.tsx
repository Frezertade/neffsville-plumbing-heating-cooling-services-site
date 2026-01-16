'use client'

import { useState } from 'react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const services = [
    {
      title: 'Plumbing Services',
      description: 'Expert plumbing repairs, installations, and emergency services for your home or business.',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
      features: ['Emergency Repairs', 'Leak Detection', 'Water Heater Service', 'Bathroom & Kitchen Plumbing']
    },
    {
      title: 'Heating Systems',
      description: 'Complete heating solutions including furnace repair, installation, and maintenance.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop',
      features: ['Furnace Repair', 'Installation', 'Maintenance', 'Emergency Service']
    },
    {
      title: 'Cooling & AC',
      description: 'Professional air conditioning services to keep your property comfortable year-round.',
      image: 'https://images.unsplash.com/photo-1631545773374-d4d8dfef2a5c?w=400&h=300&fit=crop',
      features: ['AC Repair', 'Installation', 'Maintenance', '24/7 Service']
    },
    {
      title: 'Water Treatment',
      description: 'Comprehensive water treatment solutions for clean, safe water throughout your property.',
      image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop',
      features: ['Water Filtration', 'Softener Systems', 'Quality Testing', 'System Maintenance']
    },
    {
      title: 'Drain & Sewer',
      description: 'Professional drain cleaning and sewer services to keep your systems flowing properly.',
      image: 'https://images.unsplash.com/photo-1609036918017-f5db3cc4e5a2?w=400&h=300&fit=crop',
      features: ['Drain Cleaning', 'Sewer Repair', 'Video Inspection', 'Emergency Service']
    },
    {
      title: 'Water Heaters',
      description: 'Complete water heater services including repair, replacement, and maintenance.',
      image: 'https://images.unsplash.com/photo-1558618047-3dcf7e7c21cc?w=400&h=300&fit=crop',
      features: ['Repair Service', 'New Installation', 'Tank & Tankless', 'Energy Efficient']
    }
  ]

  const testimonials = [
    {
      name: 'Leslie N.',
      text: 'I had to have my water heater looked at, only to find it could have started a fire. Neffsville Plumbing was quick to point out the danger and walked me through everything that needed to happen. I am very happy with the service and how fast they responded.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      name: 'Dana B.',
      text: 'We had a leak at the main shut-off pipe. We called Neffsville on Sunday night and got the answering service. Monday at 7:30 am, we got a call from them that they would be sending out a technician. The awesome technician, Davide, called at 8 am and was professional and efficient.',
      image: 'https://randomuser.me/api/portraits/women/28.jpg'
    },
    {
      name: 'Colin R.',
      text: 'Every single interaction with Neffsville has been fantastic, and I\'ve had a whole lot of interactions due to purchasing a house in disrepair. I\'ve had Neffsville do a replumbing of the entire house, replace the water heater, replace all crawlspace HVAC ducting, service my furnace and more.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      name: 'Mike M.',
      text: 'Neffsville Plumbing & Heating was a great experience. Brian from the sales team, was very knowledgeable, and the service techs, John and Lex were very professional with the installation of the new furnace and AC unit.',
      image: 'https://randomuser.me/api/portraits/men/15.jpg'
    }
  ]

  const serviceAreas = [
    'Akron', 'Brogue', 'Camp Hill', 'Columbia', 'Dallastown', 'Denver',
    'East Petersburg', 'Elizabethtown', 'Enola', 'Ephrata', 'Felton',
    'Grantham', 'Harrisburg', 'Hershey', 'Hummelstown', 'Lancaster',
    'Landisville', 'Lebanon', 'Leola', 'Lititz', 'Manchester', 'Manheim',
    'Mechanicsburg', 'Middletown', 'Millersville', 'Mount Joy', 'Mount Wolf',
    'New Cumberland', 'New Freedom', 'New Holland', 'Palmyra', 'Quarryville',
    'Red Lion', 'Reinholds', 'Stevens', 'Willow Street', 'Windsor', 'Wrightsville'
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-lg fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl md:text-3xl font-bold text-primary-900">
                Neffsville
                <span className="text-accent-500 ml-2">Plumbing, Heating & Cooling</span>
              </h1>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-primary-600 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-700 hover:text-primary-600 font-medium">Services</a>
              <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium">About</a>
              <a href="#testimonials" className="text-gray-700 hover:text-primary-600 font-medium">Reviews</a>
              <a href="#contact" className="text-gray-700 hover:text-primary-600 font-medium">Contact</a>
              <a href="tel:(223) 261-9084" className="bg-accent-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-accent-600 transition duration-300">
                (223) 261-9084
              </a>
            </nav>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-3">
                <a href="#services" className="text-gray-700 hover:text-primary-600 font-medium">Services</a>
                <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium">About</a>
                <a href="#testimonials" className="text-gray-700 hover:text-primary-600 font-medium">Reviews</a>
                <a href="#contact" className="text-gray-700 hover:text-primary-600 font-medium">Contact</a>
                <a href="tel:(223) 261-9084" className="bg-accent-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-accent-600 transition duration-300 text-center">
                  (223) 261-9084
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 bg-gradient-to-r from-primary-900 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-accent-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                24/7 Emergency Service Available
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Top-Rated HVAC & Plumbing In
                <span className="text-accent-400 block">Lancaster County PA</span>
              </h1>
              
              <p className="text-xl mb-8 text-gray-100">
                Trusted since 1940, we deliver professional heating, cooling, and plumbing solutions with upfront pricing and same-day service.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:(223) 261-9084" className="bg-accent-500 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-accent-600 transition duration-300 text-center">
                  Call Now: (223) 261-9084
                </a>
                <a href="#contact" className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-white hover:text-primary-900 transition duration-300 text-center">
                  Get Free Estimate
                </a>
              </div>
              
              <div className="flex items-center mt-8 space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-400">80+</div>
                  <div className="text-sm text-gray-300">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-400">3.5K+</div>
                  <div className="text-sm text-gray-300">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-400">24/7</div>
                  <div className="text-sm text-gray-300">Emergency Service</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&h=600&fit=crop" 
                alt="Professional HVAC and plumbing technician" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-primary-900 p-6 rounded-lg shadow-xl">
                <div className="text-2xl font-bold">Same Day</div>
                <div className="text-sm">Service Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-900 mb-6">
              Complete HVAC & Plumbing Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From emergency repairs to new installations, our certified technicians provide comprehensive solutions for all your heating, cooling, and plumbing needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-primary-900 bg-opacity-50 group-hover:bg-opacity-30 transition duration-300"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 text-accent-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <a href="tel:(223) 261-9084" className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 transition duration-300 block text-center">
                    Get Service Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary-900 mb-6">
                Trusted Since 1940
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Keeping your home or business safe, comfortable, and fully operational means having a team you can trust to deliver the HVAC and plumbing solutions you need. Whether you're seeking same day plumbing repair for an urgent water leak or professional air conditioning replacement for a failing system, Neffsville Plumbing, Heating & Cooling Services has you covered.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Since 1940, our team has proudly served the needs of Lancaster and York County families and business owners. With 24/7 live call operators available to coordinate service and upfront pricing with no overtime charges, you can count on us to provide convenient, cost-effective solutions.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start">
                  <div className="bg-accent-500 text-white p-3 rounded-lg mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-900 mb-2">24/7 Emergency Service</h4>
                    <p className="text-gray-600 text-sm">Round-the-clock availability for urgent repairs</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-accent-500 text-white p-3 rounded-lg mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-900 mb-2">Upfront Pricing</h4>
                    <p className="text-gray-600 text-sm">No surprises - transparent pricing before we start</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-accent-500 text-white p-3 rounded-lg mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-900 mb-2">Licensed & Insured</h4>
                    <p className="text-gray-600 text-sm">Fully certified technicians you can trust</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-accent-500 text-white p-3 rounded-lg mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-primary-900 mb-2">Same-Day Service</h4>
                    <p className="text-gray-600 text-sm">Fast response times when you need us most</p>
                  </div>
                </div>
              </div>
              
              <a href="#contact" className="bg-accent-500 text-white px-8 py-4 rounded-lg font-bold hover:bg-accent-600 transition duration-300 inline-block">
                Get Your Free Estimate
              </a>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1609036918017-f5db3cc4e5a2?w=600&h=800&fit=crop" 
                alt="Professional plumbing and HVAC work" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 bg-accent-500 text-white p-6 rounded-lg shadow-xl">
                <div className="text-center">
                  <div className="text-3xl font-bold">80+</div>
                  <div className="text-sm">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
              Serving Lancaster & York Counties
            </h2>
            <p className="text-lg text-gray-600">
              Proudly providing professional HVAC and plumbing services throughout the region
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-center">
            {serviceAreas.map((area, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow hover:shadow-md transition duration-300">
                <span className="text-primary-900 font-medium">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-900 mb-6">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Over 3,500 satisfied customers trust us with their HVAC and plumbing needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-bold text-primary-900">{testimonial.name}</div>
                    <div className="flex text-accent-500">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">\"" + testimonial.text + "\"</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a href="https://neffsvilleph.com" target="_blank" rel="noopener noreferrer" className="bg-primary-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-primary-700 transition duration-300 inline-block">
              Read More Reviews
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-900 mb-6">
              Get Your Free Estimate Today
            </h2>
            <p className="text-xl text-gray-600">
              Contact us for professional HVAC and plumbing services with upfront pricing
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-primary-900 mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-accent-500 text-white p-3 rounded-lg mr-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-900 mb-1">Phone</h4>
                      <a href="tel:(223) 261-9084" className="text-accent-500 hover:text-accent-600 font-semibold">
                        (223) 261-9084
                      </a>
                      <p className="text-gray-600 text-sm mt-1">24/7 Emergency Service Available</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-accent-500 text-white p-3 rounded-lg mr-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-900 mb-1">Email</h4>
                      <a href="mailto:contact@example.com" className="text-accent-500 hover:text-accent-600">
                        contact@example.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-accent-500 text-white p-3 rounded-lg mr-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-900 mb-1">Service Areas</h4>
                      <p className="text-gray-600">Lancaster County & York County, PA</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h4 className="font-bold text-primary-900 mb-4">Emergency Service</h4>
                  <p className="text-gray-600 mb-4">
                    Need immediate assistance? Our emergency hotline is available 24/7 for urgent plumbing and HVAC issues.
                  </p>
                  <a href="tel:(223) 261-9084" className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition duration-300 inline-block">
                    Emergency Service: (223) 261-9084
                  </a>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-primary-900 mb-6">Request Service</h3>
                
                <form data-netlify="true" name="contact" method="POST" className="space-y-6">
                  <input type="hidden" name="form-name" value="contact" />
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Service Needed *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">Select a service...</option>
                      <option value="plumbing">Plumbing Services</option>
                      <option value="heating">Heating Services</option>
                      <option value="cooling">Cooling/AC Services</option>
                      <option value="water-treatment">Water Treatment</option>
                      <option value="drain-sewer">Drain & Sewer</option>
                      <option value="emergency">Emergency Service</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Describe Your Issue *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Please describe the service you need or any issues you're experiencing..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-accent-500 text-white py-4 px-6 rounded-lg text-lg font-bold hover:bg-accent-600 transition duration-300"
                  >
                    Request Free Estimate
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-4">
                Neffsville <span className="text-accent-400">Plumbing, Heating & Cooling</span>
              </h3>
              <p className="text-gray-300 mb-6">
                Serving Lancaster and York Counties since 1940 with professional HVAC and plumbing services. Licensed, insured, and available 24/7 for emergencies.
              </p>
              
              <div className="flex space-x-4">
                <a href="#" className="bg-primary-800 p-3 rounded-lg hover:bg-primary-700 transition duration-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="bg-primary-800 p-3 rounded-lg hover:bg-primary-700 transition duration-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="bg-primary-800 p-3 rounded-lg hover:bg-primary-700 transition duration-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#services" className="hover:text-accent-400 transition duration-300">Plumbing Services</a></li>
                <li><a href="#services" className="hover:text-accent-400 transition duration-300">Heating Systems</a></li>
                <li><a href="#services" className="hover:text-accent-400 transition duration-300">Cooling & AC</a></li>
                <li><a href="#services" className="hover:text-accent-400 transition duration-300">Water Treatment</a></li>
                <li><a href="#services" className="hover:text-accent-400 transition duration-300">Drain & Sewer</a></li>
                <li><a href="#services" className="hover:text-accent-400 transition duration-300">Emergency Service</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <div className="space-y-3 text-gray-300">
                <div>
                  <span className="font-medium">Phone:</span>
                  <br />
                  <a href="tel:(223) 261-9084" className="text-accent-400 hover:text-accent-300">
                    (223) 261-9084
                  </a>
                </div>
                <div>
                  <span className="font-medium">Email:</span>
                  <br />
                  <a href="mailto:contact@example.com" className="text-accent-400 hover:text-accent-300">
                    contact@example.com
                  </a>
                </div>
                <div>
                  <span className="font-medium">Service Areas:</span>
                  <br />
                  <span>Lancaster & York Counties, PA</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-primary-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 mb-4 md:mb-0">
                <p>&copy; 2026 Neffsville Plumbing, Heating & Cooling Services. All rights reserved.</p>
                <p className="text-sm mt-1">Licensed, Bonded & Insured | Available 24/7 for Emergencies</p>
              </div>
              <div className="text-sm text-gray-400">
                <a href="https://neffsvilleph.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-400 transition duration-300">
                  Visit Original Website
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}