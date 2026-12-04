import { useState } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState('Home')

  const pages = ['Home', 'About Me', 'Skills', 'Projects', 'Contact']

  const skills = [
    { name: 'HTML & CSS', icon: '🌐', category: 'Web Development' },
    { name: 'JavaScript', icon: '⚡', category: 'Programming' },
    { name: 'React.js', icon: '⚛️', category: 'Web Development' },
    { name: 'Python', icon: '🐍', category: 'Programming' },
    { name: 'Java', icon: '☕', category: 'Programming' },
    { name: 'Graphic Design', icon: '🎨', category: 'Creative Design' },
    { name: 'UI/UX Design', icon: '🖌️', category: 'Creative Design' },
    { name: 'Database Management', icon: '🗄️', category: 'Technology' },
    { name: 'Computer Networking', icon: '💻', category: 'Technology' },
    { name: 'Microsoft Office', icon: '📊', category: 'Productivity' }
  ]

  const projects = [
    {
      title: 'Personal Portfolio Website',
      description: 'A responsive personal website developed to showcase my skills, education and projects.',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900'
    },
    {
      title: 'Graphic Design',
      description: 'Creative digital designs, posters, banners and visual communication materials.',
      category: 'Graphic Design',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=900'
    },
    {
      title: 'Student Management System',
      description: 'A software project concept for organizing and managing student information.',
      category: 'Software Development',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900'
    },
    {
      title: 'Python Applications',
      description: 'Small programming applications developed while learning Python.',
      category: 'Programming',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900'
    },
    {
      title: 'Database Design',
      description: 'Database structures and information management using SQL concepts.',
      category: 'Database',
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=900'
    },
    {
      title: 'UI/UX Concepts',
      description: 'Exploring modern layouts and user-friendly digital experiences.',
      category: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=900'
    }
  ]

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a className="logo" href="#home" onClick={() => setPage('Home')}>
          TONY<span>.</span>
        </a>

        <nav className="nav-links">
          {pages.map((item) => (
            <button
              key={item}
              className={page === item ? 'nav-link active' : 'nav-link'}
              onClick={() => setPage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <button className="nav-contact" onClick={() => setPage('Contact')}>
          Let's Talk <span>↗</span>
        </button>
      </header>

      <main>

        {/* HOME PAGE */}
        {page === 'Home' && (
          <section className="home-page page-animation">
            <div className="hero-content">
              <div className="availability">
                <span className="status-dot"></span>
                COMPUTER SCIENCE STUDENT
              </div>

              <p className="hero-small">HELLO, WELCOME TO MY PORTFOLIO</p>

              <h1>
                I'm Tony
                <br />
                <span>Ngesa.</span>
              </h1>

              <h2>
                Technology Enthusiast
                <span className="blue-text"> | </span>
                Creative Designer
              </h2>

              <p className="hero-description">
                I am a Computer Science student passionate about
                technology, software development, web design and
                graphic design. I enjoy transforming ideas into
                creative digital experiences.
              </p>

              <div className="hero-buttons">
                <button className="primary-btn" onClick={() => setPage('Projects')}>
                  Explore My Work <span>↗</span>
                </button>

                <button className="outline-btn" onClick={() => setPage('Contact')}>
                  Contact Me
                </button>
              </div>

              <div className="hero-social">
                <span>BASED IN NAIROBI, KENYA</span>
                <span className="social-line"></span>
                <span>BUILDING THROUGH TECHNOLOGY ⭐</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="image-glow"></div>

              <div className="profile-frame">
                <img src="/tony.jpeg" alt="Tony Ngesa" />
              </div>

              <div className="floating-card card-one">
                <span>💻</span>
                <div>
                  <strong>Technology</strong>
                  <small>Always learning</small>
                </div>
              </div>

              <div className="floating-card card-two">
                <span>🎨</span>
                <div>
                  <strong>Creativity</strong>
                  <small>Designing ideas</small>
                </div>
              </div>

              <div className="circle-decoration"></div>
            </div>
          </section>
        )}

        {/* ABOUT PAGE */}
        {page === 'About Me' && (
          <section className="page-section page-animation">
            <div className="section-heading">
              <span className="section-label">GET TO KNOW ME</span>
              <h1>About <span>Me</span></h1>
              <p>A little introduction about who I am and what I do.</p>
            </div>

            <div className="about-layout">
              <div className="about-image">
                <img src="/tony2.jpeg" alt="Tony Ngesa" />
                <div className="image-caption">
                  <strong>TONY NGESA</strong>
                  <span>Technology & Creativity</span>
                </div>
              </div>

              <div className="about-text">
                <h2>Passionate About Technology and Innovation.</h2>

                <p>
                  My name is Tony Ngesa. I am a Diploma in Computer
                  Science student with a strong interest in technology,
                  innovation and digital transformation.
                </p>

                <p>
                  I enjoy learning how software works, building websites,
                  exploring programming languages and creating graphic
                  designs. I believe technology and creativity can work
                  together to solve real-world problems.
                </p>

                <p>
                  I am continuously developing my technical knowledge,
                  practical experience and problem-solving abilities.
                  My ambition is to grow into a skilled technology
                  professional.
                </p>

                <div className="about-details">
                  <div>
                    <span>NAME</span>
                    <strong>Tony Ngesa</strong>
                  </div>
                  <div>
                    <span>EDUCATION</span>
                    <strong>Diploma in Computer Science</strong>
                  </div>
                  <div>
                    <span>LOCATION</span>
                    <strong>Nairobi, Kenya</strong>
                  </div>
                  <div>
                    <span>INTERESTS</span>
                    <strong>Technology & Design</strong>
                  </div>
                </div>

                <a className="primary-btn download-btn" href="/Tony-Ngesa-CV.pdf" download>
                  Download My CV ↓
                </a>
                <a
                  className="primary-btn"
                  href="/Short-CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                    >
                  View Short CV ↗
                  </a>
              </div>
            </div>
          </section>
        )}

        {/* SKILLS PAGE */}
        {page === 'Skills' && (
          <section className="page-section page-animation">
            <div className="section-heading">
              <span className="section-label">WHAT I CAN DO</span>
              <h1>My <span>Skills</span></h1>
              <p>Technical knowledge and creative abilities I am developing.</p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-icon">{skill.icon}</div>
                  <span className="skill-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{skill.name}</h3>
                  <p>{skill.category}</p>
                  <div className="skill-bottom">
                    <span>Continuous Learning</span>
                    <span>↗</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="skills-note">
              <span>💡</span>
              I believe in continuous learning, practical experience
              and improving my skills every day.
            </div>
          </section>
        )}

        {/* PROJECTS PAGE */}
        {page === 'Projects' && (
          <section className="page-section page-animation">
            <div className="section-heading">
              <span className="section-label">MY CREATIVE JOURNEY</span>
              <h1>Featured <span>Projects</span></h1>
              <p>Some areas of technology and creativity I work on.</p>
            </div>

            <div className="projects-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <span className="project-index">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="project-info">
                    <span className="project-category">
                      {project.category}
                    </span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span className="project-arrow">↗</span>
                  </div>
                </article>
              ))}
            </div>

            <p className="project-disclaimer">
              These are portfolio project descriptions and areas of work.
              Add your actual completed project screenshots as you develop them.
            </p>
          </section>
        )}

        {/* CONTACT PAGE */}
        {page === 'Contact' && (
          <section className="page-section page-animation">
            <div className="section-heading">
              <span className="section-label">GET IN TOUCH</span>
              <h1>Let's <span>Connect</span></h1>
              <p>Have an idea, opportunity or project? Feel free to reach out.</p>
            </div>

            <div className="contact-layout">
              <div className="contact-intro">
                <h2>Let's create something meaningful together.</h2>
                <p>
                  I am interested in technology, learning opportunities,
                  collaboration and creative projects.
                </p>

                <div className="contact-item">
                  <span>✉️</span>
                  <div>
                    <small>EMAIL ADDRESS</small>
                    <a href="mailto:tonnyngesa93@gmail.com">
                      tonnyngesa93@gmail.com
                    </a>
                    <div className="contact-item">
                   <p>
                     <a href="tel:+254759811679"> call and whatsapp:+254 759 811 679</a>
                     </p>
                     </div>
                  </div>
                </div>

                <div className="contact-item">
                  <span>📍</span>
                  <div>
                    <small>LOCATION</small>
                    <strong>Nairobi, Kenya</strong>
                  </div>
                </div>

                <div className="contact-item">
                  <span>💻</span>
                  <div>
                    <small>FIELD</small>
                    <strong>Computer Science & Technology</strong>
                  </div>
                </div>
              </div>

              <div className="contact-box">
                <h3>Send Me a Message</h3>
                <p>Click below to contact me through email.</p>

                <a
                  className="primary-btn email-btn"
                  href="mailto:tonnyngesa93@gmail.com?subject=Portfolio%20Enquiry"
                >
                  Send an Email ↗
                </a>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <a className="logo" href="#home" onClick={() => setPage('Home')}>
            TONY<span>.</span>
          </a>
          <p>Building the Future Through Technology ⭐</p>
        </div>

        <p>© 2026 Tony Ngesa. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App
