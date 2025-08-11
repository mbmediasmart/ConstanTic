import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Route for downloading the ConstanTIC 2025 synthesis document
  app.get('/api/download/dossier-synthese', (req, res) => {
    const filePath = path.join(process.cwd(), 'attached_assets', 'Dossier-Synthese-ConstanTIC-2025_1754913129988.pdf');
    
    res.setHeader('Content-Disposition', 'attachment; filename="Dossier-Synthese-ConstanTIC-2025.pdf"');
    res.setHeader('Content-Type', 'application/pdf');
    
    res.download(filePath, 'Dossier-Synthese-ConstanTIC-2025.pdf', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
        res.status(404).json({ error: 'Fichier non trouvé' });
      }
    });
  });

  // Route for downloading the ConstanTIC 2025 press kit
  app.get('/api/download/dossier-presse', (req, res) => {
    const filePath = path.join(process.cwd(), 'attached_assets', 'Dossier-Presse-ConstanTIC-2025_1754913355416.pdf');
    
    res.setHeader('Content-Disposition', 'attachment; filename="Dossier-Presse-ConstanTIC-2025.pdf"');
    res.setHeader('Content-Type', 'application/pdf');
    
    res.download(filePath, 'Dossier-Presse-ConstanTIC-2025.pdf', (err) => {
      if (err) {
        console.error('Error downloading file:', err);
        res.status(404).json({ error: 'Fichier non trouvé' });
      }
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
