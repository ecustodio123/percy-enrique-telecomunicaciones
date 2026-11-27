import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BatteryCharging, Cable, ChevronDown, CircleHelp, Cpu, Headset,
  MapPin, Menu, MonitorCog, Phone, ScanLine, Smartphone, Wrench, X,
} from 'lucide-react'
import { contact, whatsappLink } from './contact'
import './styles.css'

const navigation = [
  ['inicio', 'Inicio'], ['servicios', 'Servicios'], ['equipos', 'Equipos'],
  ['nosotros', 'Nosotros'], ['contacto', 'Contacto'],
]

const services = [
  { title: 'Cambio de pantalla', description: 'Soluciones para pantallas rotas, dañadas o con problemas de funcionamiento.', icon: Smartphone, topic: 'screen' },
  { title: 'Cambio de batería', description: 'Consulta por problemas de autonomía, carga y rendimiento de la batería.', icon: BatteryCharging, topic: 'battery' },
  { title: 'Diagnóstico técnico', description: 'Evaluación de los problemas que presenta tu dispositivo.', icon: ScanLine, topic: 'diagnosis' },
  { title: 'Reparación de puerto de carga', description: 'Consulta por fallas de conexión y problemas al cargar tu celular.', icon: Cable, topic: 'charging' },
  { title: 'Reparación de hardware', description: 'Evaluación de fallas relacionadas con los componentes internos del equipo.', icon: Cpu, topic: 'hardware' },
  { title: 'Soporte de software', description: 'Asistencia ante problemas de funcionamiento del sistema de tu dispositivo.', icon: MonitorCog, topic: 'software' },
]

const categories = [
  { title: 'iPhone', description: 'Consulta por los modelos y las opciones disponibles.', image: 'iphone', height: 520, topic: 'iphone' },
  { title: 'Smartphones Android', description: 'Explora alternativas para renovar tu equipo.', image: 'android', height: 439, topic: 'android' },
  { title: 'Accesorios para celulares', description: 'Encuentra opciones para complementar tu celular.', image: 'accessories', height: 439, topic: 'accessories' },
]

const steps = [
  { title: 'Contáctanos', description: 'Escríbenos por WhatsApp y cuéntanos qué problema presenta tu celular.' },
  { title: 'Consulta por el diagnóstico', description: 'Coordinamos la evaluación de tu dispositivo.' },
  { title: 'Conoce las alternativas', description: 'Consulta las opciones de reparación y el presupuesto correspondiente.' },
  { title: 'Vuelve a estar conectado', description: 'Coordina la entrega de tu equipo una vez finalizado el servicio.' },
]

const questions = [
  ['¿Qué marcas de celulares atienden?', 'Cuéntanos la marca, el modelo y la falla de tu equipo para confirmar si podemos ayudarte.', 'diagnosis'],
  ['¿Puedo consultar el costo de una reparación por WhatsApp?', 'Sí. Comparte el modelo y describe la falla para consultar cómo se cotiza tu caso.', 'repair'],
  ['¿Cuánto tiempo demora una reparación?', 'Depende de la falla y de la evaluación del equipo. Consulta el plazo estimado para tu caso.', 'repair'],
  ['¿Realizan cambios de pantalla?', 'Indícanos el modelo de tu celular y el estado de la pantalla para consultar las opciones.', 'screen'],
  ['¿Puedo consultar por equipos y accesorios?', 'Sí. Escríbenos con el modelo o accesorio que buscas para consultar disponibilidad.', 'phones'],
  ['¿Dónde están ubicados?', `Estamos en ${contact.location}, con referencia en ${contact.landmark}. Escríbenos para coordinar tu visita.`, 'general'],
]

const highlights = [
  [Wrench, 'Servicio técnico'], [Headset, 'Atención personalizada'],
  [Smartphone, 'Tecnología móvil'], [MapPin, 'Atención en Chiclayo'],
]

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.52 3.49A11.88 11.88 0 0 0 12.05 0C5.45 0 .08 5.36.08 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.22-1.63a11.98 11.98 0 0 0 5.82 1.48h.01c6.6 0 11.97-5.36 11.97-11.96 0-3.2-1.25-6.2-3.5-8.4Zm-8.47 18.34h-.01a9.92 9.92 0 0 1-5.06-1.39l-.37-.22-3.69.97.99-3.6-.24-.37a9.9 9.9 0 0 1-1.52-5.26c0-5.49 4.47-9.95 9.96-9.95a9.9 9.9 0 0 1 7.01 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.46-4.47 9.89-9.97 9.89Zm5.46-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48a9 9 0 0 1-1.66-2.06c-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.35Z" fill="currentColor" />
    </svg>
  )
}

