import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [securityCode, setSecurityCode] = useState('');
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('Kazakhstan');
  const [city, setCity] = useState('');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  const countries = [
    'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Argentina', 'Armenia', 'Australia', 
    'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 
    'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 
    'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 
    'Cape Verde', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 
    'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti', 
    'Dominica', 'Dominican Republic', 'East Timor', 'Ecuador', 'Egypt', 'El Salvador', 
    'Equatorial Guinea', 'Eritrea', 'Estonia', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 
    'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 
    'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 
    'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 
    'Kenya', 'Kiribati', 'North Korea', 'South Korea', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 
    'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg', 
    'Macedonia', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 
    'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 
    'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 
    'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'Norway', 'Oman', 'Pakistan', 'Palau', 
    'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 
    'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 
    'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe', 
    'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 
    'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Sudan', 'Spain', 'Sri Lanka', 
    'Sudan', 'Suriname', 'Swaziland', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 
    'Tanzania', 'Thailand', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 
    'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 
    'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 
    'Yemen', 'Zambia', 'Zimbabwe'
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-black px-8 py-6">
        <Link to="/" className="flex items-center gap-3 text-white hover:text-gray-300 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <h1 className="text-2xl font-bold">Customize your plan</h1>
        </Link>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column - Payment Form */}
          <div>
            {/* Payment Method Section */}
            <div className="mb-10">
              <h2 className="text-xl font-bold mb-6 text-white">Payment method</h2>
              
              {/* Card Number Input */}
              <div className="bg-zinc-900 rounded-xl p-6 mb-4 flex items-center justify-between border border-gray-800">
                <input
                  type="text"
                  placeholder="Card number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="bg-transparent text-gray-400 text-base outline-none w-full placeholder-gray-600"
                />
                <div className="flex gap-2">
                  <div className="w-10 h-7 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">VISA</span>
                  </div>
                  <div className="w-10 h-7 bg-gradient-to-r from-red-600 to-orange-500 rounded"></div>
                </div>
              </div>

              {/* Expiry and Security Code */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-900 rounded-xl p-6 flex items-center justify-between border border-gray-800">
                  <input
                    type="text"
                    placeholder="Expiry date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="bg-transparent text-gray-400 text-sm outline-none w-full placeholder-gray-600"
                  />
                </div>
                <div className="bg-zinc-900 rounded-xl p-6 flex items-center justify-between border border-gray-800">
                  <input
                    type="text"
                    placeholder="Security code"
                    value={securityCode}
                    onChange={(e) => setSecurityCode(e.target.value)}
                    className="bg-transparent text-gray-400 text-sm outline-none w-2/3 placeholder-gray-600"
                  />
                  <svg className="w-10 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="1.5"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2 10h20"/>
                    <text x="15" y="16" fontSize="8" fill="currentColor" fontWeight="bold">123</text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Billing Address Section */}
            <div>
              <h2 className="text-xl font-bold mb-6 text-white">Billing address</h2>
              
              {/* Full Name */}
              <div className="bg-zinc-900 rounded-xl p-6 mb-4 border border-gray-800">
                <input
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="bg-transparent text-gray-400 text-base outline-none w-full placeholder-gray-600"
                />
              </div>

              {/* Country Dropdown */}
              <div className="relative mb-4">
                <div 
                  className="bg-zinc-900 rounded-xl p-6 flex items-center justify-between cursor-pointer border border-gray-800"
                  onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                >
                  <div className="flex-1">
                    <div className="text-gray-500 text-sm mb-1">Country or region</div>
                    <div className="text-white text-base font-medium">{country}</div>
                  </div>
                  <svg className={`w-5 h-5 text-gray-500 transition-transform ${showCountryDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                
                {/* Dropdown Menu */}
                {showCountryDropdown && (
                  <div className="absolute z-10 w-full mt-2 bg-zinc-900 border border-gray-800 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                    {countries.map((countryName) => (
                      <div
                        key={countryName}
                        className="px-6 py-3 text-gray-300 hover:bg-zinc-800 cursor-pointer transition-colors"
                        onClick={() => {
                          setCountry(countryName);
                          setShowCountryDropdown(false);
                        }}
                      >
                        {countryName}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* City */}
              <div className="bg-zinc-900 rounded-xl p-6 border border-gray-800">
                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="bg-transparent text-gray-400 text-base outline-none w-full placeholder-gray-600"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Plan Details */}
          <div>
            <div className="bg-zinc-900 rounded-3xl border border-gray-800 p-10 shadow-xl relative">
              {/* Popular Badge */}
              <div className="absolute -top-3 right-8 bg-white text-black text-xs font-bold px-4 py-1.5 rounded-full">
                Popular
              </div>

              {/* Plan Title */}
              <h2 className="text-3xl font-bold text-white mb-2">Pro</h2>
              
              {/* Price */}
              <div className="mb-6">
                <span className="text-white text-5xl font-bold">$49</span>
                <span className="text-gray-500 text-lg">/month</span>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                Advanced protection with weekly monitoring to keep your small business secure and compliant.
              </p>

              {/* Subscribe Button */}
              <button className="w-full bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors text-base mb-8">
                Upgrade to Pro
              </button>

              {/* Features Divider */}
              <div className="border-t border-gray-800 pt-8 mb-6">
                <h3 className="text-center text-gray-500 text-sm font-semibold mb-6">Features</h3>
              </div>

              {/* Features List */}
              <div className="space-y-4">
                {/* Feature 1 */}
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-white flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-400 text-base leading-relaxed">
                    Full vulnerability reports
                  </span>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-white flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-400 text-base leading-relaxed">
                    50+ threat detections
                  </span>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-white flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-400 text-base leading-relaxed">
                    Weekly automated scans
                  </span>
                </div>
              </div>

              {/* Pricing Details */}
              <div className="border-t border-gray-800 pt-8 mt-8">
                <div className="flex items-center justify-between">
                  <span className="text-white text-xl font-bold">Total due today</span>
                  <span className="text-white text-xl font-bold">$49.00</span>
                </div>
              </div>

              {/* Terms Text */}
              <p className="text-gray-600 text-xs mt-6 leading-relaxed">
                By subscribing, you authorize NSecurity Inc. to charge you until you cancel, in accordance with the terms up to that point. You also agree to the{' '}
                <a href="#" className="underline hover:text-gray-400">terms of service</a>
                {' '}and{' '}
                <a href="#" className="underline hover:text-gray-400">privacy policy</a>.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}