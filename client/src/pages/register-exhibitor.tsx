import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Building, Mail, Phone, Globe, User, Briefcase, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ScrollReveal } from '@/components/scroll-reveal';

const SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbxtgessKOjvW4-_JN8K5EvRzzJk93YLwLaeqqXxmF9-v0aJj5OcrqK59fG7KyHP_wXR/exec";

export default function RegisterExhibitor() {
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
      formType: "exposant",
      responsable: fd.get("responsable"),
      societe: fd.get("societe"),
      secteur: fd.get("secteur"),
      email: fd.get("email"),
      telephone: fd.get("telephone"),
      site: fd.get("site"),
      standType: fd.get("standType"),
      description: fd.get("description") || "",
    };

    try {
      setSending(true);
      
      // Configuration pour Google Apps Script avec gestion des redirections
      const res = await fetch(SHEETS_WEBAPP_URL, {
        method: "POST",
        mode: "cors",
        redirect: "follow",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      // Vérifier si la réponse est ok
      if (!res.ok) {
        throw new Error(`Erreur HTTP: ${res.status} - ${res.statusText}`);
      }

      // Essayer de parser la réponse JSON
      let json;
      try {
        json = await res.json();
      } catch (parseError) {
        // Si le parsing JSON échoue, considérer comme succès si status 200
        if (res.status === 200) {
          setSubmitted(true);
          setTimeout(() => {
            window.location.href = '/';
          }, 3000);
          return;
        } else {
          throw new Error("Erreur de format de réponse du serveur");
        }
      }

      // Vérifier la réponse JSON
      if (json && json.ok === false) {
        throw new Error(json.error || "Erreur inconnue du serveur");
      }

      // Succès
      setSubmitted(true);
      setTimeout(() => {
        window.location.href = '/';
      }, 3000);
      
    } catch (err) {
      console.error('Erreur réseau ou serveur:', err);
      
      // Messages d'erreur plus spécifiques
      let errorMessage = "Erreur lors de l'envoi: ";
      if (err instanceof TypeError && err.message.includes("Failed to fetch")) {
        errorMessage += "Impossible de contacter le serveur. Vérifiez votre connexion internet ou réessayez plus tard.";
      } else if (err instanceof Error) {
        errorMessage += err.message;
      } else {
        errorMessage += "Erreur inconnue";
      }
      
      alert(errorMessage);
    } finally {
      setSending(false);
    }
  }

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
              Inscription Exposant
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Rejoignez ConstanTIC 2025 et présentez vos innovations à plus de 4000 professionnels du secteur technologique algérien.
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
                <Building className="text-3xl text-white" />
              </motion.div>
              <h2 className="text-3xl font-bold text-white mb-4">Demande envoyée avec succès !</h2>
              <p className="text-white/80 text-lg mb-6">
                Merci pour votre inscription. Notre équipe vous contactera sous 48h pour finaliser votre participation à ConstanTIC 2025.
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
                {/* Responsable */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <User className="mr-2 text-[#00ffce]" size={20} />
                    Nom & prénom du responsable *
                  </label>
                  <input 
                    name="responsable" 
                    type="text" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Ex: Ahmed Ben Ali" 
                  />
                </div>

                {/* Société */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Building className="mr-2 text-[#00ffce]" size={20} />
                    Nom de la société / marque *
                  </label>
                  <input 
                    name="societe" 
                    type="text" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Ex: TechPlus Algeria" 
                  />
                </div>

                {/* Secteur */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Briefcase className="mr-2 text-[#00ffce]" size={20} />
                    Secteur d'activité *
                  </label>
                  <input 
                    name="secteur" 
                    type="text" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Ex: Cybersécurité, Cloud, IA, IoT..." 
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
                    placeholder="contact@votresociete.dz" 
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

                {/* Site web */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Globe className="mr-2 text-[#00ffce]" size={20} />
                    Site web ou page réseau social *
                  </label>
                  <input 
                    name="site" 
                    type="url" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="https://votresite.dz" 
                  />
                </div>
              </div>

              {/* Type de stand */}
              <div>
                <label className="flex items-center text-white mb-4 font-semibold">
                  <FileText className="mr-2 text-[#00ffce]" size={20} />
                  Type de stand souhaité *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="flex items-center gap-3 text-white bg-white/5 rounded-lg p-4 border border-white/20 hover:bg-white/10 transition-all cursor-pointer">
                    <input type="radio" name="standType" value="amenage" required className="accent-[#00ffce]" />
                    <div>
                      <div className="font-semibold">Stand Aménagé</div>
                      <div className="text-sm text-white/70">Clé en main</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 text-white bg-white/5 rounded-lg p-4 border border-white/20 hover:bg-white/10 transition-all cursor-pointer">
                    <input type="radio" name="standType" value="nu" required className="accent-[#00ffce]" />
                    <div>
                      <div className="font-semibold">Stand Nu</div>
                      <div className="text-sm text-white/70">À aménager</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 text-white bg-white/5 rounded-lg p-4 border border-white/20 hover:bg-white/10 transition-all cursor-pointer">
                    <input type="radio" name="standType" value="premium" required className="accent-[#00ffce]" />
                    <div>
                      <div className="font-semibold">Stand Premium</div>
                      <div className="text-sm text-white/70">Luxe</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="flex items-center text-white mb-3 font-semibold">
                  <FileText className="mr-2 text-[#00ffce]" size={20} />
                  Description de votre activité (optionnel)
                </label>
                <textarea 
                  name="description" 
                  rows={4}
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300 resize-none" 
                  placeholder="Décrivez brièvement vos produits/services et ce que vous souhaitez présenter au salon..."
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
                    <Building className="mr-2" />
                  )}
                  {sending ? "Envoi en cours..." : "Envoyer ma demande"}
                </Button>
              </div>

              <p className="text-center text-white/60 text-sm">
                * Champs obligatoires. Vos données sont traitées en conformité avec notre politique de confidentialité.
              </p>
            </form>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}