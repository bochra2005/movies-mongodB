import { type Request, type Response, type NextFunction } from "express";

// Gestionnaire 404 : appelé quand AUCUNE route n'a répondu (ex. GET /api/nope).
export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found.`,
  });
};

// Gestionnaire d'erreurs : Express le reconnaît parce qu'il a 4 paramètres (err, req, res, next).
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  // JSON mal formé : express.json() lève une SyntaxError
  if (err instanceof SyntaxError) {
    res.status(400).json({ message: "Invalid JSON body." });
    return;
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error." });
};
