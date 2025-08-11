import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, Mail, Phone, User, Briefcase, MapPin, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ScrollReveal } from '@/components/scroll-reveal';

const SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbxtgessKOjvW4-_JN8K5EvRzzJk93YLwLaeqqXxmF9-v0aJj5OcrqK59fG7KyHP_wXR/exec";

export default function RegisterVisitor() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const fd = new FormData(form);
    const payload = {
      formType: "visiteur",
      nom: fd.get("nom"),
      prenom: fd.get("prenom"),
      email: fd.get("email"),
      telephone: fd.get("telephone"),
      societe: fd.get("societe") || "",
      poste: fd.get("poste") || "",
      secteur: fd.get("secteur"),
      ville: fd.get("ville"),
      experience: fd.get("experience"),
      interets: Array.from(fd.getAll("interets")).join(", "),
      comment: fd.get("comment") || "",
    };

    try {
      setSending(true);
      const res = await fetch(SHEETS_WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "Erreur inconnue");
      setSubmitted(true);
      setTimeout(() => {
        window.location.href = '/';
      }, 3000);
    } catch (err) {
      alert("Erreur lors de l'envoi: " + (err as Error).message);
    } finally {
      setSending(false);
    }
  }

  const interestAreas = [
    "Intelligence Artificielle",
    "Cybersécurité",
    "Cloud Computing",
    "IoT / Objets connectés",
    "Blockchain",
    "E-commerce",
    "Fintech",
    "EdTech",
    "HealthTech",
    "AgriTech",
    "Smart Cities",
    "Réalité Virtuelle/Augmentée"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1c1335] via-[#1c1335] to-[#00ffce] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link href="/">
            <Button variant="ghost" className="mb-6 text-white hover:text-[#00ffce] hover:bg-white/10">
              <ArrowLeft className="mr-2" />
              Retour à l'accueil
            </Button>
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-[#00ffce] to-white bg-clip-text text-transparent">
              Inscription Visiteur
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Rejoignez plus de 4000 professionnels et découvrez les dernières innovations technologiques à ConstanTIC 2025.
          </p>
        </motion.div>

        {submitted ? (
          <ScrollReveal>
            <motion.div 
              className="bg-gradient-to-r from-green-500/20 to-[#00ffce]/20 backdrop-blur-md rounded-2xl p-8 border border-green-400/30 text-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="w-20 h-20 bg-gradient-to-r from-green-400 to-[#00ffce] rounded-full flex items-center justify-center mx-auto mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Users className="text-3xl text-white" />
              </motion.div>
              <h2 className="text-3xl font-bold text-white mb-4">Inscription confirmée !</h2>
              <p className="text-white/80 text-lg mb-6">
                Merci pour votre inscription à ConstanTIC 2025. Vous recevrez votre badge d'accès par email dans les prochains jours.
              </p>
              <p className="text-[#00ffce] text-sm">
                Redirection vers l'accueil dans quelques secondes...
              </p>
            </motion.div>
          </ScrollReveal>
        ) : (
          <ScrollReveal>
            <form 
              onSubmit={handleSubmit} 
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 space-y-6" 
              noValidate
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nom */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <User className="mr-2 text-[#00ffce]" size={20} />
                    Nom de famille *
                  </label>
                  <input 
                    name="nom" 
                    type="text" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Ben Ali" 
                  />
                </div>

                {/* Prénom */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <User className="mr-2 text-[#00ffce]" size={20} />
                    Prénom *
                  </label>
                  <input 
                    name="prenom" 
                    type="text" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Ahmed" 
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Mail className="mr-2 text-[#00ffce]" size={20} />
                    Adresse email *
                  </label>
                  <input 
                    name="email" 
                    type="email" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="ahmed.benali@email.dz" 
                  />
                </div>

                {/* Téléphone */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Phone className="mr-2 text-[#00ffce]" size={20} />
                    Numéro de téléphone *
                  </label>
                  <input 
                    name="telephone" 
                    type="tel" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="+213 560 00 00 00" 
                  />
                </div>

                {/* Société */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Briefcase className="mr-2 text-[#00ffce]" size={20} />
                    Société / Organisation (optionnel)
                  </label>
                  <input 
                    name="societe" 
                    type="text" 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Nom de votre société" 
                  />
                </div>

                {/* Poste */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Briefcase className="mr-2 text-[#00ffce]" size={20} />
                    Poste / Fonction (optionnel)
                  </label>
                  <input 
                    name="poste" 
                    type="text" 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Développeur, Manager, Étudiant..." 
                  />
                </div>

                {/* Secteur */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Briefcase className="mr-2 text-[#00ffce]" size={20} />
                    Secteur d'activité *
                  </label>
                  <select 
                    name="secteur" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300"
                  >
                    <option value="">Sélectionnez votre secteur</option>
                    <option value="IT/Tech">IT/Tech</option>
                    <option value="Télécommunications">Télécommunications</option>
                    <option value="Banque/Finance">Banque/Finance</option>
                    <option value="Education">Éducation</option>
                    <option value="Santé">Santé</option>
                    <option value="Industrie">Industrie</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Startup">Startup</option>
                    <option value="Étudiant">Étudiant</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                {/* Ville */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <MapPin className="mr-2 text-[#00ffce]" size={20} />
                    Ville de résidence *
                  </label>
                  <input 
                    name="ville" 
                    type="text" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Constantine, Alger, Oran..." 
                  />
                </div>
              </div>

              {/* Expérience */}
              <div>
                <label className="flex items-center text-white mb-4 font-semibold">
                  <GraduationCap className="mr-2 text-[#00ffce]" size={20} />
                  Niveau d'expérience dans le digital *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <label className="flex items-center gap-3 text-white bg-white/5 rounded-lg p-4 border border-white/20 hover:bg-white/10 transition-all cursor-pointer">
                    <input type="radio" name="experience" value="debutant" required className="accent-[#00ffce]" />
                    <div className="text-center">
                      <div className="font-semibold">Débutant</div>
                      <div className="text-sm text-white/70">0-2 ans</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 text-white bg-white/5 rounded-lg p-4 border border-white/20 hover:bg-white/10 transition-all cursor-pointer">
                    <input type="radio" name="experience" value="intermediaire" required className="accent-[#00ffce]" />
                    <div className="text-center">
                      <div className="font-semibold">Intermédiaire</div>
                      <div className="text-sm text-white/70">2-5 ans</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 text-white bg-white/5 rounded-lg p-4 border border-white/20 hover:bg-white/10 transition-all cursor-pointer">
                    <input type="radio" name="experience" value="avance" required className="accent-[#00ffce]" />
                    <div className="text-center">
                      <div className="font-semibold">Avancé</div>
                      <div className="text-sm text-white/70">5-10 ans</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 text-white bg-white/5 rounded-lg p-4 border border-white/20 hover:bg-white/10 transition-all cursor-pointer">
                    <input type="radio" name="experience" value="expert" required className="accent-[#00ffce]" />
                    <div className="text-center">
                      <div className="font-semibold">Expert</div>
                      <div className="text-sm text-white/70">+10 ans</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Centres d'intérêt */}
              <div>
                <label className="flex items-center text-white mb-4 font-semibold">
                  <Briefcase className="mr-2 text-[#00ffce]" size={20} />
                  Domaines d'intérêt (sélectionnez plusieurs options)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {interestAreas.map((area, index) => (
                    <label key={index} className="flex items-center gap-2 text-white text-sm">
                      <input 
                        type="checkbox" 
                        name="interets" 
                        value={area} 
                        className="accent-[#00ffce] rounded"
                      />
                      <span>{area}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Commentaire */}
              <div>
                <label className="flex items-center text-white mb-3 font-semibold">
                  <Mail className="mr-2 text-[#00ffce]" size={20} />
                  Commentaires ou attentes (optionnel)
                </label>
                <textarea 
                  name="comment" 
                  rows={4}
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300 resize-none" 
                  placeholder="Qu'attendez-vous de cet événement ? Y a-t-il des sujets particuliers qui vous intéressent ?"
                />
              </div>

              {/* Submit Button */}
              <div className="text-center pt-6">
                <Button
                  type="submit"
                  disabled={sending}
                  className="bg-gradient-to-r from-[#00ffce] to-blue-500 hover:from-blue-500 hover:to-[#00ffce] px-12 py-4 rounded-full font-bold text-lg text-white shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                >
                  {sending ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-6 h-6 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                  ) : (
                    <Users className="mr-2" />
                  )}
                  {sending ? "Envoi en cours..." : "Confirmer mon inscription"}
                </Button>
              </div>

              <p className="text-center text-white/60 text-sm">
                * Champs obligatoires. Votre inscription est gratuite et vos données sont protégées.
              </p>
            </form>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}