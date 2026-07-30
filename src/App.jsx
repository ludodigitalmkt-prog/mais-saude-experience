import {
  ArrowRight,
  CalendarDays,
  Clock3,
  HeartPulse,
  MapPin,
  Search,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";
import "./index.css";

const specialties = [
  {
    icon: HeartPulse,
    title: "Cardiologia",
    text: "Cuidado completo para a saúde do coração.",
  },
  {
    icon: Stethoscope,
    title: "Clínica médica",
    text: "Acompanhamento próximo em todas as fases da vida.",
  },
  {
    icon: UserRound,
    title: "Pediatria",
    text: "Acolhimento e atenção especial para crianças.",
  },
];

function App() {
  return (
    <div className="app">
      <header className="header">
        <a className="logo" href="#">
          <span className="logo-symbol">+</span>

          <span>
            <strong>Mais Saúde</strong>
            <small>Clínica Integrada</small>
          </span>
        </a>

        <nav className="desktop-nav">
          <a href="#especialidades">Especialidades</a>
          <a href="#medicos">Corpo clínico</a>
          <a href="#exames">Exames</a>
          <a href="#unidades">Unidades</a>
        </nav>

        <button className="header-button">
          Portal do paciente
          <ArrowRight size={17} />
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <ShieldCheck size={17} />
              Medicina premium com cuidado humanizado
            </div>

            <h1>
              Sua saúde merece uma experiência
              <span> mais humana.</span>
            </h1>

            <p className="hero-description">
              Tecnologia, especialistas e acolhimento conectados para oferecer
              uma jornada de cuidado simples, segura e personalizada.
            </p>

            <div className="hero-actions">
              <button className="primary-button">
                <CalendarDays size={19} />
                Agendar atendimento
              </button>

              <button className="secondary-button">
                Conhecer a clínica
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="quick-search">
              <Search size={22} />

              <div>
                <small>Encontre rapidamente</small>
                <strong>Médicos, exames ou especialidades</strong>
              </div>

              <button>Buscar</button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-card">
              <img
                src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=1200&q=85"
                alt="Profissional de saúde em ambiente clínico"
              />

              <div className="image-overlay">
                <span className="online-dot" />

                <div>
                  <small>Atendimento disponível</small>
                  <strong>Encontre o melhor horário</strong>
                </div>
              </div>
            </div>

            <div className="floating-card floating-flow">
              <Clock3 size={20} />

              <div>
                <small>Fluxo atual</small>
                <strong>12 min de espera</strong>
              </div>
            </div>

            <div className="floating-card floating-unit">
              <MapPin size={20} />

              <div>
                <small>Unidade mais próxima</small>
                <strong>Centro Médico</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-bar">
          <div>
            <strong>20+</strong>
            <span>especialidades</span>
          </div>

          <div>
            <strong>45</strong>
            <span>profissionais</span>
          </div>

          <div>
            <strong>98%</strong>
            <span>de satisfação</span>
          </div>

          <div>
            <strong>7 dias</strong>
            <span>de atendimento</span>
          </div>
        </section>

        <section className="specialties-section" id="especialidades">
          <div className="section-heading">
            <div>
              <span>Especialidades</span>
              <h2>Cuidado completo em um só lugar</h2>
            </div>

            <button className="text-button">
              Ver todas
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="specialties-grid">
            {specialties.map(({ icon: Icon, title, text }) => (
              <article className="specialty-card" key={title}>
                <div className="specialty-icon">
                  <Icon size={27} />
                </div>

                <h3>{title}</h3>
                <p>{text}</p>

                <button aria-label={`Conhecer ${title}`}>
                  <ArrowRight size={18} />
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
