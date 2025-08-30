import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendEmail } from "./services/email";
import { insertContactMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const contactData = insertContactMessageSchema.parse(req.body);
      
      // Save to storage
      const savedMessage = await storage.createContactMessage(contactData);
      
      // Send email notification
      const emailSent = await sendEmail({
        to: "wandersonsa1110@gmail.com",
        from: "wandersonsa1110@gmail.com",
        subject: `Nova mensagem de contato: ${contactData.subject || "Portfolio"}`,
        text: `
          Nova mensagem de contato recebida:
          
          Nome: ${contactData.name}
          Email: ${contactData.email}
          Assunto: ${contactData.subject || "N/A"}
          
          Mensagem:
          ${contactData.message}
        `,
        html: `
          <h2>Nova mensagem de contato recebida</h2>
          <p><strong>Nome:</strong> ${contactData.name}</p>
          <p><strong>Email:</strong> ${contactData.email}</p>
          <p><strong>Assunto:</strong> ${contactData.subject || "N/A"}</p>
          <br>
          <p><strong>Mensagem:</strong></p>
          <p>${contactData.message.replace(/\n/g, '<br>')}</p>
        `
      });

      if (!emailSent) {
        console.error("Failed to send email notification");
        // Don't fail the request if email fails, just log it
      }

      res.json({ 
        success: true, 
        message: "Mensagem enviada com sucesso!",
        id: savedMessage.id 
      });
    } catch (error) {
      console.error("Contact form error:", error);
      
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Dados inválidos", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Erro interno do servidor" 
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
