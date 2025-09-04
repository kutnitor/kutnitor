import { Request, Response, NextFunction } from "express";
import admin from "./firebase";

export function verifyFirebaseToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "No token provided" });
    return;
  }

  const idToken = authHeader.split("Bearer ")[1];

  admin.auth().verifyIdToken(idToken)
    .then((decodedToken) => {
      (req as any).user = decodedToken;
      next();
    })
    .catch(() => {
      res.status(401).json({ error: "Invalid or expired token" });
    });
}