import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";

import { apiRouter, webhookRouter } from "./routes/api.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/", (_request, response) => {
    response.json({
      name: "AxiomReach Hyperflow API",
      docs: "/api/health",
      mode: "demo-control-plane"
    });
  });

  app.use("/api", apiRouter);
  app.use("/webhooks", webhookRouter);

  app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
    if (error instanceof Error) {
      response.status(400).json({
        error: error.message
      });
      return;
    }

    response.status(500).json({
      error: "Unknown server error"
    });
  });

  return app;
}
