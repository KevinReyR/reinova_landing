import { useState } from 'react'
import {
  ArrowRight, Bot, BrainCircuit, ChartNoAxesCombined, Check, ChevronRight,
  CircleDollarSign, Clock3, Headphones,
  Menu, MessageCircle, Mic2, Network, Rocket, Send, Sparkles,
  Workflow, X, Zap
} from 'lucide-react'
import './App.css'

const services = [
  { icon: Workflow, tag: 'RPA & BPM', title: 'Automatización de Procesos', text: 'Elimina tareas repetitivas con RPA inteligente. Conectamos tus sistemas y workflows para que tu equipo se enfoque en lo que realmente importa.' },
  { icon: BrainCircuit, tag: 'Machine Learning', title: 'Inteligencia Artificial', text: 'Modelos de IA personalizados entrenados con los datos de tu negocio. Toma decisiones más inteligentes con análisis predictivo y aprendizaje automático.' },
  { icon: MessageCircle, tag: 'WhatsApp Business', title: 'Bots de WhatsApp', text: 'Atiende a tus clientes 24/7 con chatbots inteligentes en WhatsApp Business. Ventas, soporte y gestión de pedidos completamente automatizados.' },
  { icon: Send, tag: 'Telegram API', title: 'Bots de Telegram', text: 'Despliega asistentes virtuales en Telegram con capacidades avanzadas: pagos, reservas, consultas y más sin intervención humana.' },
  { icon: Mic2, tag: 'Voz & NLP', title: 'Voice Bots', text: 'Agentes de voz impulsados por IA que atienden llamadas, resuelven consultas y escalan incidencias. Natural, fluido y disponible todo el día.' },
  { icon: ChartNoAxesCombined, tag: 'Business Intelligence', title: 'Analítica Avanzada', text: 'Dashboards en tiempo real con insights accionables. Visualiza el rendimiento de tus procesos automatizados y optimiza continuamente.' },
]

const process = [
  ['Diagnóstico', 'Analizamos tus procesos actuales e identificamos los cuellos de botella con mayor impacto. Mapeamos oportunidades de automatización con ROI medible.'],
  ['Diseño & Desarrollo', 'Construimos soluciones a medida: bots, flujos automatizados o modelos de IA. Integramos con tus sistemas existentes sin interrumpir operaciones.'],
  ['Implementación', 'Desplegamos en producción con pruebas exhaustivas. Capacitamos a tu equipo y nos aseguramos de una transición fluida hacia el nuevo modelo automatizado.'],
  ['Soporte Continuo', 'Monitoreamos el rendimiento 24/7, optimizamos los modelos con datos reales y escalamos las soluciones conforme crece tu negocio.'],
]

const benefits = [
  [CircleDollarSign, 'Reduce Costos Operativos', 'Empresas que automatizan tareas repetitivas pueden reducir hasta un 70% sus costos operativos, liberando recursos para actividades de mayor valor.'],
  [Clock3, 'Disponibilidad 24/7', 'Tus procesos y bots trabajan sin interrupciones: sin horarios, sin días festivos, sin errores humanos por fatiga.'],
  [Check, 'Menos Errores Humanos', 'La automatización elimina errores derivados de tareas manuales repetitivas, mejorando la calidad y confiabilidad de tus procesos.'],
  [Network, 'Integración con tus Herramientas', 'Conectamos los sistemas que ya usas: CRM, ERP, plataformas de mensajería, bases de datos y más, sin reemplazar tu infraestructura actual.'],
  [Rocket, 'Escalabilidad sin Fricción', 'A medida que tu empresa crece, tus procesos automatizados escalan contigo sin necesidad de contratar más personal para tareas operativas.'],
  [Sparkles, 'Libera a tu Equipo', 'Al delegar tareas rutinarias a la automatización, tu equipo puede enfocarse en decisiones estratégicas, creatividad y atención personalizada.'],
]

