import './style.css'

document.querySelector('#app').innerHTML = `
  <main>
    <section id="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text reveal">
            <h1>All About My Superleg</h1>
            <p class="subtitle">A story of resilience, imagination, and possibility.</p>
          </div>
          <div class="book-cover-wrapper reveal">
            <img src="/assets/cover.jpg" alt="All About My Superleg Book Cover" />
          </div>
        </div>
      </div>
    </section>

    <section id="book-details">
      <div class="container">
        <h2 class="section-title reveal">About the Book</h2>
        <div class="book-info-card reveal">
          <p>All about my superleg is a children’s book that shares a fun, brave story about being different, being confident and shining just the way you are. This is a story for every child who has ever felt "other," and for every child who needs to understand that friendship and courage come in all forms.</p>
          <p>This isn’t just a book, it’s a celebration of resilience, imagination and possibility. Your scars, journey, bravery and weakness are your superpowers, embrace them.</p>
        </div>
      </div>
    </section>

    <section id="author">
      <div class="container">
        <div class="author-grid">
          <div class="author-image-wrapper reveal">
            <img src="/assets/author_holding.jpg" alt="Magdalene Chesoli" />
          </div>
          <div class="author-info reveal">
            <h2>About the Author</h2>
            <p><span class="highlight">Magdalene Chesoli aka Meg</span> is a children’s book author and disability champion born with one leg, who uses a prosthesis for mobility. What once felt like a limitation became her greatest strength.</p>
            <p>Today, she openly shares her journey of embracing herself fully, hoping to inspire others especially children to see themselves beyond fear, comparison or societal expectations and understand that being different is something to celebrate.</p>
            <p>Her work aims to nurture empathy, courage and a strong sense of identity, reminding children that their stories matter too.</p>
          </div>
        </div>
      </div>
    </section>

    </footer>

    <a href="https://wa.me/254790333717?text=Hello,%20I%20would%20like%20to%20place%20an%20order%20for%20'All%20About%20My%20Superleg'." class="whatsapp-widget" target="_blank" rel="noopener noreferrer" aria-label="Order on WhatsApp">
      <div class="whatsapp-content">
        <span class="whatsapp-text">Order via WhatsApp</span>
        <div class="whatsapp-icon">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.434 5.63 1.434h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </div>
      </div>
    </a>
  </main>
`

// Intersection Observer for reveal animations
const observerOptions = {
  threshold: 0.15
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active')
    }
  })
}, observerOptions)

document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