function WhatsApp({ children, topic, number, className = 'button button-primary', label, icon = true, onClick }) {
  return (
    <a className={className} href={whatsappLink(topic, number)} target="_blank" rel="noopener noreferrer" aria-label={label} onClick={onClick}>
      {icon && <WhatsAppIcon size={18} />}
      {children}
    </a>
  )
}

function Brand({ onClick }) {
  return (
    <a className="brand" href="#inicio" aria-label="Percy & Enrique Telecomunicaciones, inicio" onClick={onClick}>
      <img src="/images/percy-enrique.jpg" alt="" width="64" height="64" />
      <span><strong>Percy &amp; Enrique</strong><small>Telecomunicaciones</small></span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)

  function closeMenu() {
    setOpen(false)
  }

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      closeMenu()
      document.getElementById('menu-toggle').focus()
    }
  }

  return (
    <header className="header" onKeyDown={closeOnEscape}>
      <div className="container nav-shell">
        <Brand onClick={closeMenu} />
        <button id="menu-toggle" className="menu-toggle" type="button" aria-controls="navigation" aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Navegación principal">
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          <WhatsApp className="button button-primary nav-mobile-cta" topic="diagnosis" onClick={closeMenu}>Solicitar diagnóstico</WhatsApp>
        </nav>
        <WhatsApp className="button button-primary nav-cta" topic="diagnosis">Solicitar diagnóstico</WhatsApp>
      </div>
    </header>
  )
}

