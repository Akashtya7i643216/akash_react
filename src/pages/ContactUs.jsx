import { useState } from 'react'
import './ContactUs.css'

function ContactUs() {
  const [activeTab, setActiveTab] = useState('brand')
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    brandUrl: '',
    products: {
      kwikCheckout: true,
      kwikEngage: false,
      kwikAds: false,
      returnPrime: false,
      kwikShip: false,
      kwikPass: false,
    },
    platform: '',
    comment: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const tabs = [
    { id: 'brand', label: 'Are You A', highlight: 'Brand?' },
    { id: 'customer', label: 'Are You A', highlight: 'Customer?' },
    { id: 'agency', label: 'Are You An', highlight: 'Agency?' },
  ]

  const products = [
    { id: 'kwikCheckout', label: 'KwikCheckout', tooltip: 'Fastest and most intelligent checkout solution' },
    { id: 'kwikEngage', label: 'Kwik Engage' },
    { id: 'kwikAds', label: 'KwikAds' },
    { id: 'returnPrime', label: 'Return Prime' },
    { id: 'kwikShip', label: 'Kwik Ship' },
    { id: 'kwikPass', label: 'Kwik Pass' },
  ]

  const platforms = [
    { value: '', label: 'Select platform' },
    { value: 'shopify', label: 'Shopify' },
    { value: 'woocommerce', label: 'WooCommerce' },
    { value: 'magento', label: 'Magento' },
    { value: 'custom', label: 'Custom Platform' },
    { value: 'other', label: 'Other' },
  ]

  const brandLogos = ['Plix', "Levi's", 'Mivi', 'Libas', 'Blackberrys', 'Caffeine', 'boAt', 'Papa Johns']

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleProductChange = (productId) => {
    setFormData(prev => ({
      ...prev,
      products: {
        ...prev.products,
        [productId]: !prev.products[productId],
      },
    }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (activeTab === 'brand' && !formData.brandUrl.trim()) {
      newErrors.brandUrl = 'Brand URL is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSubmitSuccess(true)
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        brandUrl: '',
        products: {
          kwikCheckout: true,
          kwikEngage: false,
          kwikAds: false,
          returnPrime: false,
          kwikShip: false,
          kwikPass: false,
        },
        platform: '',
        comment: '',
      })
      setTimeout(() => setSubmitSuccess(false), 3000)
    } catch (error) {
      console.error('Submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="content-grid">
          {/* Left Side - Hero Section */}
          <div className="hero-section">
            <h1 className="hero-title">
              The Only D2C Growth<br />
              Partner You'll Ever<br />
              Need.
            </h1>

            {/* Brand Logos */}
            <div className="brand-logos">
              {brandLogos.map((brand, index) => (
                <div key={index} className="brand-logo">
                  <span className="brand-name">{brand}</span>
                </div>
              ))}
            </div>

            {/* Testimonial Card */}
            <div className="testimonial-card">
              <div className="stats-circle">
                <span className="stats-number">72%</span>
                <span className="stats-label">Increased conversion rate by<br />in three months.</span>
              </div>
              
              <div className="testimonial-content">
                <p className="testimonial-text">
                  The platform transformed our<br />
                  <strong>online presence</strong> completely.<br />
                  We're now reaching customers we<br />
                  never could before,
                </p>
                
                <div className="testimonial-author">
                  <div className="author-logo">
                    <span className="mivi-logo">MIVI</span>
                  </div>
                  <div className="author-info">
                    <span className="author-name">Arnav Kishore</span>
                    <span className="author-title">Founder & CEO, Mivi</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="form-container">
            {/* Tab Navigation */}
            <div className="form-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`form-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label} <span className="tab-highlight">{tab.highlight}</span>
                </button>
              ))}
            </div>

            {/* Form */}
            <form className="contact-form" onSubmit={handleSubmit}>
              {/* Name and Phone Row */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <svg className="label-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    className={`form-input ${errors.fullName ? 'error' : ''}`}
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                  />
                  {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <svg className="label-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className={`form-input ${errors.phone ? 'error' : ''}`}
                    placeholder="(+1) 23400 23400"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>

              {/* Email and Brand URL Row */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">
                    <svg className="label-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="yourname@gmail.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <svg className="label-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
                    </svg>
                    Brand URL
                  </label>
                  <input
                    type="text"
                    name="brandUrl"
                    className={`form-input ${errors.brandUrl ? 'error' : ''}`}
                    placeholder="www.xyz.com"
                    value={formData.brandUrl}
                    onChange={handleInputChange}
                  />
                  {errors.brandUrl && <span className="error-message">{errors.brandUrl}</span>}
                </div>
              </div>

              {/* Products Interested In */}
              <div className="form-group full-width">
                <label className="form-label">
                  <svg className="label-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                  </svg>
                  Products Interested In
                </label>
                <div className="products-grid">
                  {products.map((product) => (
                    <label key={product.id} className="checkbox-label">
                      <input
                        type="checkbox"
                        className="checkbox-input"
                        checked={formData.products[product.id]}
                        onChange={() => handleProductChange(product.id)}
                      />
                      <span className="checkbox-custom"></span>
                      <span className="checkbox-text">
                        {product.label}
                        <span className="tooltip-icon" title={product.tooltip || ''}>
                          <svg viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                          </svg>
                        </span>
                      </span>
                      {product.id === 'kwikCheckout' && formData.products.kwikCheckout && (
                        <span className="product-badge">Fastest and most intelligent checkout solution</span>
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* Platform Dropdown */}
              <div className="form-group full-width">
                <label className="form-label">
                  <svg className="label-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
                  </svg>
                  Platform
                </label>
                <div className="select-wrapper">
                  <select
                    name="platform"
                    className="form-select"
                    value={formData.platform}
                    onChange={handleInputChange}
                  >
                    {platforms.map((platform) => (
                      <option key={platform.value} value={platform.value}>
                        {platform.label}
                      </option>
                    ))}
                  </select>
                  <svg className="select-arrow" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>

              {/* Comment Textarea */}
              <div className="form-group full-width">
                <label className="form-label">
                  <svg className="label-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  Any Comment
                </label>
                <textarea
                  name="comment"
                  className="form-textarea"
                  placeholder="Type your message here"
                  value={formData.comment}
                  onChange={handleInputChange}
                  rows={4}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`submit-btn ${isSubmitting ? 'loading' : ''} ${submitSuccess ? 'success' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="btn-loader"></span>
                ) : submitSuccess ? (
                  <>
                    <svg className="success-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Submitted!
                  </>
                ) : (
                  'SUBMIT'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