const cases = [
  ['AC', '“Un bot de WhatsApp puede responder consultas frecuentes de forma instantánea, reduciendo el tiempo de respuesta de horas a segundos y liberando al equipo humano para casos complejos.”', 'Atención al Cliente', 'Retail / E-commerce'],
  ['GA', '“La automatización de tareas como generación de reportes, envío de recordatorios y conciliación de datos puede ahorrar cientos de horas al mes en trabajo manual repetitivo.”', 'Gestión Administrativa', 'Finanzas / Contabilidad'],
  ['ST', '“Un voice bot o chatbot inteligente puede resolver el 60–80% de las consultas de soporte de primer nivel sin intervención humana, mejorando la experiencia del usuario.”', 'Soporte Técnico', 'Tecnología / SaaS'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [status, setStatus] = useState('idle')

  const goContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  const submitForm = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) { form.reportValidity(); return }
    setStatus('sending')
    try {
      const data = new FormData(form)
      const response = await fetch('https://formsubmit.co/ajax/reinovaco@gmail.com', {
        method: 'POST', headers: { Accept: 'application/json' }, body: data
      })
      if (!response.ok) throw new Error('No se pudo enviar')
      form.reset(); setStatus('success')
    } catch { setStatus('error') }
  }

  return (
    <div className="app-shell">
      <header className="header">
        <a className="brand" href="#top" aria-label="Reinova inicio"><img src="/reinova-logo.png" alt="Reinova logo" /><span>Rei<span>nova</span></span></a>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Navegación principal">
          <a href="#services" onClick={() => setMenuOpen(false)}>Servicios</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>Cómo Funciona</a>
          <a href="#benefits" onClick={() => setMenuOpen(false)}>Beneficios</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contacto</a>
        </nav>
        <button className="primary header-cta" onClick={goContact}>Empezar Ahora</button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main id="top">
        <section className="hero grid-bg">
          <div className="orb orb-one"/><div className="orb orb-two"/>
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow"><Sparkles size={15}/> Transformación Digital Impulsada por IA</div>
              <h1>Automatiza.<br/><span>Innova.</span> Escala.</h1>
              <p>Reinova transforma tu empresa con inteligencia artificial, bots conversacionales y automatización de procesos. Reduce costos, acelera operaciones y brinda experiencias excepcionales a tus clientes.</p>
              <div className="hero-actions"><button className="primary" onClick={goContact}>Solicitar Demo <ArrowRight size={18}/></button><a className="secondary" href="#services">Ver Servicios</a></div>
              <div className="hero-stats"><div><strong>Hasta 70%</strong><span>Reducción de costos operativos</span></div><div><strong>10x</strong><span>Más velocidad vs. procesos manuales</span></div><div><strong>24/7</strong><span>Operación continua sin pausas</span></div></div>
            </div>
            <div className="hero-visual reveal delay">
              <div className="image-glow"/><img src="/reinova-platform.png" alt="Reinova AI Automation Platform" />
              <div className="floating-card saving"><Zap/><span>Ahorro potencial en operaciones<strong>Hasta 70%</strong></span></div>
              <div className="floating-card speed"><Bot/><span>Respuestas más rápidas al cliente<strong>10x</strong></span></div>
            </div>
          </div>
          <a href="#services" className="explore">Explorar <span>↓</span></a>
        </section>

        <section className="metric-strip">
          <div className="container metrics">{[['Hasta 80%','Reducción en tiempos de respuesta al cliente'],['Hasta 70%','Ahorro en costos operativos repetitivos'],['24/7','Disponibilidad de tus procesos automatizados'],['Desde 3 sem','Tiempo estimado de implementación']].map(([n,t])=><div key={t}><strong>{n}</strong><span>{t}</span></div>)}</div>
        </section>

        <section id="services" className="section grid-bg">
          <div className="container"><div className="section-head"><div className="eyebrow">Nuestros Servicios</div><h2>Todo lo que necesitas para<br/><span>automatizar tu empresa</span></h2><p>Soluciones end-to-end diseñadas para empresas que quieren escalar sin aumentar su estructura operativa.</p></div>
          <div className="card-grid services-grid">{services.map(({icon:Icon,tag,title,text})=><article className="service-card" key={title}><div className="icon-box"><Icon/></div><span className="tag">{tag}</span><h3>{title}</h3><p>{text}</p><span className="learn">Saber más <ChevronRight size={17}/></span></article>)}</div></div>
        </section>

        <section id="how-it-works" className="section process-section">
          <div className="container"><div className="section-head"><div className="eyebrow">Nuestro Proceso</div><h2>De la idea a la automatización<br/><span>en semanas</span></h2><p>Un proceso ágil y transparente que garantiza resultados desde el primer sprint.</p></div>
          <div className="process-grid">{process.map(([title,text],i)=><article className="process-card" key={title}><div className="step">{i+1}</div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div>
        </section>

        <section id="benefits" className="section grid-bg">
          <div className="container benefits-layout"><div className="benefits-intro"><div className="eyebrow">¿Por qué Reinova?</div><h2>Ventajas que <span>transforman tu negocio</span></h2><p>No somos solo un proveedor de tecnología. Somos tu socio en la transformación digital, enfocados en que cada solución que implementemos genere un impacto real en tu operación.</p><div className="mini-metrics"><div><strong>Hasta 70%</strong><span>Reducción de costos posible</span></div><div><strong>Desde 3 sem</strong><span>Tiempo estimado de implementación</span></div><div><strong>10x</strong><span>Velocidad vs. procesos manuales</span></div></div></div>
          <div className="benefit-list">{benefits.map(([Icon,title,text])=><article key={title}><div className="benefit-icon"><Icon/></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div>
        </section>

        <section className="section cases-section"><div className="container"><div className="section-head"><div className="eyebrow">Impacto por industria</div><h2>Casos de uso que<br/><span>transforman empresas</span></h2></div><div className="case-grid">{cases.map(([initials,quote,name,sector])=><article className="case-card" key={name}><div className="quote">“</div><p>{quote}</p><div className="case-person"><span>{initials}</span><div><strong>{name}</strong><small>Sector: {sector}</small></div></div></article>)}</div></div></section>

        <section id="contact" className="section contact-section grid-bg"><div className="orb orb-three"/><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow">Empieza Hoy</div><h2>¿Listo para <span>reinventar tu empresa?</span></h2><p>Agenda una demo gratuita de 30 minutos con nuestros expertos. Te mostraremos cómo la automatización puede transformar tus procesos específicos con resultados reales.</p><div className="contact-details"><a href="mailto:reinovaco@gmail.com"><MessageCircle/>reinovaco@gmail.com</a><a href="tel:+573167468566"><Headphones/>+57 316 746 8566</a><span><Network/>Bucaramanga, Colombia</span></div></div>
          <form className="contact-form" onSubmit={submitForm}><h3>Solicita tu Demo Gratuita</h3><p>Sin compromiso. Respuesta en menos de 24 horas.</p><input type="hidden" name="_subject" value="Nueva solicitud de demo - Reinova"/><input type="hidden" name="_captcha" value="false"/><label>Nombre completo *<input name="name" type="text" placeholder="John Smith" required /></label><label>Email corporativo *<input name="email" type="email" placeholder="john@empresa.com" required /></label><label>Empresa<input name="company" type="text" placeholder="Mi Empresa S.A." /></label><button className="primary form-submit" disabled={status==='sending'}>{status==='sending' ? 'Enviando...' : 'Solicitar Demo Gratuita'} <ArrowRight size={18}/></button>{status==='success'&&<div className="form-message success">¡Solicitud enviada! Te contactaremos muy pronto.</div>}{status==='error'&&<div className="form-message error">No pudimos enviarla. Escríbenos a reinovaco@gmail.com.</div>}<small>Al enviar, aceptas nuestra Política de Privacidad. No spam, nunca.</small></form>
        </div></section>
      </main>

      <footer><div className="container footer-grid"><div className="footer-brand"><a className="brand" href="#top"><img src="/reinova-logo.png" alt=""/><span>Rei<span>nova</span></span></a><p>Transformamos empresas con IA, automatización de procesos y bots conversacionales. Tu socio en la revolución digital. Bucaramanga, Colombia.</p><div className="socials"><button aria-label="LinkedIn">in</button><button aria-label="Twitter">X</button><button aria-label="Instagram">◎</button></div></div><FooterCol title="Servicios" links={services.map(s=>s.title)}/><FooterCol title="Empresa" links={['Sobre Nosotros','Equipo','Blog','Casos de Éxito','Carreras']}/><FooterCol title="Legal" links={['Política de Privacidad','Términos de Uso','Cookies','GDPR']}/></div><div className="container footer-bottom"><span>© 2026 Reinova. Todos los derechos reservados.</span><span>Hecho con IA para el futuro de los negocios</span></div></footer>
    </div>
  )
}

function FooterCol({title,links}) { return <div className="footer-col"><h4>{title}</h4>{links.map(link=><button key={link}>{link}</button>)}</div> }

export default App
