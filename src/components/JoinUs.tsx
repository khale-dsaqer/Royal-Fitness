import { type FormEvent } from "react";

function JoinUs() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thank you for your interest! We'll contact you soon.");
  };

  return (
    <section 
      className="page-offset" 
      style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        padding: '2rem'
      }}
    >
      <div 
        style={{ 
          maxWidth: '600px', 
          width: '100%',
          background: 'var(--snd-bg-color)',
          padding: '4rem 3rem',
          borderRadius: '2rem',
          border: '2px solid var(--main-color)',
          boxShadow: '0 0 20px rgba(0, 255, 204, 0.3)'
        }}
      >
        <h2 className="heading" style={{ fontSize: '4rem', marginBottom: '2rem' }}>
          Join <span>Us</span>
        </h2>
        <p style={{ fontSize: '1.6rem', marginBottom: '3rem', lineHeight: '1.6' }}>
          Ready to start your fitness journey? Fill out the form below and we'll get in touch with you shortly to schedule your free class!
        </p>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '2rem' }}>
            <input 
              type="text" 
              placeholder="Your Name" 
              required
              style={{
                width: '100%',
                padding: '1.5rem',
                fontSize: '1.6rem',
                borderRadius: '0.8rem',
                background: 'var(--bg-color)',
                color: 'var(--text-color)',
                border: '2px solid rgba(69, 255, 202, 0.3)',
                transition: '0.3s ease'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <input 
              type="email" 
              placeholder="Your Email" 
              required
              style={{
                width: '100%',
                padding: '1.5rem',
                fontSize: '1.6rem',
                borderRadius: '0.8rem',
                background: 'var(--bg-color)',
                color: 'var(--text-color)',
                border: '2px solid rgba(69, 255, 202, 0.3)',
                transition: '0.3s ease'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '3rem' }}>
            <input 
              type="tel" 
              placeholder="Your Phone" 
              required
              style={{
                width: '100%',
                padding: '1.5rem',
                fontSize: '1.6rem',
                borderRadius: '0.8rem',
                background: 'var(--bg-color)',
                color: 'var(--text-color)',
                border: '2px solid rgba(69, 255, 202, 0.3)',
                transition: '0.3s ease'
              }}
            />
          </div>
          
          <button type="submit" className="btn" style={{ width: '100%', fontSize: '1.8rem' }}>
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

export default JoinUs;