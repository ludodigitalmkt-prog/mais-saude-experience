import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Award,
  Baby,
  BedDouble,
  Bell,
  Bone,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock3,
  Download,
  Eye,
  FileText,
  GraduationCap,
  HeartPulse,
  Hospital,
  Lock,
  Mail,
  MapPin,
  Menu,
  Microscope,
  Navigation,
  Phone,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  TestTube,
  UserRound,
  Users,
  X,
} from "lucide-react";
import "./index.css";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const specialties = [
  {
    icon: HeartPulse,
    title: "Cardiologia",
    text: "Prevenção, diagnóstico e acompanhamento cardiovascular completo.",
    doctors: 6,
    accent: "#e65c82",
  },
  {
    icon: Brain,
    title: "Neurologia",
    text: "Cuidado especializado para cérebro, memória e sistema nervoso.",
    doctors: 4,
    accent: "#7a6df0",
  },
  {
    icon: Baby,
    title: "Pediatria",
    text: "Acompanhamento acolhedor para crianças e adolescentes.",
    doctors: 7,
    accent: "#22a7b8",
  },
  {
    icon: Bone,
    title: "Ortopedia",
    text: "Mobilidade, prevenção de lesões e recuperação funcional.",
    doctors: 5,
    accent: "#d49b2f",
  },
  {
    icon: Eye,
    title: "Oftalmologia",
    text: "Tecnologia avançada para diagnóstico e saúde da visão.",
    doctors: 3,
    accent: "#3278d8",
  },
  {
    icon: Stethoscope,
    title: "Clínica Médica",
    text: "Cuidado integral e acompanhamento próximo em todas as fases.",
    doctors: 8,
    accent: "#18a67e",
  },
];

const doctors = [
  {
    id: 1,
    name: "Dra. Helena Duarte",
    specialty: "Cardiologia",
    crm: "CRM 00000-PR",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=88",
    next: "Hoje, 16:40",
    languages: "Português · Inglês",
    bio: "Especialista em cardiologia preventiva e acompanhamento de pacientes adultos, com uma abordagem baseada em escuta, clareza e decisões compartilhadas.",
    tags: ["Cardiologia preventiva", "Check-up", "Hipertensão"],
  },
  {
    id: 2,
    name: "Dr. Rafael Monteiro",
    specialty: "Neurologia",
    crm: "CRM 00000-PR",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=88",
    next: "Amanhã, 09:20",
    languages: "Português · Espanhol",
    bio: "Atua em neurologia clínica, cefaleias e distúrbios da memória, conectando avaliação detalhada, tecnologia diagnóstica e acompanhamento humanizado.",
    tags: ["Cefaleias", "Memória", "Neurologia clínica"],
  },
  {
    id: 3,
    name: "Dra. Camila Nunes",
    specialty: "Pediatria",
    crm: "CRM 00000-PR",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=88",
    next: "Hoje, 18:10",
    languages: "Português · Libras",
    bio: "Pediatra com atuação em puericultura e desenvolvimento infantil, oferecendo orientação simples, acolhimento familiar e acompanhamento contínuo.",
    tags: ["Puericultura", "Desenvolvimento", "Adolescência"],
  },
  {
    id: 4,
    name: "Dr. André Vasconcelos",
    specialty: "Ortopedia",
    crm: "CRM 00000-PR",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=88",
    next: "Sexta, 14:00",
    languages: "Português · Inglês",
    bio: "Especialista em joelho, coluna e medicina esportiva, com foco em tratamento conservador, retorno seguro às atividades e qualidade de vida.",
    tags: ["Joelho", "Coluna", "Medicina esportiva"],
  },
];

const exams = [
  {
    id: 1,
    name: "Ressonância magnética",
    area: "Imagem",
    duration: "30 a 50 min",
    preparation: "Jejum de 4 horas em exames com contraste. Leve exames anteriores e informe sobre implantes metálicos.",
    result: "Até 2 dias úteis",
  },
  {
    id: 2,
    name: "Ultrassonografia abdominal",
    area: "Imagem",
    duration: "20 a 30 min",
    preparation: "Jejum de 6 horas. Água e medicamentos de uso contínuo podem ser mantidos conforme orientação médica.",
    result: "No mesmo dia",
  },
  {
    id: 3,
    name: "Hemograma completo",
    area: "Laboratório",
    duration: "10 min",
    preparation: "Não exige jejum na maioria dos casos. Confirme a orientação específica no pedido médico.",
    result: "Até 6 horas",
  },
  {
    id: 4,
    name: "Teste ergométrico",
    area: "Cardiologia",
    duration: "30 min",
    preparation: "Use roupa confortável, tênis e evite cremes no tórax. Não suspenda medicamentos sem orientação.",
    result: "No mesmo dia",
  },
  {
    id: 5,
    name: "Endoscopia digestiva",
    area: "Diagnóstico",
    duration: "20 a 40 min",
    preparation: "Jejum absoluto de 8 horas e presença de acompanhante adulto para a liberação após o exame.",
    result: "Laudo inicial imediato",
  },
  {
    id: 6,
    name: "Densitometria óssea",
    area: "Imagem",
    duration: "15 min",
    preparation: "Evite suplementos de cálcio nas 24 horas anteriores e leve exames anteriores para comparação.",
    result: "Até 1 dia útil",
  },
];

const units = [
  {
    id: "centro",
    name: "Mais Saúde Centro",
    address: "Rua da Experiência, 180 · Centro",
    schedule: "Seg. a sáb. · 07h às 22h",
    phone: "(41) 3000-1001",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=88",
    services: ["Consultas", "Laboratório", "Imagem", "Pronto atendimento"],
    wait: "12 min",
  },
  {
    id: "jardins",
    name: "Mais Saúde Jardins",
    address: "Alameda do Cuidado, 520 · Jardins",
    schedule: "Seg. a sex. · 08h às 20h",
    phone: "(41) 3000-1002",
    image:
      "https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1200&q=88",
    services: ["Consultas", "Pediatria", "Cardiologia", "Vacinas"],
    wait: "8 min",
  },
  {
    id: "hospital",
    name: "Hospital Mais Saúde",
    address: "Av. Vida Plena, 1100 · Parque Médico",
    schedule: "Atendimento 24 horas",
    phone: "(41) 3000-1003",
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=88",
    services: ["Internação", "Cirurgias", "UTI", "Emergência"],
    wait: "Fluxo normal",
  },
];

const events = [
  {
    date: "18 AGO",
    title: "Semana do coração",
    text: "Avaliações preventivas, palestras e experiências de cuidado cardiovascular.",
    tag: "Evento aberto",
  },
  {
    date: "03 SET",
    title: "Encontro de gestantes",
    text: "Uma manhã de acolhimento, informação e preparação para novas famílias.",
    tag: "Inscrições abertas",
  },
  {
    date: "21 SET",
    title: "Corrida Mais Saúde",
    text: "Movimento, prevenção e bem-estar em uma experiência para toda a cidade.",
    tag: "Comunidade",
  },
];

