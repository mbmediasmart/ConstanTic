import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, Mail, Phone, User, Briefcase, MapPin, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ScrollReveal } from '@/components/scroll-reveal';

const SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycby2bwvtYsRolEy-OLsX-d2Z6kTQLg34hBLbm4ZhwcgugwiNnAx9aGI8vfaE7DXLSOKX/exec";

// Mode de test pour bypasser Google Sheets temporairement
const TEST_MODE = false;

export default function RegisterVisitor() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sourceError, setSourceError] = useState("");
  const [showAutreInput, setShowAutreInput] = useState(false);
  const [autreText, setAutreText] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const fd = new FormData(form);
    const sources = fd.getAll("sources");

    if (sources.length === 0) {
      setSourceError("Veuillez sélectionner au moins une source.");
      const first = form.querySelector('input[name="sources"]') as HTMLElement;
      if (first) first.focus();
      return;
    }
    setSourceError("");

    // Si "autre" est sélectionné, inclure le texte personnalisé
    let finalSources = [...sources];
    if (sources.includes("autre") && autreText.trim()) {
      finalSources = finalSources.map(s => s === "autre" ? `Autre: ${autreText.trim()}` : s);
    }

    const payload = {
      formType: "visiteur",
      nomPrenom: fd.get("nomprenom"),
      email: fd.get("email"),
      phone: fd.get("telephone"),
      fonction: fd.get("poste"),
      entreprise: fd.get("entreprise"),
      ville: fd.get("ville"),
      programme: fd.get("programme"),
      source: finalSources.join(", "), // Convert array to string
    };

    try {
      setSending(true);
      
      // Mode test : simulation d'envoi réussi
      if (TEST_MODE) {
        console.log("MODE TEST - Données qui auraient été envoyées:", payload);
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulation délai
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
          
          // Préparer les paramètres pour JSONP
          const urlParams = new URLSearchParams();
          Object.entries(payload).forEach(([key, value]) => {
            if (Array.isArray(value)) {
              urlParams.append(key, value.join(", "));
            } else {
              urlParams.append(key, String(value));
            }
          });
          urlParams.append('callback', callbackName);
          
          // Fonction callback globale
          (window as any)[callbackName] = (data: any) => {
            document.head.removeChild(script);
            delete (window as any)[callbackName];
            resolve(data);
          };
          
          // Timeout après 10 secondes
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
          // Créer un iframe invisible
          const iframe = document.createElement('iframe');
          iframe.style.display = 'none';
          iframe.name = 'form-target-' + Date.now();
          document.body.appendChild(iframe);
          
          // Créer un formulaire
          const form = document.createElement('form');
          form.method = 'POST';
          form.action = SHEETS_WEBAPP_URL;
          form.target = iframe.name;
          form.style.display = 'none';
          
          // Ajouter les champs
          Object.entries(payload).forEach(([key, value]) => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            if (Array.isArray(value)) {
              input.value = value.join(", ");
            } else {
              input.value = String(value);
            }
            form.appendChild(input);
          });
          
          document.body.appendChild(form);
          
          // Soumettre le formulaire
          form.submit();
          
          // Nettoyer après 3 secondes et considérer comme succès
          setTimeout(() => {
            document.body.removeChild(form);
            document.body.removeChild(iframe);
            resolve(true);
          }, 3000);
        });
      };

      // Essayer les différentes méthodes
      try {
        // Méthode 1: Essayer JSONP d'abord
        await submitWithJsonp();
        setSubmitted(true);
        setTimeout(() => {
          window.location.href = '/';
        }, 3000);
        return;
      } catch (jsonpError) {
        console.log("JSONP failed, trying form submission:", jsonpError);
        
        try {
          // Méthode 2: Formulaire HTML
          await submitWithForm();
          setSubmitted(true);
          setTimeout(() => {
            window.location.href = '/';
          }, 3000);
          return;
        } catch (formError) {
          console.log("Form submission completed (assuming success):", formError);
          
          // Méthode 3: Fetch simple avec mode no-cors
          try {
            const urlParams = new URLSearchParams();
            Object.entries(payload).forEach(([key, value]) => {
              if (Array.isArray(value)) {
                urlParams.append(key, value.join(", "));
              } else {
                urlParams.append(key, String(value));
              }
            });
            
            await fetch(`${SHEETS_WEBAPP_URL}?${urlParams.toString()}`, {
              method: "GET",
              mode: "no-cors",
            });
            
            // En mode no-cors, on ne peut pas vérifier la réponse, donc on assume le succès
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
      
      // Messages d'erreur plus spécifiques
      let errorMessage = "Erreur lors de l'envoi: ";
      if (err instanceof TypeError && err.message.includes("Failed to fetch")) {
        errorMessage += "Problème de connexion au serveur Google Sheets. Cela peut être dû à :\n\n";
        errorMessage += "• Configuration CORS du Google Apps Script\n";
        errorMessage += "• Permissions d'accès du script\n";
        errorMessage += "• Problème de réseau temporaire\n\n";
        errorMessage += "Vos données ont été préparées mais pas envoyées. Veuillez réessayer ou contacter l'administrateur.";
      } else if (err instanceof Error) {
        errorMessage += err.message;
      } else {
        errorMessage += "Erreur inconnue";
      }
      
      // Afficher les données qui devaient être envoyées pour debugging
      console.log("Données préparées pour l'envoi:", payload);
      
      alert(errorMessage);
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
                <Users className="text-3xl text-white" />
              </motion.div>
              <h2 className="text-3xl font-bold text-white mb-4">Inscription confirmée !</h2>
              <p className="text-white/80 text-lg mb-6">
                Merci ! Votre inscription a été envoyée.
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
              {/* Nom et prénom */}
              <div>
                <label className="flex items-center text-white mb-3 font-semibold">
                  <User className="mr-2 text-[#00ffce]" size={20} />
                  Nom et prénom *
                </label>
                <input 
                  name="nomprenom" 
                  type="text" 
                  required 
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                  placeholder="Ex: Karim Bensalem" 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Mail className="mr-2 text-[#00ffce]" size={20} />
                    Email *
                  </label>
                  <input 
                    name="email" 
                    type="email" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="exemple@domaine.com" 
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
                    placeholder="Ex: +213 560 00 00 00" 
                  />
                </div>

                {/* Fonction / Poste */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Briefcase className="mr-2 text-[#00ffce]" size={20} />
                    Fonction / Poste *
                  </label>
                  <input 
                    name="poste" 
                    type="text" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Ex: Directeur Marketing" 
                  />
                </div>

                {/* Entreprise / Organisation */}
                <div>
                  <label className="flex items-center text-white mb-3 font-semibold">
                    <Briefcase className="mr-2 text-[#00ffce]" size={20} />
                    Entreprise / Organisation *
                  </label>
                  <input 
                    name="entreprise" 
                    type="text" 
                    required 
                    className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300" 
                    placeholder="Ex: TechPlus" 
                  />
                </div>
              </div>

              {/* Wilaya */}
              <div>
                <label className="flex items-center text-white mb-3 font-semibold">
                  <MapPin className="mr-2 text-[#00ffce]" size={20} />
                  Wilaya *
                </label>
                <select
                  name="ville"
                  required
                  className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#00ffce] transition-all duration-300"
                >
                  <option value="" className="bg-[#1c1335] text-white">-- Wilaya --</option>
                  <option value="Adrar" className="bg-[#1c1335] text-white">01 - Adrar</option>
                  <option value="Chlef" className="bg-[#1c1335] text-white">02 - Chlef</option>
                  <option value="Laghouat" className="bg-[#1c1335] text-white">03 - Laghouat</option>
                  <option value="Oum El Bouaghi" className="bg-[#1c1335] text-white">04 - Oum El Bouaghi</option>
                  <option value="Batna" className="bg-[#1c1335] text-white">05 - Batna</option>
                  <option value="Béjaïa" className="bg-[#1c1335] text-white">06 - Béjaïa</option>
                  <option value="Biskra" className="bg-[#1c1335] text-white">07 - Biskra</option>
                  <option value="Béchar" className="bg-[#1c1335] text-white">08 - Béchar</option>
                  <option value="Blida" className="bg-[#1c1335] text-white">09 - Blida</option>
                  <option value="Bouira" className="bg-[#1c1335] text-white">10 - Bouira</option>
                  <option value="Tamanrasset" className="bg-[#1c1335] text-white">11 - Tamanrasset</option>
                  <option value="Tébessa" className="bg-[#1c1335] text-white">12 - Tébessa</option>
                  <option value="Tlemcen" className="bg-[#1c1335] text-white">13 - Tlemcen</option>
                  <option value="Tiaret" className="bg-[#1c1335] text-white">14 - Tiaret</option>
                  <option value="Tizi Ouzou" className="bg-[#1c1335] text-white">15 - Tizi Ouzou</option>
                  <option value="Alger" className="bg-[#1c1335] text-white">16 - Alger</option>
                  <option value="Djelfa" className="bg-[#1c1335] text-white">17 - Djelfa</option>
                  <option value="Jijel" className="bg-[#1c1335] text-white">18 - Jijel</option>
                  <option value="Sétif" className="bg-[#1c1335] text-white">19 - Sétif</option>
                  <option value="Saïda" className="bg-[#1c1335] text-white">20 - Saïda</option>
                  <option value="Skikda" className="bg-[#1c1335] text-white">21 - Skikda</option>
                  <option value="Sidi Bel Abbès" className="bg-[#1c1335] text-white">22 - Sidi Bel Abbès</option>
                  <option value="Annaba" className="bg-[#1c1335] text-white">23 - Annaba</option>
                  <option value="Guelma" className="bg-[#1c1335] text-white">24 - Guelma</option>
                  <option value="Constantine" className="bg-[#1c1335] text-white">25 - Constantine</option>
                  <option value="Médéa" className="bg-[#1c1335] text-white">26 - Médéa</option>
                  <option value="Mostaganem" className="bg-[#1c1335] text-white">27 - Mostaganem</option>
                  <option value="M'Sila" className="bg-[#1c1335] text-white">28 - M'Sila</option>
                  <option value="Mascara" className="bg-[#1c1335] text-white">29 - Mascara</option>
                  <option value="Ouargla" className="bg-[#1c1335] text-white">30 - Ouargla</option>
                  <option value="Oran" className="bg-[#1c1335] text-white">31 - Oran</option>
                  <option value="El Bayadh" className="bg-[#1c1335] text-white">32 - El Bayadh</option>
                  <option value="Illizi" className="bg-[#1c1335] text-white">33 - Illizi</option>
                  <option value="Bordj Bou Arréridj" className="bg-[#1c1335] text-white">34 - Bordj Bou Arréridj</option>
                  <option value="Boumerdès" className="bg-[#1c1335] text-white">35 - Boumerdès</option>
                  <option value="El Tarf" className="bg-[#1c1335] text-white">36 - El Tarf</option>
                  <option value="Tindouf" className="bg-[#1c1335] text-white">37 - Tindouf</option>
                  <option value="Tissemsilt" className="bg-[#1c1335] text-white">38 - Tissemsilt</option>
                  <option value="El Oued" className="bg-[#1c1335] text-white">39 - El Oued</option>
                  <option value="Khenchela" className="bg-[#1c1335] text-white">40 - Khenchela</option>
                  <option value="Souk Ahras" className="bg-[#1c1335] text-white">41 - Souk Ahras</option>
                  <option value="Tipaza" className="bg-[#1c1335] text-white">42 - Tipaza</option>
                  <option value="Mila" className="bg-[#1c1335] text-white">43 - Mila</option>
                  <option value="Aïn Defla" className="bg-[#1c1335] text-white">44 - Aïn Defla</option>
                  <option value="Naâma" className="bg-[#1c1335] text-white">45 - Naâma</option>
                  <option value="Aïn Témouchent" className="bg-[#1c1335] text-white">46 - Aïn Témouchent</option>
                  <option value="Ghardaïa" className="bg-[#1c1335] text-white">47 - Ghardaïa</option>
                  <option value="Relizane" className="bg-[#1c1335] text-white">48 - Relizane</option>
                  <option value="El M'Ghair" className="bg-[#1c1335] text-white">49 - El M'Ghair</option>
                  <option value="El Menia" className="bg-[#1c1335] text-white">50 - El Menia</option>
                  <option value="Ouled Djellal" className="bg-[#1c1335] text-white">51 - Ouled Djellal</option>
                  <option value="Bordj Baji Mokhtar" className="bg-[#1c1335] text-white">52 - Bordj Baji Mokhtar</option>
                  <option value="Béni Abbès" className="bg-[#1c1335] text-white">53 - Béni Abbès</option>
                  <option value="Timimoun" className="bg-[#1c1335] text-white">54 - Timimoun</option>
                  <option value="Touggourt" className="bg-[#1c1335] text-white">55 - Touggourt</option>
                  <option value="Djanet" className="bg-[#1c1335] text-white">56 - Djanet</option>
                  <option value="In Salah" className="bg-[#1c1335] text-white">57 - In Salah</option>
                  <option value="In Guezzam" className="bg-[#1c1335] text-white">58 - In Guezzam</option>
                </select>
              </div>

              {/* Programme par mail */}
              <div>
                <label className="flex items-center text-white mb-3 font-semibold">
                  <FileText className="mr-2 text-[#00ffce]" size={20} />
                  Souhaitez-vous recevoir le programme complet par mail ? *
                </label>
                <div className="flex gap-6">
                  <label className="inline-flex items-center gap-2 text-white">
                    <input type="radio" name="programme" value="oui" required className="accent-[#00ffce]" /> Oui
                  </label>
                  <label className="inline-flex items-center gap-2 text-white">
                    <input type="radio" name="programme" value="non" required className="accent-[#00ffce]" /> Non
                  </label>
                </div>
              </div>

              {/* Sources */}
              <div>
                <label className="flex items-center text-white mb-3 font-semibold">
                  <FileText className="mr-2 text-[#00ffce]" size={20} />
                  Comment avez-vous entendu parler de l'événement ? * (choix multiples)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-white">
                  {[
                    { label: "Réseaux sociaux", value: "reseaux" },
                    { label: "Recommandation", value: "recommandation" },
                    { label: "Email", value: "email" },
                    { label: "Radio", value: "radio" },
                    { label: "Presse", value: "presse" },
                    { label: "Autre", value: "autre" },
                  ].map((opt) => (
                    <label key={opt.value} className="inline-flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        name="sources" 
                        value={opt.value} 
                        className="accent-[#00ffce]" 
                        onChange={(e) => {
                          setSourceError("");
                          if (opt.value === "autre") {
                            setShowAutreInput(e.target.checked);
                            if (!e.target.checked) {
                              setAutreText("");
                            }
                          }
                        }} 
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
                
                {/* Champ texte conditionnel pour "Autre" */}
                {showAutreInput && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3"
                  >
                    <input
                      type="text"
                      value={autreText}
                      onChange={(e) => setAutreText(e.target.value)}
                      placeholder="Précisez votre source..."
                      className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50 focus:border-[#00ffce] focus:outline-none"
                    />
                  </motion.div>
                )}
                
                {sourceError && <p className="mt-2 text-sm text-red-300">{sourceError}</p>}
              </div>

              {/* Submit Button */}
              <div className="flex items-center justify-between gap-4 pt-6">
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
                  {sending ? "Envoi..." : "Envoyer"}
                </Button>
              </div>

              <p className="text-center text-white/60 text-sm">
                * Champs obligatoires. Merci de remplir ce formulaire pour votre inscription.
              </p>
            </form>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}