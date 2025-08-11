import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Building, Mail, Phone, Globe, User, Briefcase, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ScrollReveal } from '@/components/scroll-reveal';

const SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbxtgessKOjvW4-_JN8K5EvRzzJk93YLwLaeqqXxmF9-v0aJj5OcrqK59fG7KyHP_wXR/exec";

// Mode de test pour bypasser Google Sheets temporairement
const TEST_MODE = true;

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
      
      // Mode test : simulation d'envoi réussi
      if (TEST_MODE) {
        console.log("MODE TEST EXPOSANT - Données qui auraient été envoyées:", payload);
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulation délai
        setSubmitted(true);
        setTimeout(() => {
          window.location.href = '/';
        }, 3000);
        return;
      }
      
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
            Merci de renseigner les informations ci-dessous. (*) champs obligatoires.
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
                ✅ Merci ! Votre demande a été envoyée. Nous vous contacterons prochainement.
              </p>
              <p className="text-[#00ffce] text-sm">
                Redirection vers l'accueil dans quelques secondes...
              </p>
            </motion.div>
          </ScrollReveal>
        ) : (
          <ScrollReveal>
            {TEST_MODE && (
              <div className="mb-6 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-4 text-yellow-200">
                ⚠️ Mode test activé - Les données seront affichées dans la console mais pas envoyées à Google Sheets
              </div>
            )}
            <form 
              onSubmit={handleSubmit} 
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 space-y-5" 
              noValidate
            >
              <div>
                <label className="block text-white mb-2">Nom & prénom du responsable *</label>
                <input 
                  name="responsable" 
                  type="text" 
                  required 
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce]" 
                  placeholder="Ex: Ahmed Ben Ali" 
                />
              </div>
              
              <div>
                <label className="block text-white mb-2">Nom de la société / marque *</label>
                <input 
                  name="societe" 
                  type="text" 
                  required 
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce]" 
                  placeholder="Ex: TechPlus" 
                />
              </div>
              
              <div>
                <label className="block text-white mb-2">Secteur d'activité *</label>
                <input 
                  name="secteur" 
                  type="text" 
                  required 
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce]" 
                  placeholder="Ex: Cybersécurité, Cloud, IA..." 
                />
              </div>
              
              <div>
                <label className="block text-white mb-2">Email *</label>
                <input 
                  name="email" 
                  type="email" 
                  required 
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce]" 
                  placeholder="exemple@domaine.com" 
                />
              </div>
              
              <div>
                <label className="block text-white mb-2">Numéro de téléphone *</label>
                <input 
                  name="telephone" 
                  type="tel" 
                  required 
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce]" 
                  placeholder="Ex: +213 560 00 00 00" 
                />
              </div>
              
              <div>
                <label className="block text-white mb-2">Site web ou page réseau social *</label>
                <input 
                  name="site" 
                  type="url" 
                  required 
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce]" 
                  placeholder="https://votresite.dz ou lien de page" 
                />
              </div>
              
              <div>
                <label className="block text-white mb-2">Type de stand souhaité *</label>
                <div className="flex gap-4">
                  <label className="inline-flex items-center gap-2 text-white">
                    <input type="radio" name="standType" value="amenage" required className="accent-[#00ffce]" />
                    <span>Aménagé</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-white">
                    <input type="radio" name="standType" value="nu" required className="accent-[#00ffce]" />
                    <span>Nu</span>
                  </label>
                </div>
              </div>
              
              <div>
                <label className="block text-white mb-2">Description de vos services / produits (optionnel)</label>
                <textarea 
                  name="description" 
                  rows={4} 
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce]" 
                  placeholder="Détaillez brièvement vos solutions..." 
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <Link href="/">
                  <Button 
                    type="button" 
                    variant="ghost" 
                    className="px-5 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10"
                  >
                    Annuler
                  </Button>
                </Link>
                <Button 
                  type="submit" 
                  disabled={sending} 
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 disabled:opacity-60"
                >
                  {sending ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                  ) : null}
                  {sending ? "Envoi..." : "Envoyer la demande"}
                </Button>
              </div>
            </form>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}