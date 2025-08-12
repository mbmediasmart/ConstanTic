import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Building, Mail, Phone, User, Briefcase, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ScrollReveal } from '@/components/scroll-reveal';

const SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycby7ktGOc5myiMGyBdVrjQmwoTAaQccU-F-1FQd6QtWEKnu3gGtqNmT0gnVSL3XaQ6Ws/exec";

// Mode de test pour bypasser Google Sheets temporairement
const TEST_MODE = false;

export default function RegisterVisitor() {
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
            Merci de renseigner les informations ci-dessous. (*) champs obligatoires.
          </p>
        </motion.div>

        {/* FORM */}
        <ScrollReveal>
          <form
            action="https://script.google.com/macros/s/AKfycby2bwvtYsRolEy-OLsX-d2Z6kTQLg34hBLbm4ZhwcgugwiNnAx9aGI8vfaE7DXLSOKX/exec"
            method="post"
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 space-y-5"
          >
            {/* hidden formType */}
            <input type="hidden" name="formType" value="visiteur" />

            <div>
              <label className="block text-white mb-2">Nom et prénom *</label>
              <input
                type="text"
                name="nomPrenom"
                required
                className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                placeholder="Ex: Ahmed Ben Ali"
              />
            </div>

            <div>
              <label className="block text-white mb-2">Email *</label>
              <input
                type="email"
                name="email"
                required
                className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                placeholder="exemple@domaine.com"
              />
            </div>

            <div>
              <label className="block text-white mb-2">Numéro de téléphone *</label>
              <input
                type="text"
                name="phone"
                required
                className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                placeholder="Ex: +213 560 00 00 00"
              />
            </div>

            <div>
              <label className="block text-white mb-2">Fonction / Poste *</label>
              <input
                type="text"
                name="fonction"
                required
                className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                placeholder="Ex: Responsable Marketing"
              />
            </div>

            <div>
              <label className="block text-white mb-2">Entreprise / Organisation *</label>
              <input
                type="text"
                name="entreprise"
                required
                className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                placeholder="Ex: TechPlus"
              />
            </div>

            <div>
              <label className="block text-white mb-2">Ville / Wilaya *</label>
              <input
                type="text"
                name="ville"
                required
                className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white placeholder-white/50"
                placeholder="Ex: Alger"
              />
            </div>

            <div>
              <label className="block text-white mb-2">
                Souhaitez-vous recevoir le programme complet par mail ?
              </label>
              <select
                name="programme"
                className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white"
              >
                <option value="Oui">Oui</option>
                <option value="Non">Non</option>
              </select>
            </div>

            <div>
              <label className="block text-white mb-2">
                Comment avez-vous entendu parler de l’événement ?
              </label>
              <select
                name="source"
                className="w-full rounded-lg bg-white/5 border border-white/20 px-4 py-3 text-white"
              >
                <option value="Réseaux sociaux">Réseaux sociaux</option>
                <option value="Recommandation">Recommandation</option>
                <option value="Email">Email</option>
                <option value="Radio">Radio</option>
                <option value="Presse">Presse</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#00ffce] to-[#1c1335] text-white font-semibold hover:scale-105 transition-all duration-300"
              >
                Envoyer
              </Button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </div>
  );
}
