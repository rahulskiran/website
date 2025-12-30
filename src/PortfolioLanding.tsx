import React, { useState, useEffect, useRef } from 'react';
import { Code, Palette, Smartphone, Video, TrendingUp, GraduationCap, Eye, Check, MessageCircle, Menu, X, Phone, Mail, MapPin } from 'lucide-react';

const PortfolioLanding: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionsRef.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-x-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-gradient-to-br from-red-50 to-slate-100 pointer-events-none -z-10" />
      <div className="fixed inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-red-200 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-slate-300 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black uppercase tracking-widest text-slate-900">Texnoid</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('studio')} className="text-slate-700 hover:text-red-600 transition-colors font-bold uppercase tracking-wide">Studio</button>
              <button onClick={() => scrollToSection('portfolio')} className="text-slate-700 hover:text-red-600 transition-colors font-bold uppercase tracking-wide">Portfolio</button>
              <button onClick={() => scrollToSection('academy')} className="text-slate-700 hover:text-red-600 transition-colors font-bold uppercase tracking-wide">Academy</button>
              <button onClick={() => scrollToSection('growth-care')} className="text-slate-700 hover:text-red-600 transition-colors font-bold uppercase tracking-wide">Growth Care</button>
              <button className="px-6 py-2.5 rounded-3xl bg-gradient-to-r from-red-600 to-red-700 text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-red-500/20 uppercase tracking-wide">
                Get Started
              </button>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-red-100 bg-white/90 backdrop-blur-md">
            <div className="px-4 py-4 space-y-4">
              <button onClick={() => scrollToSection('studio')} className="block text-slate-700 font-bold uppercase tracking-wide">Studio</button>
              <button onClick={() => scrollToSection('portfolio')} className="block text-slate-700 font-bold uppercase tracking-wide">Portfolio</button>
              <button onClick={() => scrollToSection('academy')} className="block text-slate-700 font-bold uppercase tracking-wide">Academy</button>
              <button onClick={() => scrollToSection('growth-care')} className="block text-slate-700 font-bold uppercase tracking-wide">Growth Care</button>
              <button className="w-full px-6 py-2.5 rounded-3xl bg-gradient-to-r from-red-600 to-red-700 text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-red-500/20 uppercase tracking-wide">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-red-50 border border-red-200 mb-8 pulse-glow">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
            <span className="text-sm font-bold text-red-600 uppercase tracking-wide">Available Now</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black italic uppercase text-slate-900 mb-6 leading-tight tracking-tight">
            Code. Create. <span className="text-red-600">Certify.</span>
          </h1>

          <p className="text-xl text-slate-600 mb-12 max-w-3xl mx-auto underline decoration-red-300">
            Transform your business with our comprehensive digital ecosystem - from custom development to certified talent.
          </p>

          {/* Interactive Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div onClick={() => scrollToSection('studio')} className="group cursor-pointer bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 border border-red-100">
              <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse">
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-wide">The Studio</h3>
              <p className="text-slate-600">Custom development, Shopify stores, mobile apps, and creative solutions.</p>
            </div>

            <div onClick={() => scrollToSection('academy')} className="group cursor-pointer bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 border border-red-100">
              <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-wide">The Academy</h3>
              <p className="text-slate-600">Live-project internships, certifications, and career acceleration programs.</p>
            </div>

            <div onClick={() => scrollToSection('growth-care')} className="group cursor-pointer bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 border border-red-100">
              <div className="w-16 h-16 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-wide">Growth Care</h3>
              <p className="text-slate-600">Dedicated Shopify maintenance and growth retainers for sustained success.</p>
            </div>
          </div>

          {/* Mission Section */}
          <div className="bg-slate-900 rounded-3xl p-12 text-white">
            <h2 className="text-3xl font-black italic uppercase mb-6 tracking-tight">Our Mission</h2>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto underline decoration-red-400">
              To democratize digital excellence by building scalable solutions, nurturing talent through hands-on experience,
              and ensuring every business thrives in the digital economy through dedicated partnership.
            </p>
          </div>
        </div>
      </section>

      {/* Studio Section */}
      <section id="studio" ref={(el) => (sectionsRef.current.studio = el)} className={`py-32 px-4 sm:px-6 lg:px-8 bg-white transition-all duration-1000 ${visibleSections.has('studio') ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black italic uppercase text-slate-900 mb-6 tracking-tight">The Studio</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto underline decoration-red-300">
              Our DNA - comprehensive digital capabilities that bring your vision to life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 border border-slate-200">
              <Code className="w-12 h-12 text-red-600 mb-6 group-hover:animate-pulse" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-wide">Custom Dev</h3>
              <p className="text-slate-600">Full-stack web applications, APIs, and complex systems built with modern technologies.</p>
            </div>

            <div className="group bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 border border-slate-200">
              <Palette className="w-12 h-12 text-red-600 mb-6 group-hover:animate-pulse" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-wide">Shopify/Framer</h3>
              <p className="text-slate-600">E-commerce stores and landing pages that convert visitors into customers.</p>
            </div>

            <div className="group bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 border border-slate-200">
              <Smartphone className="w-12 h-12 text-red-600 mb-6 group-hover:animate-pulse" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-wide">Mobile Apps</h3>
              <p className="text-slate-600">Native and cross-platform mobile applications for iOS and Android.</p>
            </div>

            <div className="group bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 border border-slate-200">
              <Video className="w-12 h-12 text-red-600 mb-6 group-hover:animate-pulse" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-wide">Video Editing</h3>
              <p className="text-slate-600">Professional video content creation and editing for marketing and branding.</p>
            </div>

            <div className="group bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 border border-slate-200">
              <TrendingUp className="w-12 h-12 text-red-600 mb-6 group-hover:animate-pulse" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-wide">Organic Marketing</h3>
              <p className="text-slate-600">SEO, content strategy, and organic growth tactics to boost your online presence.</p>
            </div>

            <div className="group bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 border border-slate-200">
              <GraduationCap className="w-12 h-12 text-red-600 mb-6 group-hover:animate-pulse" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase tracking-wide">Academy</h3>
              <p className="text-slate-600">Training programs and certifications to build your team's technical capabilities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" ref={(el) => (sectionsRef.current.portfolio = el)} className={`py-32 px-4 sm:px-6 lg:px-8 bg-slate-50 transition-all duration-1000 ${visibleSections.has('portfolio') ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black italic uppercase text-slate-900 mb-6 tracking-tight">The Evidence</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto underline decoration-red-300">
              Real projects, real results - showcasing our expertise across industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300">
              <div className="h-64 bg-gradient-to-br from-red-400 to-red-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">E-Commerce Platform</h3>
                <p className="text-slate-600 mb-6">Complete Shopify store with custom integrations and 300% sales increase.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">Shopify</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold">React</span>
                </div>
              </div>
            </div>

            <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300">
              <div className="h-64 bg-gradient-to-br from-slate-600 to-slate-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Mobile Banking App</h3>
                <p className="text-slate-600 mb-6">Secure fintech application with biometric authentication and real-time transactions.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">React Native</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold">Node.js</span>
                </div>
              </div>
            </div>

            <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300">
              <div className="h-64 bg-gradient-to-br from-red-500 to-purple-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Brand Identity System</h3>
                <p className="text-slate-600 mb-6">Complete rebrand with website, mobile app, and marketing materials.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">Figma</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold">Next.js</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Section */}
      <section id="academy" ref={(el) => (sectionsRef.current.academy = el)} className={`py-32 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white transition-all duration-1000 ${visibleSections.has('academy') ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black italic uppercase mb-6 tracking-tight">The Evolution</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto underline decoration-red-400">
              Transform careers through hands-on experience and industry-recognized certifications.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-8 uppercase tracking-wide">Live-Project Internships</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Check className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Real-World Experience</h4>
                    <p className="text-slate-300">Work on actual client projects under expert mentorship.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Check className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Industry Certifications</h4>
                    <p className="text-slate-300">Earn recognized credentials in web development, design, and digital marketing.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Check className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Career Acceleration</h4>
                    <p className="text-slate-300">Fast-track your career with portfolio projects and job placement assistance.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-2xl p-8">
              <h4 className="text-2xl font-bold mb-6 uppercase tracking-wide">Training Cohorts</h4>
              <div className="space-y-4">
                <div className="bg-slate-700 rounded-lg p-4">
                  <h5 className="font-semibold text-red-400">Full-Stack Web Development</h5>
                  <p className="text-slate-300 text-sm">12-week intensive program with React, Node.js, and cloud deployment.</p>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <h5 className="font-semibold text-red-400">UI/UX Design Mastery</h5>
                  <p className="text-slate-300 text-sm">8-week design-focused program with Figma, prototyping, and user research.</p>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <h5 className="font-semibold text-red-400">Digital Marketing Bootcamp</h5>
                  <p className="text-slate-300 text-sm">6-week program covering SEO, social media, and conversion optimization.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Care Section */}
      <section id="growth-care" ref={(el) => (sectionsRef.current['growth-care'] = el)} className={`py-32 px-4 sm:px-6 lg:px-8 bg-white transition-all duration-1000 ${visibleSections.has('growth-care') ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black italic uppercase text-slate-900 mb-6 tracking-tight">Shopify Growth Care</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto underline decoration-red-300">
              Dedicated technical retainers ensuring your Shopify store's continuous optimization and growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-2xl p-8 border-2 border-slate-200 hover:border-red-300 hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2 uppercase tracking-wide">Basic</h3>
                <div className="text-4xl font-black text-red-600 mb-4">$499<span className="text-lg font-normal text-slate-600">/month</span></div>
                <p className="text-slate-600">10 dedicated dev hours</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Store maintenance & updates</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Performance monitoring</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Security patches</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Basic support</li>
              </ul>
              <button className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl hover:scale-105 transition-transform uppercase tracking-wide">
                Choose Basic
              </button>
            </div>

            <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-300 hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                Most Popular
              </div>
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2 uppercase tracking-wide">Growth</h3>
                <div className="text-4xl font-black text-red-600 mb-4">$999<span className="text-lg font-normal text-slate-600">/month</span></div>
                <p className="text-slate-600">25 dedicated dev hours</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Everything in Basic</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Custom feature development</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Conversion optimization</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Priority support</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Monthly strategy calls</li>
              </ul>
              <button className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl hover:scale-105 transition-transform uppercase tracking-wide">
                Choose Growth
              </button>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border-2 border-slate-200 hover:border-red-300 hover:shadow-2xl hover:shadow-red-200/50 hover:scale-105 transition-all duration-300">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2 uppercase tracking-wide">Pro</h3>
                <div className="text-4xl font-black text-red-600 mb-4">$1,999<span className="text-lg font-normal text-slate-600">/month</span></div>
                <p className="text-slate-600">50 dedicated dev hours</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Everything in Growth</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Advanced analytics setup</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Multi-channel integrations</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />Dedicated account manager</li>
                <li className="flex items-center text-slate-700"><Check className="w-5 h-5 text-red-500 mr-3" />24/7 emergency support</li>
              </ul>
              <button className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl hover:scale-105 transition-transform uppercase tracking-wide">
                Choose Pro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-black uppercase tracking-widest">Texnoid</span>
              </div>
              <p className="text-slate-300 mb-6">
                Democratizing digital excellence through comprehensive solutions, talent development, and dedicated partnerships.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 uppercase tracking-wide">Services</h4>
              <ul className="space-y-3 text-slate-300">
                <li><a href="#" className="hover:text-red-400 transition-colors">Custom Development</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Shopify Solutions</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Mobile Apps</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Digital Marketing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 uppercase tracking-wide">Academy</h4>
              <ul className="space-y-3 text-slate-300">
                <li><a href="#" className="hover:text-red-400 transition-colors">Internships</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Certifications</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Training Programs</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Career Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 uppercase tracking-wide">Contact</h4>
              <div className="space-y-3 text-slate-300">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-red-500 mr-3" />
                  <span>+91 8555971257</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-red-500 mr-3" />
                  <span>hello@texnoid.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-red-500 mr-3" />
                  <span>Mumbai, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 text-center">
            <p className="text-slate-400">&copy; 2025 Texnoid Solutions LLP. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918555971257"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/50 hover:scale-110 transition-all duration-300 animate-pulse z-50"
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </a>
    </div>
  );
};

export default PortfolioLanding;