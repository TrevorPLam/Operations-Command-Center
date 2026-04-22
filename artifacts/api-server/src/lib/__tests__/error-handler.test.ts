import { describe, it, expect, vi } from "vitest";
import {
  asyncHandler,
  handleError,
  notFoundResponse,
  validationErrorResponse,
} from "../error-handler";
import { Request, Response, NextFunction } from "express";

describe("Error Handler", () => {
  describe("asyncHandler", () => {
    it("should resolve successfully when promise resolves", async () => {
      const req = {} as Request;
      const res = {} as Response;
      const next = vi.fn() as NextFunction;
      
      const handler = asyncHandler(async (_req, _res, _next) => {
        return "success";
      });
      
      await handler(req, res, next);
      expect(next).not.toHaveBeenCalled();
    });

    it("should call next when promise rejects", async () => {
      const req = {} as Request;
      const res = {} as Response;
      const next = vi.fn() as NextFunction;
      const error = new Error("Test error");
      
      const handler = asyncHandler(async (_req, _res, _next) => {
        throw error;
      });
      
      await handler(req, res, next);
      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe("handleError", () => {
    it("should return 500 error for Error instance", () => {
      const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
        locals: {},
      } as unknown as Response;
      
      const err = new Error("Test error");
      
      handleError(err, res);
      
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
    });

    it("should return 500 error for unknown error", () => {
      const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
        locals: {},
      } as unknown as Response;
      
      const err = "string error";
      
      handleError(err, res);
      
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: "Internal server error" });
    });

    it("should log error when logger is available", () => {
      const logger = {
        error: vi.fn(),
      };
      const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
        locals: { logger },
      } as unknown as Response;
      
      const err = new Error("Test error");
      
      handleError(err, res);
      
      expect(logger.error).toHaveBeenCalledWith(
        { err },
        "Request error"
      );
    });
  });

  describe("notFoundResponse", () => {
    it("should return 404 with default message", () => {
      const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as unknown as Response;
      
      notFoundResponse(res);
      
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: "Resource not found" });
    });

    it("should return 404 with custom message", () => {
      const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as unknown as Response;
      
      notFoundResponse(res, "Custom not found");
      
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: "Custom not found" });
    });
  });

  describe("validationErrorResponse", () => {
    it("should return 400 with validation details", () => {
      const res = {
        status: vi.fn().mockReturnThis(),
        json: vi.fn(),
      } as unknown as Response;
      
      const details = [{ field: "name", message: "Required" }];
      
      validationErrorResponse(res, details);
      
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: "Invalid request",
        details,
      });
    });
  });
});