function SectionHeading({ section, title, description, id }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{section}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="lede">{description}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section className="hero dark" id="inicio" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-location"><MapPin size={15} aria-hidden="true" /> Servicio técnico en Chiclayo</p>
            <h1 id="hero-title">Tu celular en manos de <em>especialistas.</em></h1>
            <p>En Percy &amp; Enrique trabajamos para que vuelvas a estar conectado. Encuentra soluciones de servicio técnico, reparación y tecnología móvil en Chiclayo.</p>
            <div className="actions">
              <WhatsApp topic="diagnosis">Solicitar diagnóstico</WhatsApp>
              <a className="button button-outline" href="#servicios">Conocer nuestros servicios <ChevronDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="hero-photo">
            <img src="/images/hero.webp" alt="Dos celulares en un banco de trabajo, uno con sus componentes internos expuestos" fetchPriority="high" width="1200" height="800" />
            <figcaption>Imagen referencial</figcaption>
          </figure>
        </div>
        <ul className="highlights">
          {highlights.map(([Icon, label]) => <li key={label}><Icon size={21} aria-hidden="true" />{label}</li>)}
        </ul>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services" id="servicios" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading id="services-title" section="Servicio técnico" title="Soluciones para volver a conectarte" description="Sabemos lo importante que es tu celular en el día a día. Por eso, te ayudamos a encontrar una solución para los problemas de tu equipo." />
        <div className="service-grid">
          {services.map(({ title, description, icon: Icon, topic }) => (
            <article className="service-card" key={topic}>
              <div className="icon-tile"><Icon size={24} aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <WhatsApp className="text-link" topic={topic} label={`Consultar por WhatsApp: ${title}`}>Consultar por WhatsApp</WhatsApp>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Repair() {
  return (
    <section className="repair-wrap" aria-labelledby="repair-title">
      <div className="container">
        <div className="repair dark">
          <figure className="repair-photo">
            <img src="/images/repair.webp" alt="Manos con guantes revisando los componentes de un celular" loading="lazy" width="1024" height="683" />
            <figcaption>Imagen referencial</figcaption>
          </figure>
          <div className="repair-copy">
            <p className="eyebrow">Reparación de celulares</p>
            <h2 id="repair-title">¿Tu celular dejó de funcionar?</h2>
            <p>Una pantalla rota, problemas de carga o fallas inesperadas no tienen por qué dejarte desconectado.</p>
            <p>Cuéntanos qué problema presenta tu equipo y consulta con nuestro servicio técnico.</p>
            <WhatsApp topic="repair">Consultar por mi reparación</WhatsApp>
          </div>
        </div>
      </div>
    </section>
  )
}

function Equipment() {
  return (
    <section className="section equipment" id="equipos" aria-labelledby="equipment-title">
      <div className="container">
        <SectionHeading id="equipment-title" section="Tecnología móvil" title="Encuentra tu próximo smartphone" description="Explora diferentes alternativas de tecnología móvil y consulta por los modelos disponibles." />
        <div className="equipment-grid">
          {categories.map(({ title, description, image, height, topic }) => (
            <article className="equipment-card" key={topic}>
              <figure>
                <img src={`/images/${image}.webp`} alt="" width="780" height={height} loading="lazy" />
                <figcaption>Imagen referencial</figcaption>
              </figure>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
                <WhatsApp className="text-link" topic={topic} label={`Consultar disponibilidad: ${title}`}>Consultar disponibilidad</WhatsApp>
              </div>
            </article>
          ))}
        </div>
        <div className="brands">
          <p>Marcas en nuestras publicaciones</p>
          <ul>{['Apple', 'Samsung', 'Xiaomi', 'Redmi', 'Honor', 'Motorola', 'ZTE'].map(brand => <li key={brand}>{brand}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading id="process-title" section="Paso a paso" title="¿Cómo funciona nuestro servicio?" description="Así puedes coordinar la revisión y la reparación de tu equipo con nosotros." />
        <ol className="steps">
          {steps.map(({ title, description }, index) => (
            <li key={title}>
              <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about dark" id="nosotros" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <p className="eyebrow">Nosotros</p>
          <h2 id="about-title">Pasión por los móviles, <em>compromiso contigo.</em></h2>
        </div>
        <div className="about-copy">
          <p>En Percy &amp; Enrique Telecomunicaciones entendemos que un celular es mucho más que un dispositivo. Es nuestra conexión con el trabajo, la familia, los amigos y los momentos que forman parte de nuestra vida.</p>
          <p>Nuestra propuesta está enfocada en ofrecer soluciones de tecnología móvil y atención cercana a quienes buscan reparar, renovar o mejorar sus equipos.</p>
          <p>Desde Chiclayo, buscamos ayudarte a encontrar la solución que necesitas para seguir conectado.</p>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div>
          <div className="icon-tile"><CircleHelp size={25} aria-hidden="true" /></div>
          <h2 id="faq-title">Preguntas frecuentes</h2>
        </div>
        <div className="accordion">
          {questions.map(([question, answer, topic]) => (
            <details key={question} name="frequent-questions">
              <summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary>
              <div className="answer">
                <p>{answer}</p>
                <WhatsApp className="text-link" topic={topic}>Consultar por WhatsApp</WhatsApp>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contacto" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">Contacto</p>
          <h2 id="contact-title">Estamos listos para ayudarte.</h2>
          <p>¿Necesitas reparar tu celular o estás buscando un nuevo equipo? Escríbenos y consulta las alternativas disponibles.</p>
          <WhatsApp className="button button-dark">Hablar por WhatsApp</WhatsApp>
        </div>
        <div className="contact-details">
          <div><MapPin size={22} aria-hidden="true" /><p><strong>{contact.location}</strong><span>Referencia: {contact.landmark}</span></p></div>
          <div><Phone size={20} aria-hidden="true" /><p><strong>WhatsApp</strong><WhatsApp className="contact-link" icon={false}>{contact.primary.label}</WhatsApp></p></div>
          <div><Headset size={21} aria-hidden="true" /><p><strong>Contacto alternativo</strong><WhatsApp className="contact-link" icon={false} number={contact.secondary.number}>{contact.secondary.label}</WhatsApp></p></div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer dark">
      <div className="container">
        <div className="footer-grid">
          <div><Brand /><p>Pasión por los móviles.</p></div>
          <div>
            <h2>Navegación rápida</h2>
            <nav aria-label="Navegación del pie de página">
              {navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            </nav>
          </div>
          <div>
            <h2>Contacto</h2>
            <p>{contact.location}</p>
            <p>{contact.landmark}</p>
            <WhatsApp className="footer-link" icon={false}>{contact.primary.label}</WhatsApp>
            <WhatsApp className="footer-link" icon={false} number={contact.secondary.number}>{contact.secondary.label}</WhatsApp>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Percy &amp; Enrique Telecomunicaciones.</span>
          <span>Desarrollado por <strong>Kafka Tech</strong></span>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <Services />
        <Repair />
        <Equipment />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsApp className="floating-whatsapp" label="Escribir a Percy & Enrique por WhatsApp" icon={false}><WhatsAppIcon size={26} /></WhatsApp>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
