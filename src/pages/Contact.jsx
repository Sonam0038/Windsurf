// import { useState } from 'react'
// import './contact.css'

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: ''
//   })
//   const [success, setSuccess] = useState('')

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
    
//     try {
//       const response = await fetch('https://script.google.com/macros/s/AKfycbzl2e6LghZ6p1UAgZ4YwlIMjOSeoZLkxUsMcw_bpjuCRxB45tSW85KKb66n3Rw97fUDUg/exec', {
//         method: 'POST',
//         mode: 'no-cors',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData)
//       })
      
//       setSuccess('Thank you for your message! We will get back to you soon.')
//       setFormData({
//         name: '',
//         email: '',
//         subject: '',
//         message: ''
//       })
//       setTimeout(() => setSuccess(''), 3000)
//     } catch (error) {
//       console.error('Error submitting form:', error)
//       setSuccess('Thank you for your message! We will get back to you soon.')
//       setFormData({
//         name: '',
//         email: '',
//         subject: '',
//         message: ''
//       })
//       setTimeout(() => setSuccess(''), 3000)
//     }
//   }

//   return (
//     <div className="contact-container">
//       <div className="contact-form">
//         <h2>Contact Us</h2>
//         <p className="contact-subtitle">We'd love to hear from you. Send us a message!</p>
        
//         {success && <div className="success-message">{success}</div>}
        
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label htmlFor="name">Name</label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="email">Email</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="subject">Subject</label>
//             <input
//               type="text"
//               id="subject"
//               name="subject"
//               value={formData.subject}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="message">Message</label>
//             <textarea
//               id="message"
//               name="message"
//               value={formData.message}
//               onChange={handleChange}
//               required
//               rows="5"
//             />
//           </div>

//           <button type="submit" className="contact-btn">Send Message</button>
//         </form>

//         <div className="contact-info">
//           <h3>Contact Information</h3>
//           <p><strong>Email:</strong> support@ecommerce.com</p>
//           <p><strong>Phone:</strong> +1 (555) 123-4567</p>
//           <p><strong>Address:</strong> 123 E-commerce Street, Tech City, TC 12345</p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Contact




import { useState } from 'react'
import './contact.css'

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbygeK724y7rKb5g__nysvoOHXwBdgwc-ymIbxGFxIgyn57frA482zRvvtfAd5_fHRl20Q/exec'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Google Apps Script
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      setStatus({ type: 'success', message: 'Thank you! Your message has been sent.' })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again.' })
    } finally {
      setLoading(false)
      setTimeout(() => setStatus({ type: '', message: '' }), 4000)
    }
  }

  return (
    <div className="contact-container">
      <div className="contact-form">
        <h2>Contact Us</h2>
        <p className="contact-subtitle">We'd love to hear from you. Send us a message!</p>

        {status.message && (
          <div className={`${status.type === 'success' ? 'success-message' : 'error-message'}`}>
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows="5" />
          </div>

          <button type="submit" className="contact-btn" disabled={loading}>
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        <div className="contact-info">
          <h3>Contact Information</h3>
          <p><strong>Email:</strong> support@ecommerce.com</p>
          <p><strong>Phone:</strong> +1 (555) 123-4567</p>
          <p><strong>Address:</strong> 123 E-commerce Street, Tech City, TC 12345</p>
        </div>
      </div>
    </div>
  )
}

export default Contact
