import { Request, Response, NextFunction } from "express";

export interface ApiError {
  error: string;
  details?: unknown;
}

export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export const handleError = (err: unknown, res: Response): void => {
  const logger = res.locals.logger;
  
  if (err instanceof Error) {
    if (logger) {
      logger.error({ err }, "Request error");
    }
    
    // Don't expose raw error details to client
    res.status(500).json({
      error: "Internal server error",
    });
  } else {
    if (logger) {
      logger.error({ err }, "Unknown error");
    }
    res.status(500).json({
      error: "Internal server error",
    });
  }
};

export const notFoundResponse = (res: Response, message: string = "Resource not found"): void => {
  res.status(404).json({ error: message });
};

export const validationErrorResponse = (res: Response, details: unknown): void => {
  res.status(400).json({ error: "Invalid request", details });
};
