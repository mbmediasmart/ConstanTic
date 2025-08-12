import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Microchip,
  Users,
  Building,
  CalendarDays,
  Eye,
  Handshake,
  Briefcase,
  Camera,
  Laptop,
  Smartphone,
  Cloud,
  Bot,
  Shield,
  Database,
  FileText,
  Newspaper,
  Settings,
  Download,
  MapPin,
  Mail,
  Phone,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CountdownTimer } from "@/components/countdown-timer";
import { Lightbox } from "@/components/lightbox";
import { ScrollReveal } from "@/components/scroll-reveal";
import constanticLogoPath from "@assets/Constantic logo BLANC-01-02[1]_1754902337600.png";
import bannerImagePath from "@assets/banner-constantic_1754902412665.png";

// Animated Counter Component
const AnimatedCounter = ({
  value,
  suffix = "",
  duration = 2,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!hasAnimated) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min(
        (timestamp - startTimestamp) / (duration * 1000),
        1,
      );

      setCount(Math.floor(progress * value));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasAnimated, value, duration]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => setHasAnimated(true)}
      className="text-4xl font-bold mb-2"
    >
      {count}
      {suffix}
    </motion.div>
  );
};

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const stats = [
    {
      icon: Users,
      count: "4000+",
      label: "visiteurs",
      gradient: "gradient-to-r from-emerald-400 to-cyan-400",
      countNumber: 4000,
      bgGradient: "from-emerald-500/20 to-cyan-500/20",
    },
    {
      icon: Building,
      count: "50+",
      label: "Exposants",
      gradient: "gradient-to-r from-purple-400 to-pink-400",
      countNumber: 50,
      bgGradient: "from-purple-500/20 to-pink-500/20",
    },
    {
      icon: CalendarDays,
      count: "3",
      label: "Jours d'innovation",
      gradient: "gradient-to-r from-blue-400 to-indigo-400",
      countNumber: 3,
      bgGradient: "from-blue-500/20 to-indigo-500/20",
    },
  ];

  const exhibitors = [
    { icon: Laptop, name: "TechCorp", gradient: "gradient-teal-blue" },
    {
      icon: Smartphone,
      name: "InnovateTech",
      gradient: "gradient-purple-pink",
    },
    { icon: Cloud, name: "CloudSoft", gradient: "gradient-blue-violet" },
    { icon: Bot, name: "AI Solutions", gradient: "gradient-pink-teal" },
    { icon: Shield, name: "CyberSec", gradient: "gradient-teal-violet" },
    { icon: Database, name: "DataDriven", gradient: "gradient-blue-pink" },
  ];

  const benefits = [
    {
      icon: Eye,
      title: "Visibilité",
      description: "Augmentez votre visibilité auprès de 4000+ visiteurs",
      gradient: "gradient-teal-blue",
    },
    {
      icon: Handshake,
      title: "Networking",
      description:
        "Créez des connexions précieuses avec les leaders du secteur",
      gradient: "gradient-purple-pink",
    },
    {
      icon: Briefcase,
      title: "Opportunités B2B",
      description: "Développez votre portefeuille client et partenaires",
      gradient: "gradient-blue-violet",
    },
    {
      icon: Camera,
      title: "Couverture Média",
      description:
        "Bénéficiez d'une couverture médiatique complète sur 3 jours",
      gradient: "gradient-pink-teal",
    },
  ];

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Tech exhibition hall",
      title: "Exposition 2024",
    },
    {
      src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Business networking event",
      title: "Networking Session",
    },
    {
      src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Conference presentation",
      title: "Keynote 2024",
    },
    {
      src: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Innovation showcase",
      title: "Innovation Lab",
    },
    {
      src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Award ceremony",
      title: "Cérémonie de Prix",
    },
    {
      src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Panel discussion",
      title: "Table Ronde",
    },
  ];

  const documents = [
    {
      icon: FileText,
      title: "Dossier synthèse",
      description: "Vue d'ensemble complète de l'événement ConstanTIC 2025",
      gradient: "gradient-teal-blue",
    },
    {
      icon: Newspaper,
      title: "Dossier de presse",
      description: "Informations médiatiques et ressources de communication",
      gradient: "gradient-purple-pink",
    },
    {
      icon: Settings,
      title: "Dossier technique",
      description: "Spécifications techniques et guide d'installation",
      gradient: "gradient-blue-violet",
    },
  ];

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1c1335] via-[#1c1335] to-[#00ffce] text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 py-3 md:py-4 glass-effect border-b border-white/10 shadow-xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="cursor-pointer"
              whileHover={{
                scale: 1.05,
                rotate: [0, -2, 2, -2, 0],
                transition: { duration: 0.6 },
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.img
                src={constanticLogoPath}
                alt="ConstanTIC Logo"
                className="w-32 h-12 md:w-40 md:h-14 object-contain"
                animate={{
                  filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"],
                  y: [0, -2, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <button
                onClick={() => scrollToSection("about")}
                className="hover:text-[#00ffce] transition-colors duration-300"
              >
                À propos
              </button>
              <button
                onClick={() => scrollToSection("exposants")}
                className="hover:text-[#00ffce] transition-colors duration-300"
              >
                Exposants
              </button>
              <button
                onClick={() => scrollToSection("conferences")}
                className="hover:text-[#00ffce] transition-colors duration-300"
              >
                Conférences
              </button>
              <button
                onClick={() => scrollToSection("galerie")}
                className="hover:text-[#00ffce] transition-colors duration-300"
              >
                Galerie
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="hover:text-[#00ffce] transition-colors duration-300"
              >
                Contact
              </button>
            </div>

            {/* Registration Buttons for Desktop */}
            <div className="hidden lg:flex items-center space-x-3">
              <Link href="/register-visitor">
                <Button className="px-4 py-2 bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300">
                  Visiteur
                </Button>
              </Link>
              <Link href="/register-exhibitor">
                <Button className="px-4 py-2 bg-gradient-to-r from-[#1c1335] to-[#00ffce] text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300">
                  Exposant
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg bg-white/5 hover:bg-white/15 transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Ouvrir le menu"
            >
              <ChevronDown
                className={`text-xl transition-transform duration-300 ${
                  isMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <motion.div
            className="absolute top-full left-0 w-full glass-effect backdrop-blur-xl border-t border-white/10 md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col p-4 space-y-4">
              <button
                onClick={() => {
                  scrollToSection("about");
                  setIsMenuOpen(false);
                }}
                className="text-left hover:text-[#00ffce] transition-colors duration-300"
              >
                À propos
              </button>
              <button
                onClick={() => {
                  scrollToSection("exposants");
                  setIsMenuOpen(false);
                }}
                className="text-left hover:text-[#00ffce] transition-colors duration-300"
              >
                Exposants
              </button>
              <button
                onClick={() => {
                  scrollToSection("conferences");
                  setIsMenuOpen(false);
                }}
                className="text-left hover:text-[#00ffce] transition-colors duration-300"
              >
                Conférences
              </button>
              <button
                onClick={() => {
                  scrollToSection("galerie");
                  setIsMenuOpen(false);
                }}
                className="text-left hover:text-[#00ffce] transition-colors duration-300"
              >
                Galerie
              </button>
              <button
                onClick={() => {
                  scrollToSection("contact");
                  setIsMenuOpen(false);
                }}
                className="text-left hover:text-[#00ffce] transition-colors duration-300"
              >
                Contact
              </button>
              <div className="pt-2 border-t border-white/10">
                <Link href="/register-visitor">
                  <Button className="w-full mb-2 bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300">
                    S'inscrire comme Visiteur
                  </Button>
                </Link>
                <Link href="/register-exhibitor">
                  <Button className="w-full bg-gradient-to-r from-[#1c1335] to-[#00ffce] text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300">
                    S'inscrire comme Exposant
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            src={bannerImagePath}
            alt="ConstanTIC 2025 Banner"
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c1335]/90 via-[#1c1335]/60 to-[#00ffce]/20"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <ScrollReveal>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-[#00ffce] to-white bg-clip-text text-transparent">
                ConstanTIC
              </h1>
              <motion.div
                className="text-3xl md:text-5xl font-bold mb-8 text-[#00ffce]"
                animate={{
                  textShadow: [
                    "0 0 20px rgba(0, 255, 206, 0.5)",
                    "0 0 40px rgba(0, 255, 206, 0.8)",
                    "0 0 20px rgba(0, 255, 206, 0.5)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                2025
              </motion.div>
              <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto text-gray-200">
                Le plus grand salon algérien dédié aux technologies de l'information
                et de la communication.
              </p>
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <motion.div
              className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link href="/register-visitor">
                <Button className="px-8 py-4 bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <Users className="mr-2" />
                  S'inscrire comme Visiteur
                </Button>
              </Link>
              <Link href="/register-exhibitor">
                <Button className="px-8 py-4 bg-gradient-to-r from-[#1c1335] to-[#00ffce] text-white rounded-full font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <Building className="mr-2" />
                  S'inscrire comme Exposant
                </Button>
              </Link>
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={600}>
            <motion.div
              className="glass-effect p-6 rounded-2xl max-w-md mx-auto border border-white/20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex items-center justify-center space-x-4 mb-4">
                <CalendarDays className="text-[#00ffce] text-2xl" />
                <div className="text-left">
                  <div className="font-bold text-lg">17-19 Mars 2025</div>
                  <div className="text-gray-300">Constantine, Algérie</div>
                </div>
              </div>
              <CountdownTimer targetDate="2025-03-17T09:00:00" />
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-[#00ffce]/10 via-[#1c1335] to-[#2a1f47]">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center glass-effect rounded-2xl p-8 border border-white/10"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`w-16 h-16 bg-${stat.bgGradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <stat.icon className="text-2xl text-white" />
                  </div>
                  <AnimatedCounter
                    value={stat.countNumber}
                    suffix={stat.count.includes("+") ? "+" : ""}
                    duration={2}
                  />
                  <p className="text-gray-300">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-[#2a1f47] via-[#1c1335] to-[#00ffce]/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">À propos de ConstanTIC</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                ConstanTIC est l'événement incontournable des technologies en Algérie, 
                rassemblant les leaders de l'industrie, les innovateurs et les professionnels 
                du secteur TIC.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <h3 className="text-3xl font-bold mb-6">L'innovation au cœur de l'Algérie</h3>
                <p className="text-lg text-gray-300 mb-6">
                  Depuis sa création, ConstanTIC s'est imposé comme le rendez-vous 
                  incontournable des professionnels des TIC en Algérie et en Afrique du Nord.
                </p>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#00ffce] rounded-full mr-3"></div>
                    Exposition des dernières innovations technologiques
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#00ffce] rounded-full mr-3"></div>
                    Conférences avec des experts internationaux
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#00ffce] rounded-full mr-3"></div>
                    Opportunités de networking et partenariats
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#00ffce] rounded-full mr-3"></div>
                    Plateforme de lancement pour les startups
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <motion.img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="ConstanTIC Event"
                className="rounded-2xl shadow-2xl w-full"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Exhibitors Section */}
      <section id="exposants" className="py-20 bg-gradient-to-br from-[#00ffce]/15 via-[#1c1335] to-[#2a1f47]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Nos Exposants</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Découvrez les entreprises et startups qui façonnent l'avenir des technologies en Algérie.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="text-center glass-effect rounded-2xl p-6 border border-white/10"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <benefit.icon className="text-2xl text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">{benefit.title}</h4>
                  <p className="text-gray-300 text-sm">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galerie" className="py-20 bg-gradient-to-br from-[#2a1f47] via-[#00ffce]/20 to-[#1c1335]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Galerie</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Revivez les moments forts des éditions précédentes de ConstanTIC.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <Lightbox images={galleryImages} />
          </ScrollReveal>
        </div>
      </section>

      {/* Documents Section */}
      <section className="py-20 bg-gradient-to-br from-[#00ffce]/15 via-[#1c1335] to-[#2a1f47]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Documents</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Téléchargez nos documents officiels pour plus d'informations sur ConstanTIC 2025.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {documents.map((doc, index) => (
              <ScrollReveal key={index} delay={index * 200}>
                <motion.div
                  className="group cursor-pointer glass-effect rounded-2xl p-8 border border-white/10 text-center"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <doc.icon className="text-2xl text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{doc.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{doc.description}</p>
                  <Button className="bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white rounded-full px-6 py-2 hover:shadow-lg transition-all duration-300">
                    <Download className="mr-2 h-4 w-4" />
                    Télécharger
                  </Button>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-[#1c1335] via-[#2a1f47] to-[#00ffce]/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Contact</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Contactez-nous pour plus d'informations sur ConstanTIC 2025.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="text-center glass-effect rounded-2xl p-8 border border-white/10">
                <MapPin className="text-[#00ffce] text-3xl mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Adresse</h3>
                <p className="text-gray-300">
                  Palais des Expositions<br />
                  Constantine, Algérie
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="text-center glass-effect rounded-2xl p-8 border border-white/10">
                <Mail className="text-[#00ffce] text-3xl mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <p className="text-gray-300">
                  info@constantic2025.dz<br />
                  contact@constantic2025.dz
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div className="text-center glass-effect rounded-2xl p-8 border border-white/10">
                <Phone className="text-[#00ffce] text-3xl mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Téléphone</h3>
                <p className="text-gray-300">
                  +213 31 92 34 56<br />
                  +213 560 25 06 12
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1c1335] border-t border-white/10 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <img
                src={constanticLogoPath}
                alt="ConstanTIC Logo"
                className="w-32 h-12 object-contain mb-4"
              />
              <p className="text-gray-400 text-sm">
                Le plus grand salon algérien dédié aux technologies de l'information
                et de la communication.
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Contact</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="text-[#00ffce] mt-1" />
                  <div>
                    <div className="font-semibold">Adresse</div>
                    <div className="text-gray-300 text-sm">
                      Palais des Expositions, Constantine
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className="text-[#00ffce] mt-1" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-gray-300 text-sm">
                      info@constantic2025.dz
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="text-[#00ffce] mt-1" />
                  <div>
                    <div className="font-semibold">Téléphone</div>
                    <div className="text-gray-300 text-sm">
                      +213 560 25 06 12
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Liens rapides</h3>
              <div className="space-y-3">
                <button
                  onClick={() => scrollToSection("about")}
                  className="block text-gray-300 hover:text-[#00ffce] transition-colors text-left"
                >
                  À propos
                </button>
                <button
                  onClick={() => scrollToSection("exposants")}
                  className="block text-gray-300 hover:text-[#00ffce] transition-colors text-left"
                >
                  Exposants
                </button>
                <button
                  onClick={() => scrollToSection("galerie")}
                  className="block text-gray-300 hover:text-[#00ffce] transition-colors text-left"
                >
                  Galerie
                </button>
              </div>
            </div>

            {/* Registration */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Inscription</h3>
              <div className="space-y-3">
                <Link href="/register-visitor">
                  <Button className="w-full bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300">
                    Visiteur
                  </Button>
                </Link>
                <Link href="/register-exhibitor">
                  <Button className="w-full bg-gradient-to-r from-[#1c1335] to-[#00ffce] text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300">
                    Exposant
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 ConstanTIC. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}