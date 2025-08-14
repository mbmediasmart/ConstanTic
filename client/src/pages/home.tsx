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
  Store,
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
  const [isDocumentsOpen, setIsDocumentsOpen] = useState(false);

  // Close documents dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isDocumentsOpen) {
        const target = event.target as Element;
        if (!target.closest(".documents-dropdown")) {
          setIsDocumentsOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDocumentsOpen]);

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
      gradient: "gradient-to-r from-[#00995c] to-[#66ffcc]",
      countNumber: 50,
      bgGradient: "from-[#00995c]/20 to-[#66ffcc]/20",
    },
    {
      icon: CalendarDays,
      count: "3",
      label: "Jours d'innovation",
      gradient: "gradient-to-r from-[#00ffce] to-[#1c1335]",
      countNumber: 3,
      bgGradient: "from-[#00ffce]/20 to-[#1c1335]/20",
    },
  ];

  {/* Conferences Section */}
  
  const conferences2024 = [
    {
      title: "CONFÉRENCE : Quels modèles de financement pour les startups algériennes",
      speaker: "Présenté par Mr Yazid BENMOUHOUB, Directeur Général de la Bourse d’Alger (SGBV / Algiers Stock Exchange)",
    },
    {
      title: "CONFÉRENCE : Cybersécurité vs souveraineté numérique",
      speaker: "Pr. Nacira GHOULAMI-ZINE, Directrice du Laboratoire de Réseaux & Systèmes – LRS",
    },
    {
      title: "CONFÉRENCE : Créer, Innover, Inspirer : L’impact positif de l’entrepreneuriat",
      speaker: "M. Karim EMBAREK, Chief Operating Officer du Digital African Summit, organisateur des dix éditions d’Algeria 2.0 et co-fondateur du GAAN",
    },
    {
      title: "CONFÉRENCE : Quel état de sécurisation des entreprises algériennes ?",
      speaker: "M. Salim BECHIRI, Co‑fondateur et General Manager de la société Realistic Security",
    },
    {
      title: "CONFÉRENCE : Les tendances technologiques jusqu’en 2023",
      speaker: "Mr Nizar Djalal ADNANI, Enseignant‑chercheur à l’Université d’Oran 2, Docteur en Marketing, Co‑fondateur de Makers Labs Incubator Oran",
    },
    {
      title: "CONFÉRENCE : L’IA, une réponse innovante à tous les niveaux de la chaîne de valeur de l’assurance",
      speaker: "Dr Samira DJEHICHE, Enseignante‑chercheuse et experte internationale en marketing digital des assurances",
    },
    {
      title: "CONFÉRENCE : Comment maintenir la transformation digitale",
      speaker: "M. Mohamed Lamine BERKANE, Enseignant‑chercheur et Chef du Bureau stratégique pour la numérisation à l’Université de Constantine 2 – Abdelhamid Mehri",
    },
    {
      title: "CONFÉRENCE : L’Open Innovation et le rôle des startups dans le développement des industries",
      speaker: "Mme Ouidad BENDIFALLAH, Consultante en innovation et entrepreneuriat",
    },
    {
      title: "CONFÉRENCE : La révolution du Cloud Computing et ses avantages et solutions",
      speaker: "M. Mohamed Lamine BELBACHIR, MBA International en Stratégie et Management (Paris Sorbonne)",
    },
    {
      title: "CONFÉRENCE : La data intelligence à l’ère du Big Data",
      speaker: "Mr Abdelmalek CHETTA, Co‑propriétaire d’ITIHAD GROUP et membre du conseil d’administration du GAAN",
    },
    {
      title: "CONFÉRENCE : L’Internet des Objets Médicaux (IoMT) : Catalyseur d’innovation dans le triangle de la santé",
      speaker: "Dr Nardjes BOUCHEMAL, Enseignante‑chercheuse spécialisée en IA et Internet des objets",
    },
    {
      title: "CONFÉRENCE : La gouvernance du Digital",
      speaker: "Mr Fateh Eddine KEZZIM, Ancien Directeur de l’Écosystème et du soutien à l’Économie Numérique – MNS",
    },
    {
      title: "CONFÉRENCE : L’impact des Fintechs sur l’économie algérienne",
      speaker: "Dr Nassim Lotfi ZEGHBID, Enseignant‑chercheur à l’École Supérieure de Comptabilité et de Finance – Constantine",
    },
    {
      title: "CONFÉRENCE : Naviguer dans l’univers des Fintechs : Démystifier la finance digitale",
      speaker: "Dr Loubna BOUTAMINE, Enseignante‑chercheuse à l’École Supérieure de Comptabilité et de Finance – Constantine",
    },
  ];

  const conferences2021 = [
    {
      title: "L’écosystème numérique en Algérie",
      speaker: "M. Fatteh Eddine KEZZIM, Directeur de l'Ecosystème et de l'Appui à l'Economie Numérique – Ministère de la Numérisation et des Statistiques",
    },
    {
      title: "Quel modèle économique, à l’ère de la transformation digitale ?",
      speaker: "Dr. Hassan DARAR, Directeur général de la Numérisation – Ministère de la Numérisation et des Statistiques",
    },
    {
      title: "Entrepreneuriat, Intelligence Artificielle... Quelles opportunités ?",
      speaker: "Dr Sandra SAIBI, Enseignante-chercheuse – Université de Constantine",
    },
    {
      title: "Intégration des TICE dans les enseignements entre utilité et cyber-risques : cas des Mathématiques",
      speaker: "Mme Samia KEBBOUCHE MEHADDENE, Présidente fondatrice de l’Association Algérienne pour le développement de l'enseignement des Mathématiques, consultante TICE",
    },
    {
      title: "L’assurance, facteur de résilience de l’économie face aux risques cyber",
      speaker: "Mme Samira DJEHICHE, Chercheuse & Experte en marketing digital des assurances / Cyber Risk Insurance",
    },
    {
      title: "Numérisation du secteur public : défis de la gouvernance du système d’information local tout en adhérant à l’écosystème numérique sectoriel",
      speaker: "Dr Chehili HAMZA, Enseignant-chercheur – Université Frères Mentouri – Constantine 1",
    },
    {
      title: "Usage non monétaire de la blockchain pour un meilleur partage de la valeur et une meilleure sécurité",
      speaker: "Mme Samia AITOUCHE, Enseignante-chercheuse – Université Batna 2, Algérie",
    },
    {
      title: "L’exploitation du Big Data dans le domaine des affaires",
      speaker: "Mme Ismahene NEMOUCHI – Université Abdelhamid Mehri – Constantine 2",
    },
    {
      title: "L’évolution des métiers pour accompagner la transformation digitale",
      speaker: "M. Fouad SAIGHI – Altip Learning Management System",
    },
    {
      title: "Application de l’intelligence artificielle : relation université - société",
      speaker: "Dr Hanane ZERMANE, Enseignante-chercheuse – Université Batna 2",
    },
    {
      title: "Intelligence Artificielle : Les bases, les techniques et les applications",
      speaker: "Dr Rostom MENNOUR, Enseignant-chercheur – Université Abdelhamid Mehri – Constantine 2",
    },
    {
      title: "Internet of Things et Cloud Computing : vers une usine intelligente",
      speaker: "Dina DJEGHAR et Aïcha BOUHENTALA – Université Batna 2",
    },
  ];

  {/* Conferences Section */}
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
      description: "Vue d'ensemble complète de l'événement ConstanTIC",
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
                onClick={() => scrollToSection("galerie")}
                className="hover:text-[#00ffce] transition-colors duration-300"
              >
                Galerie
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

              {/* Documents Dropdown */}
              <div className="relative documents-dropdown">
                <button
                  onClick={() => setIsDocumentsOpen(!isDocumentsOpen)}
                  className="flex items-center space-x-1 hover:text-[#00ffce] transition-colors duration-300"
                >
                  <span>Documents</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${isDocumentsOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {isDocumentsOpen && (
                  <motion.div
                    className="absolute top-full left-0 mt-2 w-72 bg-[#1c1335]/95 backdrop-blur-xl border border-white/20 rounded-lg shadow-xl z-50"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="p-4 space-y-2">
                      <a
                        href="/attached_assets/Dossier-Synthese-ConstanTIC-2025_1754913129988.pdf"
                        download="Dossier-Synthese-ConstanTIC-2025.pdf"
                        className="flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg transition-colors duration-300"
                        onClick={() => setIsDocumentsOpen(false)}
                      >
                        <FileText className="w-5 h-5 text-[#00ffce]" />
                        <div>
                          <div className="font-medium">
                            Dossier Synthèse 2025
                          </div>
                          <div className="text-sm text-white/60">
                            Vue d'ensemble complète
                          </div>
                        </div>
                        <Download className="w-4 h-4 ml-auto" />
                      </a>

                      <a
                        href="/attached_assets/Rapport_Constantic_2021.pdf"
                        download="Dossier-Presse-ConstanTIC-2025.pdf"
                        className="flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg transition-colors duration-300"
                        onClick={() => setIsDocumentsOpen(false)}
                      >
                        <Newspaper className="w-5 h-5 text-[#00ffce]" />
                        <div>
                          <div className="font-medium">Dossier de Presse</div>
                          <div className="text-sm text-white/60">
                            Ressources médiatiques
                          </div>
                        </div>
                        <Download className="w-4 h-4 ml-auto" />
                      </a>

                      <div className="border-t border-white/10 pt-2">
                        <div className="text-xs text-white/50 px-3 py-1">
                          Archives disponibles:
                        </div>
                        <a
                          href="/api/download/dossier-presse2021"
                          download="Dossier-Presse-ConstanTIC-2021.pdf"
                          className="flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg transition-colors duration-300"
                          onClick={() => setIsDocumentsOpen(false)}
                        >
                          <Settings className="w-5 h-5 text-[#00ffce]" />
                          <div>
                            <div className="font-medium">
                              Dossier Presse 2021
                            </div>
                            <div className="text-sm text-white/60">
                            </div>
                          </div>
                          <Download className="w-4 h-4 ml-auto" />
                        </a>
                        <a
                          href="/api/download/dossier-presse2024"
                          download="Dossier-Presse-ConstanTIC-2024.pdf"
                          className="flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg transition-colors duration-300"
                          onClick={() => setIsDocumentsOpen(false)}
                        >
                          <Settings className="w-5 h-5 text-[#00ffce]" />
                          <div>
                            <div className="font-medium">
                              Dossier Presse 2024
                            </div>
                            <div className="text-sm text-white/60">
                            </div>
                          </div>
                          <Download className="w-4 h-4 ml-auto" />
                        </a>
                        <a
                          href="/api/download/dossier-synthese2021"
                          download="Dossier-Synthese-ConstanTIC-2021.pdf"
                          className="flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg transition-colors duration-300"
                          onClick={() => setIsDocumentsOpen(false)}
                        >
                          <Settings className="w-5 h-5 text-[#00ffce]" />
                          <div>
                            <div className="font-medium">
                              Dossier Synthèse 2021
                            </div>
                            <div className="text-sm text-white/60">
                            </div>
                          </div>
                          <Download className="w-4 h-4 ml-auto" />
                        </a>
                        <a
                          href="/api/download/dossier-synthese2024"
                          download="Dossier-Synthese-ConstanTIC-2024.pdf"
                          className="flex items-center space-x-3 p-3 hover:bg-white/10 rounded-lg transition-colors duration-300"
                          onClick={() => setIsDocumentsOpen(false)}
                        >
                          <Settings className="w-5 h-5 text-[#00ffce]" />
                          <div>
                            <div className="font-medium">
                              Dossier Synthèse 2024
                            </div>
                            <div className="text-sm text-white/60">
                            </div>
                          </div>
                          <Download className="w-4 h-4 ml-auto" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
              <button
                onClick={() => scrollToSection("contact")}
                className="hover:text-[#00ffce] transition-colors duration-300"
              >
                Contact
              </button>
            </div>

            {/* Registration Buttons for Desktop */}
            <div className="hidden lg:flex items-center space-x-3">
              <a
                href="/register-visitor"
                className="px-4 py-2 bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300"
              >
                Visiteur
              </a>
              <a
                href="/register-exhibitor"
                className="px-4 py-2 bg-gradient-to-r from-[#1c1335] to-[#00ffce] text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-300"
              >
                Exposant
              </a>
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
                className="text-left py-2 hover:text-[#00ffce] transition-colors duration-300"
              >
                À propos
              </button>
              <button
                onClick={() => {
                  scrollToSection("exposants");
                  setIsMenuOpen(false);
                }}
                className="text-left py-2 hover:text-[#00ffce] transition-colors duration-300"
              >
                Exposants
              </button>
              <button
                onClick={() => {
                  scrollToSection("conferences");
                  setIsMenuOpen(false);
                }}
                className="text-left py-2 hover:text-[#00ffce] transition-colors duration-300"
              >
                Conférences
              </button>

              {/* Documents Section for Mobile */}
              <div className="space-y-2">
                <div className="text-left py-2 text-[#00ffce] font-medium">
                  Documents
                </div>
                <div className="ml-4 space-y-2">
                  <a
                    href="/attached_assets/Dossier-Synthese-ConstanTIC-2025_1754913129988.pdf"
                    download="Dossier-Synthese-ConstanTIC-2025.pdf"
                    className="flex items-center space-x-2 py-1 text-sm hover:text-[#00ffce] transition-colors duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Dossier Synthèse 2025</span>
                    <Download className="w-4 h-4 ml-auto" />
                  </a>
                  <a
                    href="/attached_assets/Dossier-Presse-ConstanTIC-2025_1754913355416.pdf"
                    download="Dossier-Presse-ConstanTIC-2025.pdf"
                    className="flex items-center space-x-2 py-1 text-sm hover:text-[#00ffce] transition-colors duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Newspaper className="w-4 h-4" />
                    <span>Dossier de Presse</span>
                    <Download className="w-4 h-4 ml-auto" />
                  </a>
                  <a
                    href="/attached_assets/Dossier-Synthese-ConstanTIC-2025_1754912694358.pdf"
                    download="Dossier-Synthese-ConstanTIC-2024.pdf"
                    className="flex items-center space-x-2 py-1 text-sm hover:text-[#00ffce] transition-colors duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Settings className="w-4 h-4" />
                    <span>Dossier Synthèse 2024</span>
                    <Download className="w-4 h-4 ml-auto" />
                  </a>
                </div>
              </div>

              <button
                onClick={() => {
                  scrollToSection("galerie");
                  setIsMenuOpen(false);
                }}
                className="text-left py-2 hover:text-[#00ffce] transition-colors duration-300"
              >
                Galerie
              </button>
              <button
                onClick={() => {
                  scrollToSection("contact");
                  setIsMenuOpen(false);
                }}
                className="text-left py-2 hover:text-[#00ffce] transition-colors duration-300"
              >
                Contact
              </button>
              <a
                href="/register-visitor"
                className="px-4 py-2 bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white rounded-lg font-medium text-center hover:shadow-lg transition-all duration-300"
              >
                visiteur
              </a>
              <a
                href="/register-exhibitor"
                className="px-4 py-2 bg-gradient-to-r from-[#1c1335] to-[#00ffce] text-white rounded-lg font-medium text-center hover:shadow-lg transition-all duration-300"
              >
                Exposant
              </a>
            </div>
          </motion.div>
        )}
      </nav>
      {/* Top Banner - Positioned under navbar */}
      <motion.div
        className="w-full bg-gradient-to-r from-[#1c1335] to-[#2a1f47] border-b border-white/10 relative overflow-hidden mt-16 md:mt-20"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-constantic-teal/10 via-transparent to-constantic-blue/10"
          animate={{
            background: [
              "linear-gradient(90deg, rgba(16, 185, 129, 0.1) 0%, transparent 50%, rgba(59, 130, 246, 0.1) 100%)",
              "linear-gradient(90deg, rgba(59, 130, 246, 0.1) 0%, transparent 50%, rgba(139, 92, 246, 0.1) 100%)",
              "linear-gradient(90deg, rgba(139, 92, 246, 0.1) 0%, transparent 50%, rgba(16, 185, 129, 0.1) 100%)",
              "linear-gradient(90deg, rgba(16, 185, 129, 0.1) 0%, transparent 50%, rgba(59, 130, 246, 0.1) 100%)",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container mx-auto px-4 py-4 relative z-10">
          <motion.img
            src={bannerImagePath}
            alt="ConstanTIC 2025 Banner"
            className="w-full h-auto object-contain rounded-lg shadow-lg max-h-48 md:max-h-64"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>

        {/* Animated border effect */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-constantic-teal via-constantic-blue to-constantic-violet"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, delay: 0.5 }}
        />

        {/* Floating particles */}
        <motion.div
          className="absolute top-2 right-10 w-2 h-2 bg-constantic-teal rounded-full opacity-60"
          animate={{
            y: [0, -8, 0],
            opacity: [0.6, 1, 0.6],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-3 left-20 w-1.5 h-1.5 bg-constantic-blue rounded-full opacity-70"
          animate={{
            y: [0, -6, 0],
            opacity: [0.7, 1, 0.7],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </motion.div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1c1335] via-[#1c1335] to-[#00ffce] tech-pattern pt-32 md:pt-40">
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Floating Tech Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Circuit Board Pattern */}
          <motion.div
            className="absolute top-20 left-10 w-20 h-20 border-2 border-[#00ffce]/40 rounded-lg"
            animate={{
              y: [0, -15, 0],
              rotate: [0, 90, 0],
              borderColor: [
                "rgba(0, 255, 206, 0.4)",
                "rgba(28, 19, 53, 0.6)",
                "rgba(0, 255, 206, 0.4)",
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Inner circuit lines */}
            <div className="absolute inset-2 border border-[#00ffce]/20 rounded-sm">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#00ffce]/30"></div>
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#00ffce]/30"></div>
            </div>
          </motion.div>

          {/* Hexagonal Tech Form */}
          <motion.div
            className="absolute top-40 right-20 w-16 h-16 rotate-45"
            animate={{
              y: [0, -12, 0],
              rotate: [45, 135, 45],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <div
              className="w-full h-full border-2 border-[#1c1335]/50 bg-[#00ffce]/10 backdrop-blur-sm"
              style={{
                clipPath:
                  "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
              }}
            ></div>
          </motion.div>

          {/* Processor Chip Design */}
          <motion.div
            className="absolute bottom-40 left-20 w-14 h-14 border-2 border-[#00ffce]/50 bg-[#1c1335]/20 backdrop-blur-md rounded-sm"
            animate={{
              y: [0, -10, 0],
              boxShadow: [
                "0 0 10px rgba(0, 255, 206, 0.2)",
                "0 0 20px rgba(0, 255, 206, 0.5)",
                "0 0 10px rgba(0, 255, 206, 0.2)",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          >
            {/* Processor pins */}
            <div className="absolute -left-1 top-1 bottom-1 w-0.5 bg-[#00ffce]/40"></div>
            <div className="absolute -right-1 top-1 bottom-1 w-0.5 bg-[#00ffce]/40"></div>
            <div className="absolute left-1 -top-1 right-1 h-0.5 bg-[#00ffce]/40"></div>
            <div className="absolute left-1 -bottom-1 right-1 h-0.5 bg-[#00ffce]/40"></div>
            {/* Inner grid */}
            <div className="absolute inset-2 border border-[#00ffce]/30 rounded-sm">
              <div className="absolute top-1/3 left-0 right-0 h-px bg-[#00ffce]/20"></div>
              <div className="absolute top-2/3 left-0 right-0 h-px bg-[#00ffce]/20"></div>
              <div className="absolute left-1/3 top-0 bottom-0 w-px bg-[#00ffce]/20"></div>
              <div className="absolute left-2/3 top-0 bottom-0 w-px bg-[#00ffce]/20"></div>
            </div>
          </motion.div>

          {/* Digital Display Frame */}
          <motion.div
            className="absolute bottom-20 right-40 w-24 h-16 border-2 border-[#00ffce]/40 bg-[#1c1335]/30 backdrop-blur-sm rounded-md"
            animate={{
              y: [0, -8, 0],
              borderColor: [
                "rgba(0, 255, 206, 0.4)",
                "rgba(0, 255, 206, 0.8)",
                "rgba(0, 255, 206, 0.4)",
              ],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
          >
            {/* Screen content */}
            <div className="absolute inset-1 bg-[#1c1335]/50 rounded-sm flex items-center justify-center">
              <div className="w-4 h-4 border border-[#00ffce]/60 rounded-full animate-pulse"></div>
            </div>
            {/* Screen bezel */}
            <div className="absolute -top-0.5 left-2 right-2 h-1 bg-[#00ffce]/20 rounded-t"></div>
          </motion.div>

          {/* Network Node Connector */}
          <motion.div
            className="absolute top-32 right-32 w-12 h-12"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
            <div className="w-full h-full border-2 border-[#00ffce]/50 rounded-full bg-[#1c1335]/20 backdrop-blur-sm relative">
              {/* Connection points */}
              <div className="absolute top-0 left-1/2 w-2 h-2 bg-[#00ffce]/70 rounded-full transform -translate-x-1/2 -translate-y-1"></div>
              <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-[#00ffce]/70 rounded-full transform -translate-x-1/2 translate-y-1"></div>
              <div className="absolute left-0 top-1/2 w-2 h-2 bg-[#00ffce]/70 rounded-full transform -translate-x-1 -translate-y-1/2"></div>
              <div className="absolute right-0 top-1/2 w-2 h-2 bg-[#00ffce]/70 rounded-full transform translate-x-1 -translate-y-1/2"></div>
            </div>
          </motion.div>

          {/* Data Stream Visualization */}
          <motion.div
            className="absolute bottom-32 left-32 w-18 h-8"
            animate={{
              opacity: [0.3, 0.8, 0.3],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2.5,
            }}
          >
            <div className="flex space-x-1 items-center">
              <motion.div
                className="w-2 h-6 bg-[#00ffce]/60 rounded-sm"
                animate={{ height: ["1.5rem", "1rem", "1.5rem"] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              ></motion.div>
              <motion.div
                className="w-2 h-4 bg-[#00ffce]/40 rounded-sm"
                animate={{ height: ["1rem", "1.5rem", "1rem"] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
              ></motion.div>
              <motion.div
                className="w-2 h-5 bg-[#00ffce]/50 rounded-sm"
                animate={{ height: ["1.25rem", "0.75rem", "1.25rem"] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
              ></motion.div>
            </div>
          </motion.div>

          {/* Binary Code Animation */}
          <motion.div
            className="absolute top-60 left-40 text-[#00ffce]/30 font-mono text-xs"
            animate={{
              opacity: [0.3, 0.7, 0.3],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <div className="space-y-1">
              <div>1010</div>
              <div>0110</div>
              <div>1101</div>
            </div>
          </motion.div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Logo Animation with Floating Particles */}
            <motion.div
              className="mb-8 relative"
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* Floating particles around logo */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                  className="absolute -top-10 -left-10 w-4 h-4 bg-gradient-to-r from-constantic-teal to-constantic-blue rounded-full opacity-60"
                  animate={{
                    x: [0, 20, -10, 0],
                    y: [0, -15, 10, 0],
                    scale: [1, 1.2, 0.8, 1],
                    opacity: [0.6, 1, 0.4, 0.6],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute -top-5 -right-8 w-3 h-3 bg-gradient-to-r from-constantic-violet to-constantic-pink rounded-full opacity-70"
                  animate={{
                    x: [0, -15, 25, 0],
                    y: [0, 20, -5, 0],
                    scale: [1, 0.8, 1.3, 1],
                    opacity: [0.7, 1, 0.3, 0.7],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
                <motion.div
                  className="absolute -bottom-8 -left-12 w-5 h-5 bg-gradient-to-r from-constantic-blue to-constantic-violet rounded-full opacity-50"
                  animate={{
                    x: [0, 30, -20, 0],
                    y: [0, -25, 15, 0],
                    scale: [1, 1.5, 0.7, 1],
                    opacity: [0.5, 0.9, 0.2, 0.5],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                  }}
                />
                <motion.div
                  className="absolute -bottom-6 -right-10 w-2 h-2 bg-gradient-to-r from-constantic-pink to-constantic-teal rounded-full opacity-80"
                  animate={{
                    x: [0, -25, 15, 0],
                    y: [0, 30, -10, 0],
                    scale: [1, 1.4, 0.6, 1],
                    opacity: [0.8, 1, 0.4, 0.8],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                />
              </div>

              <motion.div
                className="inline-block mb-6 relative z-10 logo-3d"
                animate={{
                  y: [0, -12, 0],
                  rotateY: [0, 8, -8, 0],
                  rotateX: [0, 3, -3, 0],
                  filter: [
                    "drop-shadow(0 0 15px rgba(26, 188, 200, 0.4)) brightness(1)",
                    "drop-shadow(0 0 35px rgba(26, 188, 200, 0.7)) drop-shadow(0 0 15px rgba(139, 92, 246, 0.3)) brightness(1.1)",
                    "drop-shadow(0 0 15px rgba(26, 188, 200, 0.4)) brightness(1)",
                  ],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  scale: 1.08,
                  rotateZ: [0, -3, 3, -3, 0],
                  filter:
                    "drop-shadow(0 0 25px rgba(26, 188, 200, 0.9)) drop-shadow(0 0 15px rgba(139, 92, 246, 0.5)) brightness(1.2)",
                  transition: { duration: 1, ease: "easeInOut" },
                }}
              >
                <motion.img
                  src={constanticLogoPath}
                  alt="ConstanTIC 2025 Logo"
                  className="w-72 h-auto object-contain max-w-full select-none"
                  initial={{ filter: "blur(2px)" }}
                  animate={{ filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />

                {/* Subtle glow ring around logo */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-[#00ffce] via-transparent to-[#1c1335] opacity-30"
                  animate={{
                    rotate: 360,
                    scale: [1, 1.05, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            ></motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Salon du Digital & TIC – L'événement qui redéfinit l'avenir du
              numérique en Algérie
            </motion.p>

            {/* Event Date */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {/* <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-6 py-3">
                <CalendarDays className="text-constantic-teal" />
                <span className="text-lg font-semibold">
                  04-06 Novembre 2025
                </span>
              </div> */}
            </motion.div>

            {/* Countdown Timer */}
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <CountdownTimer targetDate="November 2, 2025 09:00:00" />
            </motion.div>

            {/* PDF Download Button */}
            <motion.div
              className="flex justify-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <a
                href="/attached_assets/Dossier-Presse-ConstanTIC-2025_1754913355416.pdf"
                download="Dossier-Presse-ConstanTIC-2025.pdf"
                className="inline-block"
              >
                <Button className="group bg-gradient-to-r from-[#00ffce] to-[#1c1335] hover:from-[#00ffce]/90 hover:to-[#1c1335]/90 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                  <motion.div
                    className="mr-3"
                    animate={{
                      y: [0, -2, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Download className="group-hover:rotate-12 transition-transform duration-300" />
                  </motion.div>
                  <span className="group-hover:tracking-wide transition-all duration-300">
                    Télécharger Dossier PDF
                  </span>
                </Button>
              </a>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <Link href="/register-exhibitor">
                <Button className="relative top-[-6px] group bg-gradient-to-r from-constantic-teal to-constantic-blue hover:from-constantic-blue hover:to-[#00cc99] px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover-glow">
                  <Building className="mr-2 group-hover:rotate-12 transition-transform" />
                  Exposant
                </Button>
              </Link>
              <Link href="/register-visitor">
                <Button
                  variant="outline"
                  className="relative top-[-6px] group border-2 border-constantic-teal hover:bg-constantic-teal px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover-glow"
                >
                  <Users className="mr-2 group-hover:rotate-12 transition-transform" />{" "}
                  Visiteur
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Banner Section */}
      <section className="py-16 bg-gradient-to-br from-[#1c1335] via-[#1c1335] to-[#00ffce]">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-6xl mx-auto">
              <motion.div
                className="relative overflow-hidden rounded-2xl shadow-2xl"
                initial={{ opacity: 0, y: 40, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                whileHover={{
                  scale: 1.02,
                  rotateY: [0, -1, 1, 0],
                  transition: { duration: 0.6 },
                }}
              >
                {/* Animated glow border */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-constantic-teal via-constantic-blue to-constantic-violet opacity-60 rounded-2xl blur-sm"
                  animate={{
                    opacity: [0.6, 0.9, 0.6],
                    scale: [1, 1.01, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Banner image */}
                {/*
                <motion.img
                  src={bannerImagePath}
                  alt="ConstanTIC 2025 - Digital and Information & Communication Technologies Exhibition"
                  className="w-full h-auto object-cover relative z-10 rounded-2xl"
                  initial={{ filter: "blur(3px) brightness(0.7)" }}
                  whileInView={{ filter: "blur(0px) brightness(1)" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
                */}
                {/* Overlay content for better text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 rounded-2xl z-20"></div>

                {/* Interactive hover overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-constantic-teal/10 via-transparent to-constantic-violet/10 opacity-0 rounded-2xl z-30"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>

              {/* Banner details below */}
              <motion.div
                className="mt-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="text-2xl font-bold text-constantic-teal mb-2">
                      3ᵉ EDITION
                    </div>
                    <div className="text-gray-300">
                      Troisième édition de l'événement tech majeur d'Algérie
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="text-2xl font-bold text-constantic-blue mb-2">
                      04-06 NOV 2025
                    </div>
                    <div className="text-gray-300">
                      Trois jours d'innovation et de découvertes technologiques
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="text-2xl font-bold text-[#00cc99] mb-2">
                      MARRIOTT HOTEL
                    </div>

                    <div className="text-gray-300">
                      Constantine - Lieu prestigieux au cœur de la ville
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </section>
      {/* About Section */}
      <section
        id="about"
        className="py-20 bg-gradient-to-br from-[#1c1335] via-[#2a1f47] to-[#00ffce]/20"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">À propos</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Bienvenue à ConstanTIC 2025 – L'événement technologique qui
                redéfinit l'avenir du numérique en Algérie.
              </p>
            </ScrollReveal>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 150}>
                <motion.div
                  className="text-center group"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 transition-all duration-300 relative overflow-hidden"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                  >
                    {/* Animated background glow */}
                    <motion.div
                      className={`absolute inset-0 opacity-0 bg-gradient-to-r ${stat.bgGradient} group-hover:opacity-100 rounded-2xl`}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Floating icon animation */}
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-r ${stat.gradient} rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg`}
                      animate={{
                        y: [0, -8, 0],
                        rotateY: [0, 180, 360],
                      }}
                      transition={{
                        duration: 4 + index,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5,
                      }}
                      whileHover={{
                        scale: 1.1,
                        rotate: [0, -10, 10, 0],
                        transition: { duration: 0.6 },
                      }}
                    >
                      <stat.icon className="text-2xl text-white" />

                      {/* Icon glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-white/20 rounded-full blur-sm"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.3,
                        }}
                      />
                    </motion.div>

                    {/* Animated counter */}
                    <div
                      className={`bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent relative z-10`}
                    >
                      <AnimatedCounter
                        value={stat.countNumber}
                        suffix={stat.count.includes("+") ? "+" : ""}
                        duration={2.5 + index * 0.5}
                      />
                    </div>

                    {/* Label with slide-in animation */}
                    <motion.div
                      className="text-gray-300 font-medium relative z-10"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                    >
                      {stat.label}
                    </motion.div>

                    {/* Enhanced particle effects with vibrant colors */}
                    <motion.div
                      className={`absolute top-4 right-4 w-2 h-2 rounded-full opacity-60 ${
                        index === 0
                          ? "bg-emerald-400"
                          : index === 1
                            ? "bg-purple-400"
                            : "bg-blue-400"
                      }`}
                      animate={{
                        x: [0, 10, -5, 0],
                        y: [0, -10, 5, 0],
                        scale: [1, 0.5, 1.2, 1],
                        opacity: [0.6, 1, 0.3, 0.6],
                      }}
                      transition={{
                        duration: 5 + index,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.7,
                      }}
                    />
                    <motion.div
                      className={`absolute bottom-6 left-6 w-1.5 h-1.5 rounded-full opacity-50 ${
                        index === 0
                          ? "bg-cyan-400"
                          : index === 1
                            ? "bg-pink-400"
                            : "bg-indigo-400"
                      }`}
                      animate={{
                        x: [0, -8, 12, 0],
                        y: [0, 8, -12, 0],
                        scale: [1, 1.3, 0.7, 1],
                        opacity: [0.5, 0.9, 0.2, 0.5],
                      }}
                      transition={{
                        duration: 6 + index,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5 + 1,
                      }}
                    />

                    {/* Additional floating elements */}
                    <motion.div
                      className={`absolute top-8 left-4 w-1 h-1 rounded-full opacity-40 ${
                        index === 0
                          ? "bg-emerald-300"
                          : index === 1
                            ? "bg-purple-300"
                            : "bg-blue-300"
                      }`}
                      animate={{
                        y: [0, -15, 0],
                        opacity: [0.4, 0.8, 0.4],
                      }}
                      transition={{
                        duration: 3 + index * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3,
                      }}
                    />
                  </motion.div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      {/* Gallery Section */}
      <section
        id="galerie"
        className="py-10 bg-gradient-to-br from-[#2a1f47] via-[#00ffce]/20 to-[#1c1335]"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Galerie</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Revivez les moments forts des éditions précédentes de
                ConstanTIC.
              </p>
            </ScrollReveal>
          </div>

          {/* Moving Gallery Bar */}
          <div className="relative overflow-hidden mb-20">
            <motion.div
              className="flex space-x-8 items-center"
              animate={{
                x: [0, -3000],
              }}
              transition={{
                duration: 60,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {/* First set of gallery items */}
              <div className="flex space-x-8 items-center min-w-max">
                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-conference-1.jpg"
                      alt="ConstanTIC Conference 2024"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Conférence Principale
                      </h3>
                      <p className="text-gray-200 text-sm">ConstanTIC 2024</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-1.jpg"
                      alt="ConstanTIC Exhibition"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Stands d'Exposition
                      </h3>
                      <p className="text-gray-200 text-sm">
                        Showcase Technologique
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <div className="relative">
                      <img
                        src="/gallery/video-thumbnail.png"
                        alt="ConstanTIC Video Highlights"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-black/30 rounded-xl flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <div className="w-0 h-0 border-l-[12px] border-l-[#1c1335] border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Highlights Vidéo
                      </h3>
                      <p className="text-gray-200 text-sm">Moments Marquants</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-interview-1.jpg"
                      alt="ConstanTIC Interview"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Interviews
                      </h3>
                      <p className="text-gray-200 text-sm">Leaders Tech</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-2.jpg"
                      alt="ConstanTIC Exhibition Floor"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Floor Exhibition
                      </h3>
                      <p className="text-gray-200 text-sm">Espace Expo</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-3.jpg"
                      alt="ConstanTIC Networking"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Networking
                      </h3>
                      <p className="text-gray-200 text-sm">
                        Échanges Professionnels
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-awards-1.jpg"
                      alt="ConstanTIC Awards Ceremony"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Cérémonie de Remise
                      </h3>
                      <p className="text-gray-200 text-sm">Prix d'Excellence</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-4.jpg"
                      alt="ConstanTIC Exhibition Hall"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Hall d'Exposition
                      </h3>
                      <p className="text-gray-200 text-sm">Vue d'Ensemble</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-conference-2.jpg"
                      alt="ConstanTIC Conference Hall"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Salle de Conférence
                      </h3>
                      <p className="text-gray-200 text-sm">
                        Sessions Plénières
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-networking-1.jpg"
                      alt="ConstanTIC Tech Showcase"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Showcase Tech
                      </h3>
                      <p className="text-gray-200 text-sm">
                        Innovations Algériennes
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-conference-3.jpg"
                      alt="ConstanTIC Conference Attendees"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        visiteurs
                      </h3>
                      <p className="text-gray-200 text-sm">Communauté Tech</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-5.jpg"
                      alt="ConstanTIC Innovation Hub"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Hub Innovation
                      </h3>
                      <p className="text-gray-200 text-sm">Startups & Tech</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Duplicate set for seamless loop */}
              <div className="flex space-x-8 items-center min-w-max">
                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-conference-1.jpg"
                      alt="ConstanTIC Conference 2024"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Conférence Principale
                      </h3>
                      <p className="text-gray-200 text-sm">ConstanTIC 2024</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-1.jpg"
                      alt="ConstanTIC Exhibition"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Stands d'Exposition
                      </h3>
                      <p className="text-gray-200 text-sm">
                        Showcase Technologique
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <div className="relative">
                      <img
                        src="/gallery/video-thumbnail.png"
                        alt="ConstanTIC Video Highlights"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-black/30 rounded-xl flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <div className="w-0 h-0 border-l-[12px] border-l-[#1c1335] border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Highlights Vidéo
                      </h3>
                      <p className="text-gray-200 text-sm">Moments Marquants</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-interview-1.jpg"
                      alt="ConstanTIC Interview"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Interviews
                      </h3>
                      <p className="text-gray-200 text-sm">Leaders Tech</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-2.jpg"
                      alt="ConstanTIC Exhibition Floor"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Floor Exhibition
                      </h3>
                      <p className="text-gray-200 text-sm">Espace Expo</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-3.jpg"
                      alt="ConstanTIC Networking"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Networking
                      </h3>
                      <p className="text-gray-200 text-sm">
                        Échanges Professionnels
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-awards-1.jpg"
                      alt="ConstanTIC Awards Ceremony"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Cérémonie de Remise
                      </h3>
                      <p className="text-gray-200 text-sm">Prix d'Excellence</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-4.jpg"
                      alt="ConstanTIC Exhibition Hall"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Hall d'Exposition
                      </h3>
                      <p className="text-gray-200 text-sm">Vue d'Ensemble</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-conference-2.jpg"
                      alt="ConstanTIC Conference Hall"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Salle de Conférence
                      </h3>
                      <p className="text-gray-200 text-sm">
                        Sessions Plénières
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-networking-1.jpg"
                      alt="ConstanTIC Tech Showcase"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Showcase Tech
                      </h3>
                      <p className="text-gray-200 text-sm">
                        Innovations Algériennes
                      </p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-conference-3.jpg"
                      alt="ConstanTIC Conference Attendees"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Participants
                      </h3>
                      <p className="text-gray-200 text-sm">Communauté Tech</p>
                    </div>
                  </div>
                </div>

                <div className="group cursor-pointer min-w-[300px]">
                  <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg overflow-hidden">
                    <img
                      src="/gallery/constantic-exhibition-5.jpg"
                      alt="ConstanTIC Innovation Hub"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg">
                        Hub Innovation
                      </h3>
                      <p className="text-gray-200 text-sm">Startups & Tech</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Exposants Section */}
      <section
        id="exposants"
        className="py-20 bg-gradient-to-br from-[#2a1f47] via-[#1c1335] to-[#00ffce]/30"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Exposants</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Découvrez les entreprises innovantes qui façonnent l'avenir
                numérique de l'Algérie.
              </p>
            </ScrollReveal>
          </div>

          {/* Moving Logo Bar */}
          <div className="relative overflow-hidden mb-20">
            <motion.div
              className="flex space-x-12 items-center"
              animate={{
                x: [0, -2000],
              }}
              transition={{
                duration: 50,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {/* First set of logos */}
              <div className="flex space-x-12 items-center min-w-max">
                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/ayrade-updated.png"
                      alt="Ayrade"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    AYRADE
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/gaan-updated.png"
                      alt="GAAN"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">GAAN</span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/cbs-updated.png"
                      alt="CBS"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">CBS</span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/algiers-stock-exchange-updated.png"
                      alt="Algiers Stock Exchange"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Bourse d'Alger
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/it-expert-computer-updated.png"
                      alt="IT Expert Computer"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    IT Expert Computer
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/ubic-algerie-updated.png"
                      alt="UBIC Algérie"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    UBIC Algérie
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/insag-business-school-updated.png"
                      alt="INSAG Business School"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    INSAG Business School
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/dinamic-updated.png"
                      alt="Dinamic"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Dinamic
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/dzhoster-updated.png"
                      alt="DZHoster"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    DZHoster
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/hsr-it-services-updated.png"
                      alt="HSR IT Services"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    HSR IT Services
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/bna-updated.png"
                      alt="BNA"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Banque Nationale d'Algérie
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/snl-updated.png"
                      alt="SNL"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Société Nationale de Leasing
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/a3-architecture.png"
                      alt="A3 Architecture"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    A3 Architecture
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/heetch.png"
                      alt="Heetch"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Heetch
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/das-automotive.png"
                      alt="DAS Automotive"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    DAS Automotive
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/pointili.png"
                      alt="Pointili"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Pointili
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/sios-et.png"
                      alt="SIOS.et"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    SIOS.et
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/cis.png"
                      alt="CIS"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Constructor Integrator Systems
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/b2b-lab.png"
                      alt="B2B Lab"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    B2B Lab
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/anpt.png"
                      alt="ANPT"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">ANPT</span>
                </div>
              </div>

              {/* Duplicate set for seamless loop */}
              <div className="flex space-x-12 items-center min-w-max">
                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/ayrade-updated.png"
                      alt="Ayrade"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    AYRADE
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/gaan-updated.png"
                      alt="GAAN"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">GAAN</span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/cbs-updated.png"
                      alt="CBS"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">CBS</span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/algiers-stock-exchange-updated.png"
                      alt="Algiers Stock Exchange"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Bourse d'Alger
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/it-expert-computer-updated.png"
                      alt="IT Expert Computer"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    IT Expert Computer
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/ubic-algerie-updated.png"
                      alt="UBIC Algérie"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    UBIC Algérie
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/insag-business-school-updated.png"
                      alt="INSAG Business School"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    INSAG Business School
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/dinamic-updated.png"
                      alt="Dinamic"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Dinamic
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/dzhoster-updated.png"
                      alt="DZHoster"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    DZHoster
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/hsr-it-services-updated.png"
                      alt="HSR IT Services"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    HSR IT Services
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/bna-updated.png"
                      alt="BNA"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Banque Nationale d'Algérie
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/snl-updated.png"
                      alt="SNL"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Société Nationale de Leasing
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/a3-architecture.png"
                      alt="A3 Architecture"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    A3 Architecture
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/heetch.png"
                      alt="Heetch"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Heetch
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/das-automotive.png"
                      alt="DAS Automotive"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    DAS Automotive
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/pointili.png"
                      alt="Pointili"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Pointili
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/sios-et.png"
                      alt="SIOS.et"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    SIOS.et
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/cis.png"
                      alt="CIS"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    Constructor Integrator Systems
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/b2b-lab.png"
                      alt="B2B Lab"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">
                    B2B Lab
                  </span>
                </div>

                <div className="flex flex-col items-center space-y-4 min-w-[200px]">
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg">
                    <img
                      src="/logo/anpt.png"
                      alt="ANPT"
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <span className="text-white font-semibold text-lg">ANPT</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Why Exhibit Section */}
          <ScrollReveal>
            <div className="bg-gradient-to-r from-[#1c1335]/80 to-[#00ffce]/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12">
              <h3 className="text-3xl font-bold text-center mb-12">
                Pourquoi exposer ?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="text-center">
                    <div
                      className={`w-16 h-16 bg-${benefit.gradient} rounded-full flex items-center justify-center mx-auto mb-4`}
                    >
                      <benefit.icon className="text-2xl text-white" />
                    </div>
                    <h4 className="font-semibold mb-2">{benefit.title}</h4>
                    <p className="text-gray-300 text-sm">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
      {/* Conferences Section */}
 
      <section
        id="conferences"
        className="py-20 bg-gradient-to-br from-[#00ffce]/10 via-[#1c1335] to-[#2a1f47]"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Conférences</h2>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                Découvrez le succès des éditions précédentes et préparez-vous pour ConstanTIC 2025.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <Tabs defaultValue="2024" className="w-full">
              {/* شريط التنقّل العلوي داخل نفس القسم */}
              <div className="mx-auto w-full max-w-lg bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-1 mb-12">
                <TabsList className="grid w-full grid-cols-2 bg-transparent p-0">
                  <TabsTrigger
                    value="2024"
                    className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-constantic-teal data-[state=active]:to-constantic-blue text-sm"
                  >
                    2024
                  </TabsTrigger>
                  <TabsTrigger
                    value="2021"
                    className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-constantic-teal data-[state=active]:to-constantic-blue text-sm"
                  >
                    2021
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* 2024 */}
              <TabsContent value="2024">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <img
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                      alt="ConstanTIC 2024 Conference"
                      className="rounded-2xl shadow-2xl w-full h-auto"
                    />
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold mb-6">ConstanTIC 2024</h3>

                    {/* الإحصائيات */}
                    <div className="space-y-6 mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#00ffce] to-[#1c1335] rounded-full flex items-center justify-center">
                          <Users className="text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold">4000+</div>
                          <div className="text-gray-300">visiteurs</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#00ffce] to-[#1c1335] rounded-full flex items-center justify-center">
                          <Microchip className="text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold">14</div>
                          <div className="text-gray-300">Conférences</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#00ffce] to-[#1c1335] rounded-full flex items-center justify-center">
                          <Building className="text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold">27</div>
                          <div className="text-gray-300">Exposants</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#00ffce] to-[#1c1335] rounded-full flex items-center justify-center">
                          <MapPin className="text-white" />
                        </div>
                        <div>
                          <div className="text-lg font-bold">Constantine Marriott Hotel</div>
                          <div className="text-gray-300 text-sm">4-6 Juin 2024</div>
                        </div>
                      </div>
                    </div>                    
                  </div>
                </div>
                {/* شريط برنامج المؤتمرات 2024 (Marquee) */}
                <h2 className="text-xl font-semibold mb-4 mt-8 text-center">
                  Programme des conférences 2024
                </h2>

                <div className="relative overflow-hidden mt-10">
                  <motion.div
                    className="flex space-x-6"
                    animate={{ x: [0, -2000] }}
                    transition={{
                      duration: 50,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    {/* نكرر العناصر مرتين لعمل حركة سلسة */}
                    {[...conferences2024, ...conferences2024].map((item, i) => (
                      <div
                        key={`marquee-2024-${i}`}
                        className="min-w-[300px] p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
                      >
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm text-white/70 mt-1">{item.speaker}</div>
                      </div>
                    ))}
                  </motion.div>
                </div>

              </TabsContent>

              {/* 2021 */}
              <TabsContent value="2021">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <img
                      src="/attached_assets/ConstanTic2021_1755092157623.png"
                      alt="ConstanTIC 2021 - Salon national du digital et des technologies"
                      className="rounded-2xl shadow-2xl w-full h-auto"
                    />
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold mb-6">ConstanTIC 2021</h3>

                    {/* الإحصائيات */}
                    <div className="space-y-6 mb-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-[#00ffce] to-[#1c1335] rounded-full flex items-center justify-center">
                              <Users className="text-white" />
                            </div>
                            <div>
                              <div className="text-2xl font-bold">4000+</div>
                              <div className="text-gray-300">visiteurs</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-[#00ffce] to-[#1c1335] rounded-full flex items-center justify-center">
                              <Microchip className="text-white" />
                            </div>
                            <div>
                              <div className="text-2xl font-bold">17</div>
                              <div className="text-gray-300">Conférences</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-[#00ffce] to-[#1c1335] rounded-full flex items-center justify-center">
                              <Building className="text-white" />
                            </div>
                            <div>
                              <div className="text-2xl font-bold">26</div>
                              <div className="text-gray-300">Exposants</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-[#00ffce] to-[#1c1335] rounded-full flex items-center justify-center">
                              <MapPin className="text-white" />
                            </div>
                            <div>
                              <div className="text-lg font-bold">Constantine Marriott Hotel</div>
                              <div className="text-gray-300 text-sm">20-22 DÉCEMBRE 2021</div>
                            </div>
                          </div>
                        </div>                    
                      </div>
                    </div>
                <h2 className="text-xl font-semibold mb-4 mt-8 text-center">
                  Programme des conférences 2021
                </h2>
                {/* شريط برنامج المؤتمرات 2021 (Marquee) */}
                <div className="relative overflow-hidden mt-10">
                  <motion.div
                    className="flex space-x-6"
                    animate={{ x: [0, -2000] }}
                    transition={{
                      duration: 50,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    {/* نكرر العناصر مرتين لعمل حركة سلسة */}
                    {[...conferences2021, ...conferences2021].map((item, i) => (
                      <div
                        key={`marquee-2024-${i}`}
                        className="min-w-[300px] p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
                      >
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm text-white/70 mt-1">{item.speaker}</div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </TabsContent>
            </Tabs>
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
                Téléchargez nos documents officiels pour plus d'informations sur
                ConstanTIC 2025.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {documents.map((doc, index) => (
              <ScrollReveal key={index} delay={index * 200}>
                <motion.div
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 50, rotateX: 20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                  }}
                  whileHover={{
                    scale: 1.05,
                    rotateY: [0, -5, 5, 0],
                    transition: { duration: 0.8, ease: "easeInOut" },
                  }}
                >
                  <motion.div
                    className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 transition-all duration-500 hover-glow relative overflow-hidden"
                    initial={{ borderColor: "rgba(255,255,255,0.1)" }}
                    whileHover={{
                      borderColor: "#00ffce",
                      boxShadow: "0 20px 40px rgba(0, 255, 206, 0.3)",
                    }}
                  >
                    <div className="text-center relative z-10">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-r from-[#00ffce] to-[#1c1335] rounded-full flex items-center justify-center mx-auto mb-6 relative shadow-lg"
                        initial={{ rotateY: 0, rotateX: 0 }}
                        whileHover={{
                          rotateY: [0, 180, 360],
                          rotateX: [0, 10, 0],
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 1.2,
                          ease: "easeInOut",
                        }}
                      >
                        <doc.icon className="text-2xl text-white drop-shadow-lg" />
                      </motion.div>

                      <motion.h3
                        className="text-xl font-semibold mb-4"
                        initial={{ opacity: 0.8 }}
                        whileHover={{
                          opacity: 1,
                          y: [-2, 0, -2, 0],
                          color: "#00ffce",
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        {doc.title}
                      </motion.h3>

                      <motion.p
                        className="text-gray-300 text-sm mb-6"
                        initial={{ opacity: 0.7 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {doc.description}
                      </motion.p>

                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 20,
                        }}
                      >
                        {index === 0 ? (
                          <div className="flex flex-col gap-4 items-center">
                            <a
                              href="/api/download/dossier-synthese2021"
                              download="Dossier-Synthèse-ConstanTIC-2021.pdf"
                            >
                              <Button className="bg-gradient-to-r from-[#00ffce] to-[#1c1335] hover:from-[#00e6b9] hover:to-[#2a1f47] px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 mx-auto shadow-lg hover:shadow-xl group/btn">
                                <motion.div
                                  className="mr-2"
                                  animate={{ y: [0, -2, 0] }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  }}
                                >
                                  <Download className="group-hover/btn:rotate-12 transition-transform duration-300" />
                                </motion.div>
                                <span>Télécharger 2021</span>
                              </Button>
                            </a>

                            <a
                              href="/api/download/dossier-synthese2024"
                              download="Dossier-Synthèse-ConstanTIC-2024.pdf"
                            >
                              <Button className="bg-gradient-to-r from-[#00ffce] to-[#1c1335] hover:from-[#00e6b9] hover:to-[#2a1f47] px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 mx-auto shadow-lg hover:shadow-xl group/btn">
                                <motion.div
                                  className="mr-2"
                                  animate={{ y: [0, -2, 0] }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  }}
                                >
                                  <Download className="group-hover/btn:rotate-12 transition-transform duration-300" />
                                </motion.div>
                                <span>Télécharger 2024</span>
                              </Button>
                            </a>
                          </div>
                        ) : index === 1 ? (
                          <div className="flex flex-col gap-4 items-center">
                            <a
                              href="/api/download/dossier-presse2021"
                              download="Dossier-Presse-ConstanTIC-2021.pdf"
                            >
                              <Button className="bg-gradient-to-r from-[#00ffce] to-[#1c1335] hover:from-[#00e6b9] hover:to-[#2a1f47] px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 mx-auto shadow-lg hover:shadow-xl group/btn" disabled>
                                <motion.div
                                  className="mr-2"
                                  animate={{ y: [0, -2, 0] }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  }}
                                >
                                  <Download className="group-hover/btn:rotate-12 transition-transform duration-300" />
                                </motion.div>
                                <span>Télécharger 2021</span>
                              </Button>
                            </a>

                            <a
                              href="/api/download/dossier-presse2024"
                              download="Dossier-Presse-ConstanTIC-2024.pdf"
                            >
                              <Button className="bg-gradient-to-r from-[#00ffce] to-[#1c1335] hover:from-[#00e6b9] hover:to-[#2a1f47] px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 mx-auto shadow-lg hover:shadow-xl group/btn">
                                <motion.div
                                  className="mr-2"
                                  animate={{ y: [0, -2, 0] }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                  }}
                                >
                                  <Download className="group-hover/btn:rotate-12 transition-transform duration-300" />
                                </motion.div>
                                <span>Télécharger 2024</span>
                              </Button>
                            </a>
                          </div>
                        ) : (
                          <Button
                            className="bg-gradient-to-r from-[#00ffce] to-[#1c1335] hover:from-[#00e6b9] hover:to-[#2a1f47] px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 mx-auto shadow-lg hover:shadow-xl group/btn opacity-50 cursor-not-allowed"
                            disabled
                          >
                            <motion.div
                              className="mr-2"
                              animate={{
                                y: [0, -2, 0],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            >
                              <Download className="group-hover/btn:rotate-12 transition-transform duration-300" />
                            </motion.div>
                            <span>Bientôt disponible</span>
                          </Button>
                        )}
                      </motion.div>
                    </div>
                  </motion.div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="py-20 bg-gradient-to-br from-[#1c1335] via-[#2a1f47] to-[#00ffce]/25"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {/* Brand Section - Enhanced */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                className="flex items-center space-x-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <img
                  src={constanticLogoPath}
                  alt="ConstanTIC Logo"
                  className="w-28 h-20 object-contain"
                />
                <div className="h-16 w-px bg-gradient-to-b from-[#00ffce] to-transparent"></div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    ConstanTIC
                  </h3>
                  <p className="text-[#00ffce] text-sm font-medium">2025</p>
                </div>
              </motion.div>

              <motion.p
                className="text-gray-300 leading-relaxed max-w-lg text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                L'événement technologique qui redéfinit l'avenir du numérique en
                Algérie. Rejoignez-nous pour ConstanTIC 2025.
              </motion.p>

              <motion.div
                className="flex space-x-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <a
                  href="https://www.facebook.com/profile.php?id=100079950763104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-12 h-12 bg-white/5 border border-white/10 rounded-full hover:bg-[#1877f2] hover:border-[#1877f2] transition-all duration-300 group-hover:scale-110"
                  >
                    <span className="sr-only">Facebook</span>
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </Button>
                </a>
                <a
                  href="https://www.linkedin.com/company/76506764/admin/dashboard/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-12 h-12 bg-white/5 border border-white/10 rounded-full hover:bg-[#0077b5] hover:border-[#0077b5] transition-all duration-300 group-hover:scale-110"
                  >
                    <span className="sr-only">LinkedIn</span>
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </Button>
                </a>
                <a
                  href="https://www.instagram.com/constan.tic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-12 h-12 bg-white/5 border border-white/10 rounded-full hover:bg-gradient-to-r hover:from-[#833ab4] hover:via-[#fd1d1d] hover:to-[#fcb045] hover:border-transparent transition-all duration-300 group-hover:scale-110"
                  >
                    <span className="sr-only">Instagram</span>
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </Button>
                </a>
              </motion.div>
            </div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-white mb-8 pb-2 border-b border-[#00ffce]/30">
                Contact
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="w-10 h-10 rounded-lg bg-[#00ffce]/10 flex items-center justify-center group-hover:bg-[#00ffce]/20 transition-colors duration-300">
                    <MapPin className="text-[#00ffce] w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Adresse</div>
                    <div className="text-gray-300 text-sm leading-relaxed">
                      Uv 20 résidence Arc en ciel
                      <br />
                      bt 05 N° 07 Ali mendjli
                      <br />
                      Constantine, Algérie
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-300">
                    <Mail className="text-blue-400 w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Email</div>
                    <a
                      href="mailto:contact@constantic.dz"
                      className="text-gray-300 text-sm hover:text-blue-400 transition-colors duration-300"
                    >
                      contact@constantic.dz
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-300">
                    <Phone className="text-green-400 w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">
                      Téléphone
                    </div>
                    <a
                      href="tel:+213560250612"
                      className="text-gray-300 text-sm hover:text-green-400 transition-colors duration-300"
                    >
                      +213 560 25 06 12
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-white mb-8 pb-2 border-b border-[#00ffce]/30">
                Liens rapides
              </h3>
              <div className="space-y-4">
                <button
                  onClick={() => scrollToSection("about")}
                  className="block text-gray-300 hover:text-[#00ffce] transition-colors duration-300 text-left py-2 hover:pl-2 transform transition-all"
                >
                  À propos
                </button>
                <button
                  onClick={() => scrollToSection("exposants")}
                  className="block text-gray-300 hover:text-[#00ffce] transition-colors duration-300 text-left py-2 hover:pl-2 transform transition-all"
                >
                  Exposants
                </button>
                <button
                  onClick={() => scrollToSection("conferences")}
                  className="block text-gray-300 hover:text-[#00ffce] transition-colors duration-300 text-left py-2 hover:pl-2 transform transition-all"
                >
                  Conférences
                </button>
                <button
                  onClick={() => scrollToSection("galerie")}
                  className="block text-gray-300 hover:text-[#00ffce] transition-colors duration-300 text-left py-2 hover:pl-2 transform transition-all"
                >
                  Galerie
                </button>
              </div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            className="border-t border-white/10 mt-16 pt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <p className="text-gray-400 text-xs">
                  © 2025 ConstanTIC. Tous droits réservés.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