const faqs = [
  {
    question: "Como funciona o agendamento demonstrativo?",
    answer: "Você escolhe consulta ou exame, seleciona unidade, data e horário. A confirmação é simulada para apresentar como seria a experiência real do paciente.",
  },
  {
    question: "Posso visualizar resultados de exames?",
    answer: "Sim. No Portal do Paciente existe um painel fictício com resultados, prescrições, histórico e documentos para demonstrar a navegação do produto.",
  },
  {
    question: "O fluxo ao vivo apresenta dados reais?",
    answer: "Não. Os indicadores são demonstrativos e foram criados para mostrar como uma clínica poderia comunicar espera, capacidade e andamento dos setores.",
  },
  {
    question: "A clínica e os profissionais apresentados existem?",
    answer: "Não. Mais Saúde é uma experiência conceitual da LUDO Digital. Nomes, dados, profissionais e informações são inteiramente fictícios.",
  },
];

const quickActions = [
  { icon: CalendarDays, title: "Agendar", text: "Consulta ou exame", action: "appointment" },
  { icon: FileText, title: "Resultados", text: "Acesse seus laudos", action: "portal" },
  { icon: ClipboardList, title: "Preparos", text: "Orientações de exames", action: "exams" },
  { icon: ShieldCheck, title: "Convênios", text: "Planos atendidos", action: "insurance" },
  { icon: BedDouble, title: "Internação", text: "Paciente e acompanhante", action: "hospitalization" },
  { icon: Activity, title: "Fluxo ao vivo", text: "Veja o movimento", action: "live" },
];

const flowData = [
  { sector: "Clínica médica", patients: 4, wait: "8 min", status: "Baixo", level: 32 },
  { sector: "Pediatria", patients: 7, wait: "18 min", status: "Moderado", level: 58 },
  { sector: "Laboratório", patients: 9, wait: "22 min", status: "Moderado", level: 68 },
  { sector: "Imagem", patients: 3, wait: "11 min", status: "Baixo", level: 28 },
];

