import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAppointmentSchema } from "@shared/schema";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // Download website code route
  app.get("/download", (_req: Request, res: Response) => {
    res.sendFile(process.cwd() + "/download.html");
  });
  
  // Direct zip download route
  app.get("/download-zip", (_req: Request, res: Response) => {
    res.download(process.cwd() + "/website-code.zip", "khandelwal-dental-website.zip");
  });

  // Appointment routes
  app.post("/api/appointments", async (req: Request, res: Response) => {
    try {
      // Validate the request body
      const validatedData = insertAppointmentSchema.parse(req.body);
      
      // Create the appointment
      const appointment = await storage.createAppointment(validatedData);
      
      // Return the created appointment
      res.status(201).json({
        message: "Appointment scheduled successfully",
        appointment
      });
    } catch (error) {
      if (error instanceof ZodError) {
        // If it's a zod validation error, return the validation errors
        res.status(400).json({ 
          message: "Invalid appointment data", 
          errors: error.format()
        });
      } else {
        res.status(500).json({ 
          message: "Internal server error while creating appointment" 
        });
      }
    }
  });

  // Get all appointments (admin purpose)
  app.get("/api/appointments", async (_req: Request, res: Response) => {
    try {
      const appointments = await storage.getAllAppointments();
      res.status(200).json(appointments);
    } catch (error) {
      res.status(500).json({
        message: "Error fetching appointments"
      });
    }
  });

  // Get appointment by ID
  app.get("/api/appointments/:id", async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid appointment ID" });
      }

      const appointment = await storage.getAppointment(id);
      if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
      }

      res.status(200).json(appointment);
    } catch (error) {
      res.status(500).json({
        message: "Error fetching appointment"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
