import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Route for downloading the ConstanTIC 2024 press kit
  app.get('/api/download/dossier-presse2024', (req, res) => {
    const filePath = path.join(process.cwd(), 'attached_assets', 'Dossier-Presse-ConstanTIC-2025_1754913355416.pdf');
    
    res.setHeader('Content-Disposition', 'attachment; filename="Dossier-Presse-ConstanTIC-2024.pdf"');
    res.setHeader('Content-Type', 'application/pdf');
    
    res.download(filePath, 'Dossier-Presse-ConstanTIC-2024.pdf', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
        res.status(404).json({ error: 'Fichier non trouvé' });
      }
    });
  });

  // Route for downloading the ConstanTIC 2021 press kit
  app.get('/api/download/dossier-presse2021', (req, res) => {
    const filePath = path.join(process.cwd(), 'attached_assets', 'Dossier-Presse-ConstanTIC-2025_1754913355416.pdf');

    res.setHeader('Content-Disposition', 'attachment; filename="Dossier-Presse-ConstanTIC-2021.pdf"');
    res.setHeader('Content-Type', 'application/pdf');

    res.download(filePath, 'Dossier-Presse-ConstanTIC-2021.pdf', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
        res.status(404).json({ error: 'Fichier non trouvé' });
      }
    });
  });
  // Route for downloading the ConstanTIC 2021 press kit
  app.get('/api/download/dossier-synthese2021', (req, res) => {
    const filePath = path.join(process.cwd(), 'attached_assets', 'Rapport_Constantic_2021.pdf');

    res.setHeader('Content-Disposition', 'attachment; filename="Dossier-Synthèse-ConstanTIC-2021.pdf"');
    res.setHeader('Content-Type', 'application/pdf');

    res.download(filePath, 'Dossier-Synthèse-ConstanTIC-2021.pdf', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
        res.status(404).json({ error: 'Fichier non trouvé' });
      }
    });
  });

  // Route for downloading the ConstanTIC 2024 press kit
  app.get('/api/download/dossier-synthese2024', (req, res) => {
    const filePath = path.join(process.cwd(), 'attached_assets', 'Rapport_Constantic_2024.pdf');

    res.setHeader('Content-Disposition', 'attachment; filename="Dossier-Synthèse-ConstanTIC-2024.pdf"');
    res.setHeader('Content-Type', 'application/pdf');

    res.download(filePath, 'Dossier-Synthèse-ConstanTIC-2024.pdf', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
        res.status(404).json({ error: 'Fichier non trouvé' });
      }
    });
  });
  const httpServer = createServer(app);

  return httpServer;
}