function SectionTitle({ eyebrow, title, text, light = false }) {
  return (
    <div className={`section-title ${light ? "section-title--light" : ""}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Modal({ children, onClose, className = "" }) {
  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={onClose}
    >
      <motion.div
        className={`modal ${className}`}
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 18 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        role="dialog"
        aria-modal="true"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Fechar">
          <X size={20} />
        </button>
        {children}
      </motion.div>
    </motion.div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0]);
  const [selectedExam, setSelectedExam] = useState(exams[0]);
  const [activeUnit, setActiveUnit] = useState(units[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [examTerm, setExamTerm] = useState("");
  const [appointmentStep, setAppointmentStep] = useState(1);
  const [appointment, setAppointment] = useState({
    type: "Consulta",
    service: "Cardiologia",
    unit: units[0].name,
    date: "Amanhã",
    time: "09:20",
  });
  const [portalLogged, setPortalLogged] = useState(false);
  const [portalTab, setPortalTab] = useState("Resumo");
  const [faqOpen, setFaqOpen] = useState(0);
  const [toast, setToast] = useState("");
  const [doctorIndex, setDoctorIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modal || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modal, menuOpen]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredExams = useMemo(() => {
    const normalized = examTerm.trim().toLowerCase();
    if (!normalized) return exams;
    return exams.filter(
      (exam) =>
        exam.name.toLowerCase().includes(normalized) ||
        exam.area.toLowerCase().includes(normalized),
    );
  }, [examTerm]);

  const globalResults = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    if (!normalized) return [];

    const doctorResults = doctors
      .filter(
        (doctor) =>
          doctor.name.toLowerCase().includes(normalized) ||
          doctor.specialty.toLowerCase().includes(normalized),
      )
      .map((doctor) => ({ type: "Médico", title: doctor.name, subtitle: doctor.specialty, data: doctor }));

    const examResults = exams
      .filter(
        (exam) =>
          exam.name.toLowerCase().includes(normalized) || exam.area.toLowerCase().includes(normalized),
      )
      .map((exam) => ({ type: "Exame", title: exam.name, subtitle: exam.area, data: exam }));

    const specialtyResults = specialties
      .filter((specialty) => specialty.title.toLowerCase().includes(normalized))
      .map((specialty) => ({
        type: "Especialidade",
        title: specialty.title,
        subtitle: `${specialty.doctors} profissionais disponíveis`,
        data: specialty,
      }));

    return [...doctorResults, ...examResults, ...specialtyResults].slice(0, 8);
  }, [searchTerm]);

  const openModal = (name) => {
    setMenuOpen(false);
    setModal(name);
  };

  const closeModal = () => {
    setModal(null);
    if (appointmentStep === 4) setAppointmentStep(1);
  };

  const showToast = (message) => setToast(message);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    openModal("doctor");
  };

  const openExam = (exam) => {
    setSelectedExam(exam);
    openModal("exam");
  };

  const startAppointment = (service = appointment.service, type = "Consulta") => {
    setAppointment((current) => ({ ...current, service, type }));
    setAppointmentStep(1);
    openModal("appointment");
  };

  const handleQuickAction = (action) => {
    if (action === "exams") scrollTo("exames");
    else if (action === "insurance") scrollTo("convenios");
    else openModal(action);
  };

  const nextDoctor = (direction) => {
    const nextIndex = (doctorIndex + direction + doctors.length) % doctors.length;
    setDoctorIndex(nextIndex);
  };

  return (
    <div className="app-shell">
      <AnimatePresence>
        {loading && (
          <motion.div
            className="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
          >
            <motion.div
              className="loader-mark"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <span>+</span>
            </motion.div>
            <h1>Mais Saúde</h1>
            <p>Preparando uma experiência de cuidado...</p>
            <div className="loader-line"><span /></div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: -15, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -10, x: "-50%" }}
          >
            <Check size={17} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="utility-bar">
        <div className="container utility-content">
          <span><span className="live-dot" /> Atendimento ativo em 3 unidades</span>
          <div>
            <button type="button" onClick={() => openModal("corporate")}>Portal corporativo</button>
            <button type="button" onClick={() => openModal("university")}>Universidade Mais Saúde</button>
            <a href="tel:+554130001000"><Phone size={13} /> (41) 3000-1000</a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-content">
          <button className="brand" type="button" onClick={() => scrollTo("inicio")}>
            <span className="brand-mark">+</span>
            <span>
              <strong>Mais Saúde</strong>
              <small>Clínica Integrada</small>
            </span>
          </button>

          <nav className="desktop-nav" aria-label="Navegação principal">
            <button type="button" onClick={() => scrollTo("especialidades")}>Especialidades</button>
            <button type="button" onClick={() => scrollTo("medicos")}>Corpo clínico</button>
            <button type="button" onClick={() => scrollTo("exames")}>Exames</button>
            <button type="button" onClick={() => scrollTo("unidades")}>Unidades</button>
            <button type="button" onClick={() => scrollTo("institucional")}>A Mais Saúde</button>
          </nav>

          <div className="header-actions">
            <button className="portal-button" type="button" onClick={() => openModal("portal")}>
              <Lock size={16} />
              <span>Portal do paciente</span>
              <ArrowRight size={16} />
            </button>
            <button
              className="menu-button"
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              aria-label="Abrir menu"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <button type="button" onClick={() => scrollTo("especialidades")}>Especialidades</button>
            <button type="button" onClick={() => scrollTo("medicos")}>Corpo clínico</button>
            <button type="button" onClick={() => scrollTo("exames")}>Exames e preparos</button>
            <button type="button" onClick={() => scrollTo("unidades")}>Unidades</button>
            <button type="button" onClick={() => openModal("portal")}>Portal do paciente</button>
            <button className="mobile-appointment" type="button" onClick={() => startAppointment()}>
              Agendar atendimento <ArrowRight size={17} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-grid">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={reveal}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="eyebrow"><ShieldCheck size={16} /> Medicina premium com cuidado humanizado</div>
              <h1>
                Sua saúde merece uma experiência <span>mais humana.</span>
              </h1>
              <p>
                Tecnologia, especialistas e acolhimento conectados para tornar cada etapa do cuidado simples,
                segura e personalizada.
              </p>

              <div className="hero-buttons">
                <button className="button button-primary" type="button" onClick={() => startAppointment()}>
                  <CalendarDays size={19} /> Agendar atendimento
                </button>
                <button className="button button-secondary" type="button" onClick={() => scrollTo("institucional")}>
                  Conhecer a clínica <ArrowRight size={18} />
                </button>
              </div>

              <form
                className="global-search"
                onSubmit={(event) => {
                  event.preventDefault();
                  openModal("search");
                }}
              >
                <Search size={21} />
                <label>
                  <span>Encontre rapidamente</span>
                  <input
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Médicos, exames ou especialidades"
                  />
                </label>
                <button type="submit">Buscar</button>
              </form>

              <div className="search-chips">
                <span>Mais buscados:</span>
                {["Cardiologia", "Hemograma", "Pediatria"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => {
                      setSearchTerm(item);
                      openModal("search");
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="hero-media"
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              <div className="hero-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=1300&q=90"
                  alt="Médica da clínica Mais Saúde"
                />
                <div className="hero-image-gradient" />
                <button className="availability-card" type="button" onClick={() => startAppointment()}>
                  <span className="availability-dot" />
                  <span><small>Atendimento disponível</small><strong>Encontre o melhor horário</strong></span>
                  <ArrowRight size={18} />
                </button>
              </div>

              <motion.button
                className="floating-info floating-wait"
                type="button"
                onClick={() => openModal("live")}
                animate={{ y: [0, -7, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <Clock3 size={21} />
                <span><small>Fluxo atual</small><strong>12 min de espera</strong></span>
              </motion.button>

              <motion.button
                className="floating-info floating-location"
                type="button"
                onClick={() => scrollTo("unidades")}
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              >
                <MapPin size={21} />
                <span><small>Unidade mais próxima</small><strong>Mais Saúde Centro</strong></span>
              </motion.button>
            </motion.div>
          </div>

          <div className="container stats-card">
            {[
              ["20+", "especialidades"],
              ["45", "profissionais"],
              ["98%", "de satisfação"],
              ["7 dias", "de atendimento"],
            ].map(([number, label]) => (
              <div key={label}><strong>{number}</strong><span>{label}</span></div>
            ))}
          </div>
        </section>

        <section className="quick-section">
          <div className="container quick-grid">
            {quickActions.map(({ icon: Icon, title, text, action }, index) => (
              <motion.button
                key={title}
                className="quick-card"
                type="button"
                onClick={() => handleQuickAction(action)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={reveal}
                transition={{ delay: index * 0.06 }}
              >
                <span className="quick-icon"><Icon size={23} /></span>
                <span><strong>{title}</strong><small>{text}</small></span>
                <ArrowRight size={17} />
              </motion.button>
            ))}
          </div>
        </section>

        <section className="about-section section-space" id="institucional">
          <div className="container about-grid">
            <motion.div
              className="about-media"
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
            >
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1300&q=88"
                alt="Ambiente da clínica Mais Saúde"
              />
              <button className="tour-button" type="button" onClick={() => openModal("tour")}>
                <span><Play size={21} fill="currentColor" /></span>
                <span><small>Experiência imersiva</small><strong>Faça um tour pela clínica</strong></span>
              </button>
              <div className="about-seal"><Award size={23} /><span><strong>15 anos</strong><small>cuidando de pessoas</small></span></div>
            </motion.div>

            <motion.div
              className="about-copy"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={reveal}
              transition={{ duration: 0.7 }}
            >
              <SectionTitle
                eyebrow="Nossa história"
                title="Tecnologia que aproxima. Cuidado que permanece."
                text="A Mais Saúde nasceu para tornar a experiência clínica mais clara, acolhedora e conectada. Cada ambiente, atendimento e recurso foi pensado para respeitar o tempo e a individualidade de cada pessoa."
              />
              <div className="about-points">
                <div><span><ShieldCheck /></span><div><strong>Segurança em cada etapa</strong><p>Processos integrados e informações acessíveis ao paciente.</p></div></div>
                <div><span><Users /></span><div><strong>Cuidado coordenado</strong><p>Especialistas trabalhando juntos em uma jornada única.</p></div></div>
                <div><span><Sparkles /></span><div><strong>Experiência humanizada</strong><p>Escuta, conforto e tecnologia sem perder a proximidade.</p></div></div>
              </div>
              <button className="link-button" type="button" onClick={() => openModal("history")}>
                Conheça nossa história completa <ArrowRight size={18} />
              </button>
            </motion.div>
          </div>
        </section>

        <section className="specialties-section section-space" id="especialidades">
          <div className="container">
            <div className="section-heading-row">
              <SectionTitle
                eyebrow="Especialidades"
                title="Cuidado completo em um só lugar"
                text="Encontre a especialidade ideal e conheça os profissionais disponíveis para acompanhar você."
              />
              <button className="outline-link" type="button" onClick={() => scrollTo("medicos")}>Ver corpo clínico <ArrowRight size={18} /></button>
            </div>

            <div className="specialties-grid">
              {specialties.map(({ icon: Icon, title, text, doctors: amount, accent }, index) => (
                <motion.article
                  className="specialty-card"
                  key={title}
                  style={{ "--accent": accent }}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{ delay: index * 0.06 }}
                >
                  <div className="specialty-top">
                    <span className="specialty-icon"><Icon size={25} /></span>
                    <small>{amount} profissionais</small>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <button type="button" onClick={() => startAppointment(title)}>
                    Ver horários <ArrowRight size={18} />
                  </button>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="doctors-section section-space" id="medicos">
          <div className="container">
            <div className="section-heading-row doctors-heading">
              <SectionTitle
                eyebrow="Corpo clínico"
                title="Profissionais que cuidam de verdade"
                text="Conhecimento técnico, escuta ativa e uma relação de confiança em cada atendimento."
                light
              />
              <div className="slider-controls">
                <button type="button" onClick={() => nextDoctor(-1)} aria-label="Médico anterior"><ChevronLeft /></button>
                <button type="button" onClick={() => nextDoctor(1)} aria-label="Próximo médico"><ChevronRight /></button>
              </div>
            </div>

            <div className="doctor-feature">
              <AnimatePresence mode="wait">
                <motion.div
                  className="doctor-photo"
                  key={doctors[doctorIndex].id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35 }}
                >
                  <img src={doctors[doctorIndex].image} alt={doctors[doctorIndex].name} />
                  <span className="doctor-rating"><Star size={15} fill="currentColor" /> 4,9 · 128 avaliações</span>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  className="doctor-info"
                  key={`info-${doctors[doctorIndex].id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                >
                  <span className="doctor-specialty">{doctors[doctorIndex].specialty}</span>
                  <h3>{doctors[doctorIndex].name}</h3>
                  <small>{doctors[doctorIndex].crm}</small>
                  <p>{doctors[doctorIndex].bio}</p>
                  <div className="doctor-tags">
                    {doctors[doctorIndex].tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="doctor-next"><Clock3 size={18} /><span><small>Próximo horário</small><strong>{doctors[doctorIndex].next}</strong></span></div>
                  <div className="doctor-actions">
                    <button className="button button-light" type="button" onClick={() => openDoctor(doctors[doctorIndex])}>Ver perfil completo</button>
                    <button className="button button-white-outline" type="button" onClick={() => startAppointment(doctors[doctorIndex].specialty)}>Agendar consulta <ArrowRight size={18} /></button>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="doctor-thumbs">
                {doctors.map((doctor, index) => (
                  <button
                    key={doctor.id}
                    type="button"
                    className={index === doctorIndex ? "active" : ""}
                    onClick={() => setDoctorIndex(index)}
                    aria-label={`Selecionar ${doctor.name}`}
                  >
                    <img src={doctor.image} alt="" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="exams-section section-space" id="exames">
          <div className="container exams-grid">
            <div className="exams-copy">
              <SectionTitle
                eyebrow="Exames e diagnósticos"
                title="Informação clara antes, durante e depois"
                text="Pesquise um exame, consulte o preparo necessário e visualize como seria o acesso ao resultado digital."
              />
              <div className="exam-search-box">
                <Search size={20} />
                <input
                  value={examTerm}
                  onChange={(event) => setExamTerm(event.target.value)}
                  placeholder="Digite o nome do exame"
                />
                {examTerm && <button type="button" onClick={() => setExamTerm("")}><X size={17} /></button>}
              </div>
              <div className="exam-list">
                {filteredExams.slice(0, 5).map((exam) => (
                  <button type="button" key={exam.id} onClick={() => openExam(exam)}>
                    <span className="exam-list-icon"><TestTube size={19} /></span>
                    <span><strong>{exam.name}</strong><small>{exam.area} · {exam.duration}</small></span>
                    <ArrowRight size={18} />
                  </button>
                ))}
                {filteredExams.length === 0 && <p className="empty-state">Nenhum exame encontrado. Tente outro termo.</p>}
              </div>
            </div>

            <motion.div
              className="result-preview"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
            >
              <div className="result-topbar">
                <div><span className="mini-brand">+</span><strong>Portal Mais Saúde</strong></div>
                <span className="secure-pill"><Lock size={13} /> Ambiente seguro</span>
              </div>
              <div className="result-user">
                <div className="avatar">AM</div>
                <div><small>Bem-vindo,</small><strong>Alex Martins</strong></div>
                <Bell size={19} />
              </div>
              <div className="result-highlight">
                <div><span><FileText /></span><small>Resultado disponível</small><strong>Hemograma completo</strong><p>Coleta realizada em 28/07/2026</p></div>
                <button type="button" onClick={() => openModal("portal")}><Eye size={18} /> Visualizar laudo</button>
              </div>
              <div className="result-row"><span><Activity /></span><div><strong>Check-up cardiológico</strong><small>Recomendação atualizada</small></div><ChevronRight /></div>
              <div className="result-row"><span><CalendarDays /></span><div><strong>Próxima consulta</strong><small>02/08 · 14:30 · Cardiologia</small></div><ChevronRight /></div>
              <button className="full-portal-button" type="button" onClick={() => openModal("portal")}>Experimentar Portal do Paciente <ArrowRight size={18} /></button>
            </motion.div>
          </div>
        </section>

        <section className="live-section section-space">
          <div className="container live-panel">
            <div className="live-copy">
              <div className="eyebrow eyebrow-dark"><Activity size={16} /> Atualização demonstrativa em tempo real</div>
              <h2>Saiba como está o movimento antes de sair de casa.</h2>
              <p>Acompanhe o fluxo dos setores, o tempo estimado de espera e a situação de atendimento em cada unidade.</p>
              <button className="button button-light" type="button" onClick={() => openModal("live")}>Abrir painel completo <ArrowRight size={18} /></button>
            </div>
            <div className="flow-dashboard">
              <div className="flow-header"><span><span className="live-dot" /> Unidade Centro</span><small>Atualizado agora</small></div>
              {flowData.map((item) => (
                <div className="flow-row" key={item.sector}>
                  <div className="flow-row-title"><strong>{item.sector}</strong><span>{item.patients} aguardando</span></div>
                  <div className="flow-meter"><span style={{ width: `${item.level}%` }} /></div>
                  <div className="flow-meta"><span>{item.status}</span><strong>{item.wait}</strong></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="units-section section-space" id="unidades">
          <div className="container">
            <div className="section-heading-row">
              <SectionTitle
                eyebrow="Onde estamos"
                title="Uma estrutura próxima de você"
                text="Escolha a unidade, conheça os serviços disponíveis e simule sua rota ou agendamento."
              />
              <button className="outline-link" type="button" onClick={() => openModal("units")}>Ver todas no mapa <Navigation size={18} /></button>
            </div>

            <div className="unit-tabs">
              {units.map((unit) => (
                <button
                  type="button"
                  key={unit.id}
                  className={activeUnit.id === unit.id ? "active" : ""}
                  onClick={() => setActiveUnit(unit)}
                >
                  {unit.name}
                </button>
              ))}
            </div>

            <div className="unit-card">
              <AnimatePresence mode="wait">
                <motion.div
                  className="unit-image"
                  key={activeUnit.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <img src={activeUnit.image} alt={activeUnit.name} />
                  <span className="unit-wait"><Activity size={16} /> {activeUnit.wait}</span>
                </motion.div>
              </AnimatePresence>
              <div className="unit-info">
                <span className="unit-label"><Hospital size={16} /> Unidade selecionada</span>
                <h3>{activeUnit.name}</h3>
                <p><MapPin size={18} /> {activeUnit.address}</p>
                <p><Clock3 size={18} /> {activeUnit.schedule}</p>
                <p><Phone size={18} /> {activeUnit.phone}</p>
                <div className="unit-services">{activeUnit.services.map((service) => <span key={service}>{service}</span>)}</div>
                <div className="unit-actions">
                  <button className="button button-primary" type="button" onClick={() => {
                    setAppointment((current) => ({ ...current, unit: activeUnit.name }));
                    startAppointment();
                  }}>Agendar nesta unidade</button>
                  <button className="button button-secondary" type="button" onClick={() => showToast("Rota demonstrativa aberta com sucesso")}>Como chegar <Navigation size={17} /></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="journey-section section-space">
          <div className="container">
            <SectionTitle
              eyebrow="Jornada do paciente"
              title="Do agendamento ao acompanhamento"
              text="Uma experiência contínua, com informações organizadas e acesso simples em cada etapa."
            />
            <div className="journey-grid">
              {[
                { number: "01", icon: Search, title: "Encontre", text: "Pesquise especialistas, exames, unidades e horários em poucos cliques." },
                { number: "02", icon: CalendarDays, title: "Agende", text: "Escolha o melhor horário e receba uma confirmação clara do atendimento." },
                { number: "03", icon: Stethoscope, title: "Cuide", text: "Tenha histórico, recomendações, documentos e próximos passos no portal." },
              ].map(({ number, icon: Icon, title, text }, index) => (
                <motion.article
                  key={title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={reveal}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="journey-number">{number}</span>
                  <span className="journey-icon"><Icon /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="ecosystem-section section-space">
          <div className="container">
            <SectionTitle
              eyebrow="Ecossistema Mais Saúde"
              title="Uma clínica conectada por dentro e por fora"
              text="Além da experiência do paciente, explore como seriam as áreas internas de gestão, pessoas e conhecimento."
            />
            <div className="ecosystem-grid">
              <button type="button" className="ecosystem-card ecosystem-card--large" onClick={() => openModal("corporate")}>
                <span className="ecosystem-icon"><Building2 /></span>
                <span className="ecosystem-tag">Colaboradores</span>
                <h3>Portal corporativo</h3>
                <p>Comunicados, escalas, documentos, indicadores e solicitações em uma única central.</p>
                <span className="ecosystem-link">Explorar experiência <ArrowRight size={18} /></span>
                <div className="mini-dashboard">
                  <div><small>Bom dia, Marina</small><strong>Seu dia na Mais Saúde</strong></div>
                  <div className="mini-dashboard-grid"><span>3 comunicados</span><span>2 treinamentos</span><span>Escala confirmada</span></div>
                </div>
              </button>
              <button type="button" className="ecosystem-card" onClick={() => openModal("university")}>
                <span className="ecosystem-icon"><GraduationCap /></span>
                <span className="ecosystem-tag">Desenvolvimento</span>
                <h3>Universidade corporativa</h3>
                <p>Trilhas, cursos, certificados e progresso de aprendizagem.</p>
                <span className="ecosystem-link">Conhecer plataforma <ArrowRight size={18} /></span>
              </button>
              <button type="button" className="ecosystem-card ecosystem-card--dark" onClick={() => openModal("careers")}>
                <span className="ecosystem-icon"><Briefcase /></span>
                <span className="ecosystem-tag">Talentos</span>
                <h3>Trabalhe conosco</h3>
                <p>Vagas, cultura, benefícios e uma jornada de candidatura mais humana.</p>
                <span className="ecosystem-link">Ver oportunidades <ArrowRight size={18} /></span>
              </button>
            </div>
          </div>
        </section>

        <section className="events-section section-space">
          <div className="container">
            <div className="section-heading-row">
              <SectionTitle eyebrow="Agenda Mais Saúde" title="Conhecimento e cuidado além da consulta" />
              <button className="outline-link" type="button" onClick={() => showToast("Calendário completo adicionado à experiência")}>Ver calendário <CalendarDays size={18} /></button>
            </div>
            <div className="events-grid">
              {events.map((event) => (
                <article className="event-card" key={event.title}>
                  <span className="event-date">{event.date}</span>
                  <span className="event-tag">{event.tag}</span>
                  <h3>{event.title}</h3>
                  <p>{event.text}</p>
                  <button type="button" onClick={() => showToast(`Inscrição demonstrativa em “${event.title}” realizada`)}>Ver detalhes <ArrowRight size={17} /></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="insurance-section section-space" id="convenios">
          <div className="container insurance-panel">
            <div>
              <span>Convênios e facilidades</span>
              <h2>Seu cuidado com mais possibilidades</h2>
              <p>Consulte cobertura e condições diretamente durante o agendamento.</p>
            </div>
            <div className="insurance-logos">
              {["VIVA+", "PLENA", "BEMCARE", "SAÚDE ONE", "VIDA PRIME", "UNION"].map((name) => <span key={name}>{name}</span>)}
            </div>
            <button className="button button-secondary" type="button" onClick={() => openModal("insurance")}>Consultar convênio <ArrowRight size={18} /></button>
          </div>
        </section>

        <section className="testimonials-section section-space">
          <div className="container testimonials-grid">
            <div>
              <SectionTitle
                eyebrow="Experiência do paciente"
                title="Cuidar também é fazer você se sentir seguro"
                text="Depoimentos fictícios criados para demonstrar como a confiança pode aparecer no projeto."
              />
              <div className="rating-block"><strong>4,9</strong><span>{[1,2,3,4,5].map((star) => <Star key={star} size={18} fill="currentColor" />)}<small>Mais de 2.800 avaliações</small></span></div>
            </div>
            <article className="testimonial-main">
              <div className="quote-mark">“</div>
              <p>Desde o agendamento até o acesso aos resultados, tudo foi simples e muito bem explicado. A tecnologia ajuda, mas o que mais marcou foi a atenção das pessoas.</p>
              <div><span className="avatar avatar-soft">AR</span><span><strong>Ana Ribeiro</strong><small>Paciente da unidade Centro</small></span></div>
            </article>
          </div>
        </section>

        <section className="faq-section section-space">
          <div className="container faq-grid">
            <SectionTitle
              eyebrow="Dúvidas frequentes"
              title="Tudo o que você precisa saber"
              text="Esta experiência é demonstrativa, mas foi planejada para se comportar como um produto real."
            />
            <div className="faq-list">
              {faqs.map((item, index) => (
                <div className={`faq-item ${faqOpen === index ? "open" : ""}`} key={item.question}>
                  <button type="button" onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}>
                    <span>{item.question}</span><ChevronDown size={20} />
                  </button>
                  <AnimatePresence initial={false}>
                    {faqOpen === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <p>{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta-section">
          <div className="container final-cta">
            <div>
              <span><Sparkles size={16} /> Seu cuidado começa aqui</span>
              <h2>Pronto para viver uma experiência de saúde mais simples?</h2>
              <p>Simule um agendamento e descubra como cada etapa pode ser leve, clara e acolhedora.</p>
            </div>
            <div>
              <button className="button button-light" type="button" onClick={() => startAppointment()}>Agendar atendimento <ArrowRight size={18} /></button>
              <button className="button button-white-outline" type="button" onClick={() => openModal("portal")}>Acessar portal</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="brand brand-footer"><span className="brand-mark">+</span><span><strong>Mais Saúde</strong><small>Clínica Integrada</small></span></div>
            <p>Tecnologia para cuidar. Pessoas para acolher.</p>
            <div className="footer-contact"><a href="tel:+554130001000"><Phone size={16} /> (41) 3000-1000</a><a href="mailto:contato@maissaude.demo"><Mail size={16} /> contato@maissaude.demo</a></div>
          </div>
          <div><strong>Pacientes</strong><button type="button" onClick={() => startAppointment()}>Agendamento</button><button type="button" onClick={() => openModal("portal")}>Resultados</button><button type="button" onClick={() => scrollTo("exames")}>Preparo de exames</button><button type="button" onClick={() => openModal("live")}>Fluxo ao vivo</button></div>
          <div><strong>Institucional</strong><button type="button" onClick={() => openModal("history")}>Nossa história</button><button type="button" onClick={() => scrollTo("medicos")}>Corpo clínico</button><button type="button" onClick={() => openModal("careers")}>Trabalhe conosco</button><button type="button" onClick={() => openModal("corporate")}>Portal corporativo</button></div>
          <div><strong>Unidades</strong>{units.map((unit) => <button type="button" key={unit.id} onClick={() => { setActiveUnit(unit); scrollTo("unidades"); }}>{unit.name}</button>)}</div>
        </div>
        <div className="container footer-bottom">
          <p>Projeto conceitual desenvolvido pela LUDO Digital. Clínica, profissionais, eventos e informações são fictícios.</p>
          <span>Experiência demonstrativa · 2026</span>
        </div>
      </footer>

      <AnimatePresence>
        {modal === "appointment" && (
          <Modal onClose={closeModal} className="appointment-modal">
            <div className="modal-heading">
              <span className="modal-icon"><CalendarDays /></span>
              <div><small>Agendamento demonstrativo</small><h2>Vamos cuidar de você</h2></div>
            </div>
            <div className="stepper">
              {[1,2,3,4].map((step) => <span key={step} className={appointmentStep >= step ? "active" : ""}><b>{appointmentStep > step ? <Check size={14} /> : step}</b></span>)}
            </div>

            {appointmentStep === 1 && (
              <div className="appointment-step">
                <h3>O que você precisa?</h3>
                <div className="choice-grid two-columns">
                  {["Consulta", "Exame"].map((type) => (
                    <button type="button" key={type} className={appointment.type === type ? "selected" : ""} onClick={() => setAppointment((current) => ({ ...current, type }))}>
                      {type === "Consulta" ? <Stethoscope /> : <TestTube />}<span><strong>{type}</strong><small>{type === "Consulta" ? "Encontre um especialista" : "Agende um diagnóstico"}</small></span><Check />
                    </button>
                  ))}
                </div>
                <label className="select-field"><span>Especialidade ou exame</span><select value={appointment.service} onChange={(event) => setAppointment((current) => ({ ...current, service: event.target.value }))}>{appointment.type === "Consulta" ? specialties.map((item) => <option key={item.title}>{item.title}</option>) : exams.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
                <button className="button button-primary button-full" type="button" onClick={() => setAppointmentStep(2)}>Continuar <ArrowRight size={18} /></button>
              </div>
            )}

            {appointmentStep === 2 && (
              <div className="appointment-step">
                <h3>Escolha a unidade e a data</h3>
                <div className="choice-list">
                  {units.map((unit) => <button type="button" key={unit.id} className={appointment.unit === unit.name ? "selected" : ""} onClick={() => setAppointment((current) => ({ ...current, unit: unit.name }))}><MapPin /><span><strong>{unit.name}</strong><small>{unit.address}</small></span><Check /></button>)}
                </div>
                <div className="date-options">{["Amanhã", "Sexta, 01", "Sábado, 02"].map((date) => <button type="button" key={date} className={appointment.date === date ? "selected" : ""} onClick={() => setAppointment((current) => ({ ...current, date }))}>{date}</button>)}</div>
                <div className="modal-actions"><button className="button button-secondary" type="button" onClick={() => setAppointmentStep(1)}>Voltar</button><button className="button button-primary" type="button" onClick={() => setAppointmentStep(3)}>Ver horários <ArrowRight size={18} /></button></div>
              </div>
            )}

            {appointmentStep === 3 && (
              <div className="appointment-step">
                <h3>Selecione o melhor horário</h3>
                <div className="appointment-summary"><span><CalendarDays /></span><div><strong>{appointment.service}</strong><small>{appointment.unit} · {appointment.date}</small></div></div>
                <div className="time-grid">{["08:00", "08:40", "09:20", "10:00", "13:30", "14:10", "15:40", "17:20"].map((time) => <button type="button" key={time} className={appointment.time === time ? "selected" : ""} onClick={() => setAppointment((current) => ({ ...current, time }))}>{time}</button>)}</div>
                <div className="modal-actions"><button className="button button-secondary" type="button" onClick={() => setAppointmentStep(2)}>Voltar</button><button className="button button-primary" type="button" onClick={() => setAppointmentStep(4)}>Confirmar horário <ArrowRight size={18} /></button></div>
              </div>
            )}

            {appointmentStep === 4 && (
              <div className="confirmation-step">
                <motion.span className="confirmation-icon" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}><Check /></motion.span>
                <small>Agendamento demonstrativo concluído</small>
                <h3>Seu cuidado está reservado</h3>
                <p>{appointment.service} · {appointment.unit}<br />{appointment.date} às {appointment.time}</p>
                <div className="confirmation-code"><span>Código da experiência</span><strong>MS-2026-0842</strong></div>
                <button className="button button-primary button-full" type="button" onClick={() => { closeModal(); showToast("Agendamento demonstrativo salvo"); }}>Concluir experiência</button>
              </div>
            )}
          </Modal>
        )}

        {modal === "portal" && (
          <Modal onClose={closeModal} className="portal-modal">
            {!portalLogged ? (
              <div className="portal-login">
                <div className="portal-login-side">
                  <span className="modal-icon modal-icon-light"><Lock /></span>
                  <small>Portal do Paciente</small>
                  <h2>Sua saúde, organizada em um só lugar.</h2>
                  <p>Acesse consultas, resultados, prescrições e recomendações em uma experiência protegida e simples.</p>
                  <ul><li><Check /> Resultados e documentos</li><li><Check /> Histórico de atendimentos</li><li><Check /> Recomendações personalizadas</li></ul>
                </div>
                <div className="portal-login-form">
                  <span className="demo-badge">Acesso demonstrativo</span>
                  <h3>Olá, seja bem-vindo</h3>
                  <p>Use qualquer informação para experimentar.</p>
                  <label><span>CPF ou e-mail</span><input placeholder="000.000.000-00" /></label>
                  <label><span>Data de nascimento</span><input type="date" /></label>
                  <button className="button button-primary button-full" type="button" onClick={() => setPortalLogged(true)}>Acessar experiência <ArrowRight size={18} /></button>
                  <button className="portal-help" type="button" onClick={() => showToast("Ajuda demonstrativa solicitada")}>Precisa de ajuda para acessar?</button>
                </div>
              </div>
            ) : (
              <div className="portal-dashboard">
                <div className="portal-sidebar">
                  <div className="portal-brand"><span>+</span><strong>Mais Saúde</strong></div>
                  {["Resumo", "Consultas", "Exames", "Documentos"].map((tab) => <button type="button" key={tab} className={portalTab === tab ? "active" : ""} onClick={() => setPortalTab(tab)}>{tab === "Resumo" && <Activity />}{tab === "Consultas" && <CalendarDays />}{tab === "Exames" && <TestTube />}{tab === "Documentos" && <FileText />}{tab}</button>)}
                  <button className="portal-exit" type="button" onClick={() => setPortalLogged(false)}>Sair da demonstração</button>
                </div>
                <div className="portal-content">
                  <div className="portal-welcome"><div><small>Bem-vindo de volta,</small><h2>Alex Martins</h2></div><span className="avatar">AM</span></div>
                  {portalTab === "Resumo" && <><div className="portal-kpis"><article><span><CalendarDays /></span><small>Próxima consulta</small><strong>02 AGO · 14:30</strong><p>Cardiologia · Dra. Helena</p></article><article><span><FileText /></span><small>Novos resultados</small><strong>2 documentos</strong><p>Disponíveis para visualização</p></article><article><span><HeartPulse /></span><small>Plano de cuidado</small><strong>86% concluído</strong><p>Próxima ação em 5 dias</p></article></div><div className="portal-card"><div><small>Resultado mais recente</small><h3>Hemograma completo</h3><p>Resultado liberado em 29/07/2026</p></div><button type="button" onClick={() => showToast("Laudo demonstrativo baixado")}><Download size={17} /> Baixar laudo</button></div></>}
                  {portalTab === "Consultas" && <div className="portal-list"><h3>Suas consultas</h3><div><span><CalendarDays /></span><p><strong>Cardiologia</strong><small>02/08/2026 · 14:30 · Unidade Centro</small></p><b>Confirmada</b></div><div><span><Stethoscope /></span><p><strong>Clínica médica</strong><small>18/06/2026 · Dra. Marina Costa</small></p><b className="neutral">Concluída</b></div></div>}
                  {portalTab === "Exames" && <div className="portal-list"><h3>Resultados de exames</h3>{exams.slice(0,3).map((exam, index) => <div key={exam.id}><span><TestTube /></span><p><strong>{exam.name}</strong><small>{index === 0 ? "Resultado disponível" : "Histórico de 2026"}</small></p><button type="button" onClick={() => openExam(exam)}><Eye size={17} /></button></div>)}</div>}
                  {portalTab === "Documentos" && <div className="portal-list"><h3>Documentos e prescrições</h3>{["Prescrição digital", "Atestado médico", "Plano de cuidado"].map((document) => <div key={document}><span><FileText /></span><p><strong>{document}</strong><small>Atualizado em julho de 2026</small></p><button type="button" onClick={() => showToast(`${document} baixado`)}><Download size={17} /></button></div>)}</div>}
                </div>
              </div>
            )}
          </Modal>
        )}

        {modal === "doctor" && selectedDoctor && (
          <Modal onClose={closeModal} className="doctor-modal">
            <div className="doctor-modal-image"><img src={selectedDoctor.image} alt={selectedDoctor.name} /><span><Star size={15} fill="currentColor" /> 4,9</span></div>
            <div className="doctor-modal-content">
              <span className="doctor-specialty">{selectedDoctor.specialty}</span>
              <h2>{selectedDoctor.name}</h2>
              <small>{selectedDoctor.crm} · {selectedDoctor.languages}</small>
              <p>{selectedDoctor.bio}</p>
              <div className="doctor-tags">{selectedDoctor.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="doctor-modal-availability"><Clock3 /><span><small>Próxima disponibilidade</small><strong>{selectedDoctor.next}</strong></span></div>
              <button className="button button-primary button-full" type="button" onClick={() => startAppointment(selectedDoctor.specialty)}>Agendar com este profissional <ArrowRight size={18} /></button>
            </div>
          </Modal>
        )}

        {modal === "exam" && selectedExam && (
          <Modal onClose={closeModal} className="info-modal">
            <span className="modal-icon"><TestTube /></span>
            <small className="modal-kicker">{selectedExam.area}</small>
            <h2>{selectedExam.name}</h2>
            <div className="exam-details"><div><Clock3 /><span><small>Duração estimada</small><strong>{selectedExam.duration}</strong></span></div><div><FileText /><span><small>Prazo do resultado</small><strong>{selectedExam.result}</strong></span></div></div>
            <div className="preparation-box"><strong><ClipboardList size={18} /> Como se preparar</strong><p>{selectedExam.preparation}</p></div>
            <p className="modal-note">As orientações são fictícias e servem apenas para demonstrar a organização visual da experiência.</p>
            <button className="button button-primary button-full" type="button" onClick={() => startAppointment(selectedExam.name, "Exame")}>Agendar este exame <ArrowRight size={18} /></button>
          </Modal>
        )}

        {modal === "search" && (
          <Modal onClose={closeModal} className="search-modal">
            <div className="modal-heading"><span className="modal-icon"><Search /></span><div><small>Busca inteligente</small><h2>Encontre na Mais Saúde</h2></div></div>
            <div className="modal-search"><Search size={19} /><input autoFocus value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Digite um nome, exame ou especialidade" /></div>
            <div className="search-results">
              {!searchTerm && <div className="search-empty"><Sparkles /><p>Comece digitando para explorar médicos, exames e especialidades.</p></div>}
              {searchTerm && globalResults.length === 0 && <div className="search-empty"><Search /><p>Nenhum resultado encontrado para “{searchTerm}”.</p></div>}
              {globalResults.map((result, index) => (
                <button type="button" key={`${result.type}-${result.title}-${index}`} onClick={() => {
                  if (result.type === "Médico") openDoctor(result.data);
                  else if (result.type === "Exame") openExam(result.data);
                  else startAppointment(result.title);
                }}>
                  <span>{result.type === "Médico" ? <UserRound /> : result.type === "Exame" ? <TestTube /> : <Stethoscope />}</span>
                  <div><small>{result.type}</small><strong>{result.title}</strong><p>{result.subtitle}</p></div><ArrowRight size={18} />
                </button>
              ))}
            </div>
          </Modal>
        )}

        {modal === "live" && (
          <Modal onClose={closeModal} className="live-modal">
            <div className="modal-heading"><span className="modal-icon modal-icon-green"><Activity /></span><div><small>Fluxo demonstrativo</small><h2>Movimento da Unidade Centro</h2></div></div>
            <div className="live-modal-summary"><div><strong>23</strong><span>pacientes aguardando</span></div><div><strong>14 min</strong><span>tempo médio</span></div><div><strong>Normal</strong><span>situação geral</span></div></div>
            <div className="live-modal-list">{flowData.map((item) => <div key={item.sector}><span className="live-sector-icon"><Activity /></span><div><strong>{item.sector}</strong><div className="flow-meter"><span style={{ width: `${item.level}%` }} /></div><small>{item.patients} aguardando · fluxo {item.status.toLowerCase()}</small></div><b>{item.wait}</b></div>)}</div>
            <div className="live-disclaimer"><ShieldCheck size={18} /><p>Dados fictícios atualizados automaticamente para demonstrar a funcionalidade.</p></div>
          </Modal>
        )}

        {modal === "tour" && (
          <Modal onClose={closeModal} className="tour-modal">
            <div className="tour-visual"><img src="https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1400&q=90" alt="Interior da clínica" /><span><Play size={28} fill="currentColor" /></span></div>
            <div><small className="modal-kicker">Tour imersivo</small><h2>Entre na Mais Saúde</h2><p>Explore recepção, consultórios, diagnóstico por imagem, internação e espaços de acolhimento em uma apresentação conceitual.</p><div className="tour-steps"><span className="active">Recepção</span><span>Consultórios</span><span>Diagnóstico</span><span>Internação</span></div><button className="button button-primary button-full" type="button" onClick={() => showToast("Tour demonstrativo iniciado")}>Iniciar tour de 2 minutos <Play size={17} /></button></div>
          </Modal>
        )}

        {modal === "history" && (
          <Modal onClose={closeModal} className="info-modal wide-info-modal">
            <span className="modal-icon"><HeartPulse /></span><small className="modal-kicker">Nossa história</small><h2>Uma clínica criada para aproximar cuidado e confiança.</h2><p>Na narrativa conceitual da Mais Saúde, tudo começou com uma pergunta: como oferecer tecnologia sem tornar a experiência fria? A resposta foi construir uma jornada em que cada informação chega no momento certo, cada ambiente acolhe e cada profissional consegue enxergar o paciente por inteiro.</p><div className="history-timeline"><div><strong>2011</strong><p>Nasce a primeira unidade, com foco em atendimento integrado.</p></div><div><strong>2018</strong><p>A experiência digital conecta consultas, exames e acompanhamento.</p></div><div><strong>2026</strong><p>O ecossistema Mais Saúde reúne pacientes, equipes e conhecimento.</p></div></div>
          </Modal>
        )}

        {modal === "corporate" && (
          <Modal onClose={closeModal} className="corporate-modal">
            <div className="corporate-demo-header"><div className="portal-brand"><span>+</span><strong>Mais Saúde Pessoas</strong></div><div className="avatar">MC</div></div>
            <div className="corporate-demo-body"><aside><button className="active" type="button"><Activity />Visão geral</button><button type="button"><Bell />Comunicados</button><button type="button"><CalendarDays />Minha escala</button><button type="button"><FileText />Documentos</button><button type="button"><GraduationCap />Treinamentos</button></aside><main><small>Quinta-feira, 30 de julho</small><h2>Bom dia, Marina</h2><p>Veja o que precisa da sua atenção hoje.</p><div className="corporate-kpis"><article><span>03</span><strong>Comunicados</strong><small>1 importante</small></article><article><span>08h</span><strong>Próximo turno</strong><small>Unidade Centro</small></article><article><span>72%</span><strong>Trilha anual</strong><small>2 cursos pendentes</small></article></div><div className="corporate-feed"><strong>Atualizações da equipe</strong><div><span className="avatar avatar-small">RH</span><p><b>Novo benefício disponível</b><small>Consulte as condições no portal.</small></p><span>Agora</span></div><div><span className="avatar avatar-small">CI</span><p><b>Treinamento de segurança</b><small>Conclusão obrigatória até sexta-feira.</small></p><span>Hoje</span></div></div></main></div>
          </Modal>
        )}

        {modal === "university" && (
          <Modal onClose={closeModal} className="university-modal">
            <div className="university-hero"><span className="modal-icon modal-icon-light"><GraduationCap /></span><small>Universidade Mais Saúde</small><h2>Conhecimento que transforma o cuidado.</h2><p>Uma plataforma interna com trilhas, cursos, avaliações e certificados.</p><div className="progress-circle"><strong>72%</strong><span>da trilha anual</span></div></div><div className="course-list"><h3>Continue aprendendo</h3><article><span><Play /></span><div><strong>Experiência humanizada</strong><small>Módulo 3 de 5 · 18 minutos</small><div className="course-progress"><span style={{ width: "65%" }} /></div></div><button type="button" onClick={() => showToast("Curso demonstrativo iniciado")}>Continuar</button></article><article><span><ShieldCheck /></span><div><strong>Segurança do paciente</strong><small>Certificação obrigatória · 45 minutos</small><div className="course-progress"><span style={{ width: "20%" }} /></div></div><button type="button" onClick={() => showToast("Curso demonstrativo iniciado")}>Iniciar</button></article><article><span><Users /></span><div><strong>Comunicação em equipe</strong><small>Trilha de liderança · 32 minutos</small><div className="course-progress"><span style={{ width: "0%" }} /></div></div><button type="button" onClick={() => showToast("Curso demonstrativo iniciado")}>Iniciar</button></article></div>
          </Modal>
        )}

        {modal === "careers" && (
          <Modal onClose={closeModal} className="info-modal careers-modal">
            <span className="modal-icon"><Briefcase /></span><small className="modal-kicker">Trabalhe conosco</small><h2>Venha transformar a experiência de cuidar.</h2><p>Conheça oportunidades fictícias e experimente como seria uma jornada de candidatura simples e acolhedora.</p><div className="job-list">{["Enfermeiro(a) assistencial", "Analista de experiência do paciente", "Recepcionista clínica"].map((job, index) => <button type="button" key={job} onClick={() => showToast(`Candidatura demonstrativa para “${job}” iniciada`)}><span><strong>{job}</strong><small>{index === 0 ? "Hospital Mais Saúde · Presencial" : index === 1 ? "Unidade Centro · Híbrido" : "Unidade Jardins · Presencial"}</small></span><ArrowRight /></button>)}</div>
          </Modal>
        )}

        {modal === "insurance" && (
          <Modal onClose={closeModal} className="info-modal">
            <span className="modal-icon"><ShieldCheck /></span><small className="modal-kicker">Convênios</small><h2>Consulte sua cobertura</h2><p>Escolha um plano fictício para visualizar como a confirmação poderia acontecer durante o agendamento.</p><div className="insurance-select-grid">{["VIVA+", "PLENA", "BEMCARE", "SAÚDE ONE", "VIDA PRIME", "UNION"].map((name) => <button type="button" key={name} onClick={() => showToast(`${name}: cobertura demonstrativa confirmada`)}>{name}<Check size={16} /></button>)}</div><p className="modal-note">A lista é inteiramente fictícia e não representa convênios reais.</p>
          </Modal>
        )}

        {modal === "hospitalization" && (
          <Modal onClose={closeModal} className="info-modal wide-info-modal">
            <span className="modal-icon"><BedDouble /></span><small className="modal-kicker">Internação e acompanhantes</small><h2>Informação e acolhimento durante toda a permanência.</h2><p>Esta área demonstraria orientações, horários de visita, serviços do quarto, equipe assistencial e acompanhamento para familiares.</p><div className="hospitalization-grid"><article><Clock3 /><strong>Visitas</strong><p>Todos os dias, das 10h às 20h, com regras específicas por unidade.</p></article><article><Users /><strong>Acompanhantes</strong><p>Cadastro digital, orientações e identificação diretamente pelo portal.</p></article><article><Bell /><strong>Atualizações</strong><p>Notificações fictícias sobre procedimentos e etapas da alta.</p></article></div><button className="button button-primary button-full" type="button" onClick={() => showToast("Guia demonstrativo de internação aberto")}>Abrir guia do paciente <ArrowRight size={18} /></button>
          </Modal>
        )}

        {modal === "units" && (
          <Modal onClose={closeModal} className="info-modal wide-info-modal">
            <span className="modal-icon"><MapPin /></span><small className="modal-kicker">Mapa de unidades</small><h2>Encontre a Mais Saúde mais próxima</h2><div className="fake-map"><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" />{units.map((unit, index) => <button type="button" key={unit.id} style={{ left: `${24 + index * 28}%`, top: `${28 + (index % 2) * 28}%` }} onClick={() => { setActiveUnit(unit); closeModal(); scrollTo("unidades"); }}><MapPin /><span>{unit.name}</span></button>)}</div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
