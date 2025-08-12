import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Building, Mail, Phone, User, Briefcase, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ScrollReveal } from '@/components/scroll-reveal';

const SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbzccTNW72VXyzaO16jaepWcZyRS9olHhOOZL2vmnGht_s67oKDFdxZKV8A-NS4Fc0e7/exec";

// Mode de test pour bypasser Google Sheets temporairement
const TEST_MODE = false;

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
      responsable: fd.get("nomprenom"),
      email: fd.get("email"),
      telephone: fd.get("telephone"),
      societe: fd.get("societe"),
      secteur: fd.get("secteur"),
      site: fd.get("site"),
      standType: fd.get("standType"),
      description: fd.get("description"),
    };

    try {
      setSending(true);
      
      // Mode test : simulation d'envoi réussi
      if (TEST_MODE) {
        console.log("MODE TEST - Données qui auraient été envoyées:", payload);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSubmitted(true);
        setTimeout(() => {
          window.location.href = '/';
        }, 3000);
        return;
      }
      
      // Solution 1: Utiliser JSONP avec script tag pour éviter CORS
      const submitWithJsonp = () => {
        return new Promise((resolve, reject) => {
          const callbackName = 'callback_' + Date.now();
          const script = document.createElement('script');
          
          const urlParams = new URLSearchParams();
          Object.entries(payload).forEach(([key, value]) => {
            urlParams.append(key, String(value));
          });
          urlParams.append('callback', callbackName);
          
          (window as any)[callbackName] = (data: any) => {
            document.head.removeChild(script);
            delete (window as any)[callbackName];
            resolve(data);
          };
          
          const timeout = setTimeout(() => {
            document.head.removeChild(script);
            delete (window as any)[callbackName];
            reject(new Error('Timeout: La requête a pris trop de temps'));
          }, 10000);
          
          script.onerror = () => {
            clearTimeout(timeout);
            document.head.removeChild(script);
            delete (window as any)[callbackName];
            reject(new Error('Erreur de script JSONP'));
          };
          
          script.src = `${SHEETS_WEBAPP_URL}?${urlParams.toString()}`;
          document.head.appendChild(script);
        });
      };

      // Solution 2: Utiliser un form HTML invisible avec target iframe
      const submitWithForm = () => {
        return new Promise((resolve) => {
          const iframe = document.createElement('iframe');
          iframe.style.display = 'none';
          iframe.name = 'form-target-' + Date.now();
          document.body.appendChild(iframe);
          
          const form = document.createElement('form');
          form.method = 'POST';
          form.action = SHEETS_WEBAPP_URL;
          form.target = iframe.name;
          form.style.display = 'none';
          
          Object.entries(payload).forEach(([key, value]) => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = String(value);
            form.appendChild(input);
          });
          
          document.body.appendChild(form);
          form.submit();
          
          setTimeout(() => {
            document.body.removeChild(form);
            document.body.removeChild(iframe);
            resolve(true);
          }, 3000);
        });
      };

      // Essayer les différentes méthodes
      try {
        await submitWithJsonp();
        setSubmitted(true);
        setTimeout(() => {
          window.location.href = '/';
        }, 3000);
        return;
      } catch (jsonpError) {
        console.log("JSONP failed, trying form submission:", jsonpError);
        
        try {
          await submitWithForm();
          setSubmitted(true);
          setTimeout(() => {
            window.location.href = '/';
          }, 3000);
          return;
        } catch (formError) {
          console.log("Form submission completed (assuming success):", formError);
          
          try {
            const urlParams = new URLSearchParams();
            Object.entries(payload).forEach(([key, value]) => {
              urlParams.append(key, String(value));
            });
            
            await fetch(`${SHEETS_WEBAPP_URL}?${urlParams.toString()}`, {
              method: "GET",
              mode: "no-cors",
            });
            
            setSubmitted(true);
            setTimeout(() => {
              window.location.href = '/';
            }, 3000);
            return;
          } catch (noCorsError) {
            throw new Error("Toutes les méthodes d'envoi ont échoué. Veuillez vérifier votre connexion internet et réessayer.");
          }
        }
      }
      
    } catch (err) {
      console.error('Erreur réseau ou serveur:', err);
      console.log("Données préparées pour l'envoi:", payload);
      
      let errorMessage = "Erreur lors de l'envoi: ";
      if (err instanceof TypeError && err.message.includes("Failed to fetch")) {
        errorMessage += "Problème de connexion au serveur Google Sheets. Veuillez réessayer ou contacter l'administrateur.";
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
            Exposez vos innovations et développez votre business à ConstanTIC 2025.
          </p>
          <p className="text-sm text-white/60 mt-4">
            Merci de remplir ce formulaire pour votre inscription. (*) champs obligatoires.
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
              <h2 className="text-3xl font-bold text-white mb-4">Inscription confirmée !</h2>
              <p className="text-white/80 text-lg mb-6">
                Merci ! Votre demande d'exposition a été envoyée.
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
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 space-y-5"
            >
              <input type="hidden" name="formType" value="exposant" />

              <div>
                <label className="block text-white mb-2">
                  <User className="inline mr-2" size={16} />
                  Nom & prénom du responsable *
                </label>
                <input
                  type="text"
                  name="nomprenom"
                  required
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                  placeholder="Ex: Ahmed Ben Ali"
                />
              </div>

              <div>
                <label className="block text-white mb-2">
                  <Building className="inline mr-2" size={16} />
                  Nom de la société / marque *
                </label>
                <input
                  type="text"
                  name="societe"
                  required
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                  placeholder="Ex: TechPlus Algeria"
                />
              </div>

              <div>
                <label className="block text-white mb-2">
                  <Briefcase className="inline mr-2" size={16} />
                  Secteur d'activité *
                </label>
                <select
                  name="secteur"
                  required
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white"
                >
                  <option value="">Choisissez votre secteur</option>
                  <option value="Intelligence Artificielle">Intelligence Artificielle</option>
                  <option value="Cybersécurité">Cybersécurité</option>
                  <option value="Cloud Computing">Cloud Computing</option>
                  <option value="IoT / Objets connectés">IoT / Objets connectés</option>
                  <option value="Blockchain">Blockchain</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="Fintech">Fintech</option>
                  <option value="EdTech">EdTech</option>
                  <option value="HealthTech">HealthTech</option>
                  <option value="AgriTech">AgriTech</option>
                  <option value="Smart Cities">Smart Cities</option>
                  <option value="Réalité Virtuelle/Augmentée">Réalité Virtuelle/Augmentée</option>
                  <option value="Développement Web/Mobile">Développement Web/Mobile</option>
                  <option value="Consulting IT">Consulting IT</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-white mb-2">
                  <Mail className="inline mr-2" size={16} />
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                  placeholder="exemple@domaine.com"
                />
              </div>

              <div>
                <label className="block text-white mb-2">
                  <Phone className="inline mr-2" size={16} />
                  Numéro de téléphone *
                </label>
                <input
                  type="text"
                  name="telephone"
                  required
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                  placeholder="Ex: +213 560 00 00 00"
                />
              </div>

              <div>
                <label className="block text-white mb-2">
                  <Building className="inline mr-2" size={16} />
                  Site web ou page réseau social *
                </label>
                <input
                  type="url"
                  name="site"
                  required
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                  placeholder="https://www.example.com ou https://facebook.com/votre-page"
                />
              </div>

              <div>
                <label className="block text-white mb-2">
                  Type de stand souhaité *
                </label>
                <select
                  name="standType"
                  required
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white"
                >
                  <option value="">Choisissez votre type de stand</option>
                  <option value="Aménagé">Aménagé</option>
                  <option value="Nu">Nu</option>
                </select>
              </div>

              <div>
                <label className="block text-white mb-2">
                  Description de vos services / produits
                  <span className="text-sm text-white/60 block mt-1">(optionnel)</span>
                </label>
                <textarea
                  name="description"
                  rows={4}
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 resize-vertical"
                  placeholder="Décrivez brièvement vos services ou produits que vous souhaitez présenter à ConstanTIC 2025..."
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  disabled={sending}
                  className="px-8 py-3 rounded-lg bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white font-semibold hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending ? "Envoi en cours..." : "Soumettre ma candidature"}
                </Button>
              </div>
            </form>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}