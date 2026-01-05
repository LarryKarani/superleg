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

    <footer>
      <div class="container">
        <p>&copy; 2026 Magdalene Chesoli. All rights reserved.</p>
      </div>
    </footer>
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
