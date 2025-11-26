import React, { useState, useEffect } from 'react';

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState('vulnerability');
  const [activeStep, setActiveStep] = useState(1);
  const [openFaq, setOpenFaq] = useState(null);

  // Добавляем плавную прокрутку при клике на якорные ссылки
  useEffect(() => {
    const handleSmoothScroll = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;
      
      const href = target.getAttribute('href');
      if (!href || href === '#') return;
      
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  const faqs = {
    1: {
      question: 'What is NSecurity designed for?',
      answer: 'NSecurity is a SaaS platform designed for small and medium-sized businesses that need professional-grade web security without the complexity or cost of enterprise solutions. We automatically scan your website for 50+ types of vulnerabilities, prioritize threats by business impact, and provide clear, actionable guidance to fix them — no technical expertise required.'
    },
    2: {
      question: 'Do I need technical knowledge to use it?',
      answer: 'Absolutely not. NSecurity is specifically built for business owners, not IT professionals. Simply paste your website URL, and we handle the rest. Our reports are written in plain business language, explaining what\'s wrong, why it matters to your revenue and reputation, and exactly how to fix it with step-by-step guides.'
    },
    3: {
      question: 'How does the scanning technology work?',
      answer: 'Our platform uses advanced automated vulnerability scanning that checks for SQL injection, cross-site scripting (XSS), outdated libraries, SSL issues, weak authentication, and 45+ other security threats. We continuously update our detection algorithms based on the latest OWASP standards and emerging threats, ensuring your website is protected against both known and new vulnerabilities.'
    },
    4: {
      question: 'What types of websites can you scan?',
      answer: 'NSecurity works with all standard websites and web applications, including e-commerce stores, WordPress sites, custom-built platforms, SaaS applications, and business websites. We support HTTPS and HTTP protocols and can scan both public-facing sites and sites behind basic authentication (with your credentials).'
    },
    5: {
      question: 'Is there a free plan available?',
      answer: 'Yes! Our FREE plan includes one complete security scan showing your top 5 vulnerabilities and overall security score. It\'s perfect for getting started and understanding your current security posture. For ongoing protection with weekly or daily scans, full reports, and priority support, explore our paid plans starting at $49/month.'
    },
    6: {
      question: 'Can I use this for business purposes?',
      answer: 'Absolutely. NSecurity is specifically designed for business use — from solo entrepreneurs to growing companies with multiple websites. Our reports are suitable for compliance audits, insurance requirements, client demonstrations, and internal security documentation. Business and Enterprise plans include features like team collaboration, custom reports, and API access.'
    }
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const useCases = {
    vulnerability: {
      title: 'Vulnerability Detection',
      description: 'NSecurity Scan We\'ve detected 5 vulnerabilities on your e-commerce platform.',
      image: '/usecase1.png'
    },
    compliance: {
      title: 'Compliance Monitoring',
      description: 'Stay compliant without the complexity and endless paperwork.',
      image: '/usecase2.png'
    },
    realtime: {
      title: 'Real-time Monitoring',
      description: 'Sleep soundly while we watch over your digital assets 24/7.',
      image: '/usecase3.png'
    },
    risk: {
      title: 'Risk Assessment',
      description: 'Know exactly where you stand and what needs attention first.',
      image: '/usecase4.png'
    }
  };

  const steps = {
    1: '/step1.png',
    2: '/step2.png',
    3: '/step3.png'
  };

  return (
    <div className="scroll-smooth">
      {/* Hero Section */}
      <div className="min-h-screen bg-cover bg-center bg-no-repeat relative" 
           style={{backgroundImage: "url('/background.jpg')"}}>
        
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Content */}
        <div className="relative z-10">
          
          {/* Navigation */}
          <nav className="absolute top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-between px-8 py-6 border-b border-gray-800">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Logo" className="w-8 h-8 rounded" />
              <span className="text-white text-xl font-bold" style={{fontFamily: 'Roboto, sans-serif'}}>
                Message
              </span>
            </div>
            
            <div className="flex items-center gap-8 text-white">
              <a href="#about" className="hover:opacity-80 transition-opacity" style={{fontFamily: 'Roboto, sans-serif'}}>About</a>
              <a href="#features" className="hover:opacity-80 transition-opacity" style={{fontFamily: 'Roboto, sans-serif'}}>Features</a>
              <a href="#testimonials" className="hover:opacity-80 transition-opacity" style={{fontFamily: 'Roboto, sans-serif'}}>Testimonials</a>
              <a href="#pricing" className="hover:opacity-80 transition-opacity" style={{fontFamily: 'Roboto, sans-serif'}}>Pricing</a>
              <a href="#faq" className="hover:opacity-80 transition-opacity" style={{fontFamily: 'Roboto, sans-serif'}}>FAQ</a>
              <a href="/scan" className="font-bold hover:opacity-80 transition-opacity" style={{fontFamily: 'Roboto, sans-serif'}}>Get Started</a>
            </div>
          </nav>

          {/* Hero Section */}
          <div className="flex flex-col items-center justify-center text-center px-4 min-h-screen">
            <h1 className="text-white text-6xl font-bold mb-6 max-w-4xl leading-tight" 
                style={{fontFamily: 'Roboto, sans-serif', fontWeight: 900}}>
              One click. Complete protection. Zero technical hassle.
            </h1>
            
            <p className="text-white text-lg mb-8 opacity-90" style={{fontFamily: 'Roboto, sans-serif'}}>
              Stop hackers before they stop your business<br/>
              — automated security made simple.
            </p>
            
            <a href="/scan">
              <button className="bg-white text-gray-800 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
                      style={{fontFamily: 'Roboto, sans-serif'}}>
                NSecurity
              </button>
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white flex flex-col items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
            <span className="text-sm opacity-80" style={{fontFamily: 'Roboto, sans-serif'}}>Scroll to explore</span>
          </div>
          
        </div>
      </div>

      {/* Features Section */}
      <div id="about" className="bg-black py-20 px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="mb-4">
            <p className="text-gray-400 text-sm mb-2" style={{fontFamily: 'Roboto, sans-serif'}}>
              • Introducing Message
            </p>
            <h2 className="text-white text-4xl font-bold max-w-2xl" 
                style={{fontFamily: 'Roboto, sans-serif', fontWeight: 700}}>
              Harness invisible power to secure your business faster, protect deeper, and save resources.
            </h2>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            
            {/* Feature 1 - Instant Security */}
            <div className="bg-zinc-900 rounded-lg overflow-hidden">
              <div className="h-48 bg-cover bg-center" 
                   style={{backgroundImage: "url('/feature1.png')"}}>
              </div>
              <div className="p-6">
                <h3 className="text-white text-xl font-bold mb-3" 
                    style={{fontFamily: 'Roboto, sans-serif'}}>
                  Instant Security
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed" 
                   style={{fontFamily: 'Roboto, sans-serif'}}>
                  Automated scans and real-time alerts turn complex security into seconds — your protection system works 24/7 so you can focus on growth.
                </p>
              </div>
            </div>

            {/* Feature 2 - Clear Insights */}
            <div className="bg-zinc-900 rounded-lg overflow-hidden">
              <div className="h-48 bg-cover bg-center" 
                   style={{backgroundImage: "url('/feature2.png')"}}>
              </div>
              <div className="p-6">
                <h3 className="text-white text-xl font-bold mb-3" 
                    style={{fontFamily: 'Roboto, sans-serif'}}>
                  Clear Insights
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed" 
                   style={{fontFamily: 'Roboto, sans-serif'}}>
                  Reports and alerts written with clarity and precision — the intelligence of enterprise security without the complexity.
                </p>
              </div>
            </div>

            {/* Feature 3 - Silent Guardian */}
            <div className="bg-zinc-900 rounded-lg overflow-hidden">
              <div className="h-48 bg-cover bg-center" 
                   style={{backgroundImage: "url('/feature3.png')"}}>
              </div>
              <div className="p-6">
                <h3 className="text-white text-xl font-bold mb-3" 
                    style={{fontFamily: 'Roboto, sans-serif'}}>
                  Silent Guardian
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed" 
                   style={{fontFamily: 'Roboto, sans-serif'}}>
                  Always present to keep you protected — notifications, recommendations, and insights right when you need them.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Use Cases Section */}
      <div id="features" className="bg-black py-20 px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="mb-8">
            <p className="text-gray-400 text-sm mb-2" style={{fontFamily: 'Roboto, sans-serif'}}>
              • Use cases
            </p>
            <h2 className="text-white text-4xl font-bold max-w-3xl" 
                style={{fontFamily: 'Roboto, sans-serif', fontWeight: 700}}>
              Different paths to explore all guided by one silent guardian.
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex gap-8 mb-12 border-b border-gray-800">
            <button 
              onClick={() => setActiveTab('vulnerability')}
              className={`pb-4 px-2 text-base transition-colors ${
                activeTab === 'vulnerability' 
                  ? 'text-white border-b-2 border-white font-bold' 
                  : 'text-gray-500 hover:text-gray-300'
              }`}
              style={{fontFamily: 'Roboto, sans-serif'}}>
              Vulnerability Detection
            </button>
            <button 
              onClick={() => setActiveTab('compliance')}
              className={`pb-4 px-2 text-base transition-colors ${
                activeTab === 'compliance' 
                  ? 'text-white border-b-2 border-white font-bold' 
                  : 'text-gray-500 hover:text-gray-300'
              }`}
              style={{fontFamily: 'Roboto, sans-serif'}}>
              Compliance Monitoring
            </button>
            <button 
              onClick={() => setActiveTab('realtime')}
              className={`pb-4 px-2 text-base transition-colors ${
                activeTab === 'realtime' 
                  ? 'text-white border-b-2 border-white font-bold' 
                  : 'text-gray-500 hover:text-gray-300'
              }`}
              style={{fontFamily: 'Roboto, sans-serif'}}>
              Real-time Monitoring
            </button>
            <button 
              onClick={() => setActiveTab('risk')}
              className={`pb-4 px-2 text-base transition-colors ${
                activeTab === 'risk' 
                  ? 'text-white border-b-2 border-white font-bold' 
                  : 'text-gray-500 hover:text-gray-300'
              }`}
              style={{fontFamily: 'Roboto, sans-serif'}}>
              Risk Assessment
            </button>
          </div>

          {/* Tab Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left side - Image */}
            <div className="relative">
              <img 
                src={useCases[activeTab].image} 
                alt={useCases[activeTab].title}
                className="w-full h-auto rounded-lg"
              />
            </div>

            {/* Right side - Content */}
            <div>
              <p className="text-gray-400 text-sm mb-3" style={{fontFamily: 'Roboto, sans-serif'}}>
                {useCases[activeTab].title}
              </p>
              <h3 className="text-white text-3xl font-bold mb-8" 
                  style={{fontFamily: 'Roboto, sans-serif', fontWeight: 700}}>
                {useCases[activeTab].description}
              </h3>
              <a href="/scan">
                <button className="bg-white text-gray-800 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
                        style={{fontFamily: 'Roboto, sans-serif'}}>
                  NSecurity
                </button>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-black py-20 px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="mb-12">
            <p className="text-gray-400 text-sm mb-2" style={{fontFamily: 'Roboto, sans-serif'}}>
              • How It Works
            </p>
            <h2 className="text-white text-4xl font-bold max-w-3xl" 
                style={{fontFamily: 'Roboto, sans-serif', fontWeight: 700}}>
              One URL to begin, three steps to security.
            </h2>
          </div>

          {/* Steps Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            
            {/* Left side - Image */}
            <div className="relative">
              <img 
                src={steps[activeStep]} 
                alt={`Step ${activeStep}`}
                className="w-full h-auto"
              />
            </div>

            {/* Right side - Steps List */}
            <div className="space-y-0">
              
              {/* Step 1 */}
              <div 
                onClick={() => setActiveStep(1)}
                className={`cursor-pointer border-l-2 pl-8 py-6 transition-all ${
                  activeStep === 1 ? 'border-white' : 'border-gray-800'
                }`}>
                <div className="flex items-start gap-4 mb-3">
                  <svg className={`w-6 h-6 flex-shrink-0 mt-1 ${activeStep === 1 ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <div>
                    <h3 className={`text-xl font-bold mb-2 ${
                      activeStep === 1 ? 'text-white' : 'text-gray-600'
                    }`} style={{fontFamily: 'Roboto, sans-serif'}}>
                      1 – Scan
                    </h3>
                    <p className={`text-sm leading-relaxed ${
                      activeStep === 1 ? 'text-gray-300' : 'text-gray-600'
                    }`} style={{fontFamily: 'Roboto, sans-serif'}}>
                      Enter your website URL. Our AI-powered scanner begins analyzing 50+ vulnerability types in seconds.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div 
                onClick={() => setActiveStep(2)}
                className={`cursor-pointer border-l-2 pl-8 py-6 transition-all ${
                  activeStep === 2 ? 'border-white' : 'border-gray-800'
                }`}>
                <div className="flex items-start gap-4 mb-3">
                  <svg className={`w-6 h-6 flex-shrink-0 mt-1 ${activeStep === 2 ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <div>
                    <h3 className={`text-xl font-bold mb-2 ${
                      activeStep === 2 ? 'text-white' : 'text-gray-600'
                    }`} style={{fontFamily: 'Roboto, sans-serif'}}>
                      2 – Analyze
                    </h3>
                    <p className={`text-sm leading-relaxed ${
                      activeStep === 2 ? 'text-gray-300' : 'text-gray-600'
                    }`} style={{fontFamily: 'Roboto, sans-serif'}}>
                      The system prioritizes threats by business impact, translating technical risks into clear action items.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div 
                onClick={() => setActiveStep(3)}
                className={`cursor-pointer border-l-2 pl-8 py-6 transition-all ${
                  activeStep === 3 ? 'border-white' : 'border-gray-800'
                }`}>
                <div className="flex items-start gap-4 mb-3">
                  <svg className={`w-6 h-6 flex-shrink-0 mt-1 ${activeStep === 3 ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div>
                    <h3 className={`text-xl font-bold mb-2 ${
                      activeStep === 3 ? 'text-white' : 'text-gray-600'
                    }`} style={{fontFamily: 'Roboto, sans-serif'}}>
                      3 – Protect
                    </h3>
                    <p className={`text-sm leading-relaxed ${
                      activeStep === 3 ? 'text-gray-300' : 'text-gray-600'
                    }`} style={{fontFamily: 'Roboto, sans-serif'}}>
                      Follow step-by-step guidance to fix vulnerabilities — or connect with our remediation partners for hands-off security.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-black py-20 px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="mb-12">
            <p className="text-gray-400 text-sm mb-4" style={{fontFamily: 'Roboto, sans-serif'}}>
              • Benefits
            </p>
            <h2 className="text-white text-4xl font-bold max-w-3xl" 
                style={{fontFamily: 'Roboto, sans-serif', fontWeight: 700}}>
              Invisible power at your side <span className="text-gray-500">delivering tangible protection every day.</span>
            </h2>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Benefit 1 - Threats Eliminated */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <div className="w-16 h-16 rounded-full border border-gray-700 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-white text-xl font-bold mb-3" 
                  style={{fontFamily: 'Roboto, sans-serif'}}>
                Threats Eliminated
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Automatically detect and neutralize vulnerabilities before attackers find them — proactive defense that works 24/7.
              </p>
            </div>

            {/* Benefit 2 - Compliance Made Simple */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <div className="w-16 h-16 rounded-full border border-gray-700 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-white text-xl font-bold mb-3" 
                  style={{fontFamily: 'Roboto, sans-serif'}}>
                Compliance Made Simple
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Meet industry standards effortlessly — GDPR, PCI DSS, OWASP compliance tracking built in and automated.
              </p>
            </div>

            {/* Benefit 3 - Zero Downtime */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <div className="w-16 h-16 rounded-full border border-gray-700 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-white text-xl font-bold mb-3" 
                  style={{fontFamily: 'Roboto, sans-serif'}}>
                Zero Downtime
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Stay online with confidence through continuous monitoring that catches issues before they impact customers.
              </p>
            </div>

            {/* Benefit 4 - Expert Guidance */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <div className="w-16 h-16 rounded-full border border-gray-700 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-white text-xl font-bold mb-3" 
                  style={{fontFamily: 'Roboto, sans-serif'}}>
                Expert Guidance
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Transform complex security reports into crystal-clear action plans — no technical degree required.
              </p>
            </div>

            {/* Benefit 5 - Always Protected */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <div className="w-16 h-16 rounded-full border border-gray-700 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-white text-xl font-bold mb-3" 
                  style={{fontFamily: 'Roboto, sans-serif'}}>
                Always Protected
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Your silent guardian, monitoring threats around the clock so you can focus on growing your business.
              </p>
            </div>

            {/* Benefit 6 - Enterprise Security */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <div className="w-16 h-16 rounded-full border border-gray-700 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-white text-xl font-bold mb-3" 
                  style={{fontFamily: 'Roboto, sans-serif'}}>
                Enterprise Security
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Access fortune 500-level protection at a fraction of the cost — powerful security that fits your budget.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div id="testimonials" className="bg-black py-20 px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="mb-12">
            <p className="text-gray-400 text-sm mb-4" style={{fontFamily: 'Roboto, sans-serif'}}>
              • Testimonials
            </p>
            <h2 className="text-white text-4xl font-bold max-w-3xl" 
                style={{fontFamily: 'Roboto, sans-serif', fontWeight: 700}}>
              What others whisper <span className="text-gray-500">about this project</span>
            </h2>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Testimonial 1 */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <p className="text-white text-base mb-8 leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                The message is very simple – I would try, I would look at the detail
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-bold" style={{fontFamily: 'Roboto, sans-serif'}}>
                    Ivan Doronin
                  </h4>
                  <p className="text-gray-500 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                    AI Progrs & PM
                  </p>
                </div>
                <span className="text-gray-600 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                  1/4
                </span>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <p className="text-white text-base mb-8 leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                I think we can get a good deal there I as I have a Business club that we make business owners to build companies which mean they will need ur service.
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-bold" style={{fontFamily: 'Roboto, sans-serif'}}>
                    Marwan Osama
                  </h4>
                  <p className="text-gray-500 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                    Founder of BWC
                  </p>
                </div>
                <span className="text-gray-600 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                  2/4
                </span>
              </div>
            </div>

          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-end gap-4 mt-8">
            <button className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center hover:border-gray-600 transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center hover:border-gray-600 transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Pricing Section */}
      <div id="pricing" className="bg-black py-20 px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="mb-12">
            <p className="text-gray-400 text-sm mb-4" style={{fontFamily: 'Roboto, sans-serif'}}>
              • Pricing
            </p>
            <h2 className="text-white text-4xl font-bold max-w-3xl mb-8" 
                style={{fontFamily: 'Roboto, sans-serif', fontWeight: 700}}>
              Choose the plan <span className="text-gray-500">that matches your ambition</span>
            </h2>
            
            {/* Toggle */}
            <div className="flex items-center gap-4">
              <span className="text-white text-lg" style={{fontFamily: 'Roboto, sans-serif'}}>Monthly</span>
              <div className="relative w-14 h-7 bg-gray-700 rounded-full cursor-pointer">
                <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full"></div>
              </div>
              <span className="text-white text-lg" style={{fontFamily: 'Roboto, sans-serif'}}>Yearly</span>
              <span className="text-white text-sm px-3 py-1 border border-gray-700 rounded-full" 
                    style={{fontFamily: 'Roboto, sans-serif'}}>
                20% OFF
              </span>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Starter Plan */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <h3 className="text-white text-2xl font-bold mb-2" 
                  style={{fontFamily: 'Roboto, sans-serif'}}>
                Starter
              </h3>
              <div className="mb-6">
                <span className="text-white text-5xl font-bold" style={{fontFamily: 'Roboto, sans-serif'}}>
                  $0
                </span>
                <span className="text-gray-500 text-lg" style={{fontFamily: 'Roboto, sans-serif'}}>
                  /month
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Perfect to discover vulnerabilities and get started with automated security scanning.
              </p>
              <a href="/scan" className="block">
                <button className="w-full bg-transparent border border-gray-700 text-white px-6 py-3 rounded-full font-bold hover:border-gray-600 transition-colors mb-8"
                        style={{fontFamily: 'Roboto, sans-serif'}}>
                  Start for Free
                </button>
              </a>
              
              <div className="border-t border-gray-800 pt-6">
                <p className="text-gray-500 text-sm mb-4" style={{fontFamily: 'Roboto, sans-serif'}}>
                  Features
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-400 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                      1 one-time security scan
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-400 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                      Top 5 vulnerabilities report
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-400 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                      Basic threat detection
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pro Plan */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors relative">
              <div className="absolute -top-3 right-8 bg-white text-black text-xs font-bold px-3 py-1 rounded-full"
                   style={{fontFamily: 'Roboto, sans-serif'}}>
                Popular
              </div>
              <h3 className="text-white text-2xl font-bold mb-2" 
                  style={{fontFamily: 'Roboto, sans-serif'}}>
                Pro
              </h3>
              <div className="mb-6">
                <span className="text-white text-5xl font-bold" style={{fontFamily: 'Roboto, sans-serif'}}>
                  $49
                </span>
                <span className="text-gray-500 text-lg" style={{fontFamily: 'Roboto, sans-serif'}}>
                  /month
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Advanced protection with weekly monitoring to keep your small business secure and compliant.
              </p>
              <a href="/pricing" className="block">
                <button className="w-full bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors mb-8"
                        style={{fontFamily: 'Roboto, sans-serif'}}>
                  Upgrade to Pro
                </button>
              </a>
              
              <div className="border-t border-gray-800 pt-6">
                <p className="text-gray-500 text-sm mb-4" style={{fontFamily: 'Roboto, sans-serif'}}>
                  Features
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-400 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                      Full vulnerability reports
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-400 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                      50+ threat detections
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-400 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                      Weekly automated scans
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Plan */}
            <div className="border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-colors">
              <h3 className="text-white text-2xl font-bold mb-2" 
                  style={{fontFamily: 'Roboto, sans-serif'}}>
                Business
              </h3>
              <div className="mb-6">
                <span className="text-white text-5xl font-bold" style={{fontFamily: 'Roboto, sans-serif'}}>
                  $149
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Complete security suite with daily monitoring to scale confidently and handle multiple websites.
              </p>
              <a href="/business" className="block">
                <button className="w-full bg-transparent border border-gray-700 text-white px-6 py-3 rounded-full font-bold hover:border-gray-600 transition-colors mb-8"
                        style={{fontFamily: 'Roboto, sans-serif'}}>
                  Upgrade to Business
                </button>
              </a>
              
              <div className="border-t border-gray-800 pt-6">
                <p className="text-gray-500 text-sm mb-4" style={{fontFamily: 'Roboto, sans-serif'}}>
                  Features
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-400 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                      Up to 5 websites protected
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-400 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                      Comprehensive reports
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-400 text-sm" style={{fontFamily: 'Roboto, sans-serif'}}>
                      Advanced compliance tracking
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* FAQ Section with Accordion */}
      <div id="faq" className="bg-black py-20 px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="mb-12">
            <p className="text-gray-400 text-sm mb-4" style={{fontFamily: 'Roboto, sans-serif'}}>
              • FAQ
            </p>
            <h2 className="text-white text-4xl font-bold max-w-3xl" 
                style={{fontFamily: 'Roboto, sans-serif', fontWeight: 700}}>
              Your questions, <span className="text-gray-500">answered with clarity</span>
            </h2>
          </div>

          {/* FAQ Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Column */}
            <div className="space-y-6">
              
              {/* FAQ 1 */}
              <div className="border-b border-gray-800 pb-6">
                <div 
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleFaq(1)}>
                  <h3 className="text-white text-lg font-bold pr-4" 
                      style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[1].question}
                  </h3>
                  <svg className="w-6 h-6 text-white flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {openFaq === 1 ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    )}
                  </svg>
                </div>
                {openFaq === 1 && (
                  <p className="text-gray-400 text-sm mt-4 leading-relaxed" style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[1].answer}
                  </p>
                )}
              </div>

              {/* FAQ 2 */}
              <div className="border-b border-gray-800 pb-6">
                <div 
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleFaq(2)}>
                  <h3 className="text-white text-lg font-bold pr-4" 
                      style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[2].question}
                  </h3>
                  <svg className="w-6 h-6 text-white flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {openFaq === 2 ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    )}
                  </svg>
                </div>
                {openFaq === 2 && (
                  <p className="text-gray-400 text-sm mt-4 leading-relaxed" style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[2].answer}
                  </p>
                )}
              </div>

              {/* FAQ 3 */}
              <div className="border-b border-gray-800 pb-6">
                <div 
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleFaq(3)}>
                  <h3 className="text-white text-lg font-bold pr-4" 
                      style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[3].question}
                  </h3>
                  <svg className="w-6 h-6 text-white flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {openFaq === 3 ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    )}
                  </svg>
                </div>
                {openFaq === 3 && (
                  <p className="text-gray-400 text-sm mt-4 leading-relaxed" style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[3].answer}
                  </p>
                )}
              </div>

            </div>

            {/* Right Column */}
            <div className="space-y-6">
              
              {/* FAQ 4 */}
              <div className="border-b border-gray-800 pb-6">
                <div 
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleFaq(4)}>
                  <h3 className="text-white text-lg font-bold pr-4" 
                      style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[4].question}
                  </h3>
                  <svg className="w-6 h-6 text-white flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {openFaq === 4 ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    )}
                  </svg>
                </div>
                {openFaq === 4 && (
                  <p className="text-gray-400 text-sm mt-4 leading-relaxed" style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[4].answer}
                  </p>
                )}
              </div>

              {/* FAQ 5 */}
              <div className="border-b border-gray-800 pb-6">
                <div 
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleFaq(5)}>
                  <h3 className="text-white text-lg font-bold pr-4" 
                      style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[5].question}
                  </h3>
                  <svg className="w-6 h-6 text-white flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {openFaq === 5 ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    )}
                  </svg>
                </div>
                {openFaq === 5 && (
                  <p className="text-gray-400 text-sm mt-4 leading-relaxed" style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[5].answer}
                  </p>
                )}
              </div>

              {/* FAQ 6 */}
              <div className="border-b border-gray-800 pb-6">
                <div 
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleFaq(6)}>
                  <h3 className="text-white text-lg font-bold pr-4" 
                      style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[6].question}
                  </h3>
                  <svg className="w-6 h-6 text-white flex-shrink-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {openFaq === 6 ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    )}
                  </svg>
                </div>
                {openFaq === 6 && (
                  <p className="text-gray-400 text-sm mt-4 leading-relaxed" style={{fontFamily: 'Roboto, sans-serif'}}>
                    {faqs[6].answer}
                  </p>
                )}
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div id="cta" className="bg-black py-20 px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* CTA Card */}
          <div className="relative rounded-2xl overflow-hidden" style={{height: '400px'}}>
            {/* Background Image with Gradient Overlay */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-teal-700/50"></div>
              <img 
                src="/cta-background.jpg" 
                alt="Security Background" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center px-12">
              <h2 className="text-white text-5xl font-bold mb-4 max-w-2xl leading-tight" 
                  style={{fontFamily: 'Roboto, sans-serif', fontWeight: 700}}>
                Step into secure future, guided by intelligent protection
              </h2>
              
              <p className="text-white text-lg mb-8 max-w-xl opacity-90" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Experience peace of mind right now. Just dive in and see what automated security can do for your business.
              </p>
              
              <div>
                <a href="/scan">
                  <button className="bg-white text-gray-800 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
                          style={{fontFamily: 'Roboto, sans-serif'}}>
                    Try It Now
                  </button>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-16 px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Left Column - Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded" />
                <span className="text-white text-2xl font-bold" style={{fontFamily: 'Roboto, sans-serif'}}>
                  NSecurity
                </span>
              </div>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md" 
                 style={{fontFamily: 'Roboto, sans-serif'}}>
                Protect your business from cyber threats with automated security scanning. Enterprise-level protection designed for small businesses.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-4 mb-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
              
              <p className="text-gray-500 text-xs" style={{fontFamily: 'Roboto, sans-serif'}}>
                Created by <span className="text-white font-semibold">NSecurity Team</span>
              </p>
            </div>

            {/* Right Column - Navigation */}
            <div className="flex justify-start md:justify-center">
              <div>
                <h4 className="text-white font-bold mb-6 text-lg" style={{fontFamily: 'Roboto, sans-serif'}}>
                  Navigation
                </h4>
                <ul className="space-y-3">
                  <li>
                    <a href="#about" className="text-gray-400 hover:text-white text-sm transition-colors" 
                       style={{fontFamily: 'Roboto, sans-serif'}}>
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#features" className="text-gray-400 hover:text-white text-sm transition-colors" 
                       style={{fontFamily: 'Roboto, sans-serif'}}>
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#testimonials" className="text-gray-400 hover:text-white text-sm transition-colors" 
                       style={{fontFamily: 'Roboto, sans-serif'}}>
                      Testimonials
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="text-gray-400 hover:text-white text-sm transition-colors" 
                       style={{fontFamily: 'Roboto, sans-serif'}}>
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="text-gray-400 hover:text-white text-sm transition-colors" 
                       style={{fontFamily: 'Roboto, sans-serif'}}>
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="/scan" className="text-gray-400 hover:text-white text-sm transition-colors font-bold" 
                       style={{fontFamily: 'Roboto, sans-serif'}}>
                      Get Started
                    </a>
                  </li>
                </ul>
              </div>
            </div>

          </div>

        </div>
      </footer>
    </div>
  );
}