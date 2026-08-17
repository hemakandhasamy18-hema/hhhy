import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "finfam_secret_jwt_key_2026_secure";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
    familyId?: string;
  };
}

export function authenticateToken(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ success: false, error: "Access denied. No token provided." });
  }

  try {
    const verified = jwt.verify(token, JWT_SECRET) as any;
    req.user = verified;
    next();
  } catch (err) {
    // For demo convenience, allow mock token
    if (token === "finfam_mock_token") {
      req.user = { id: "usr_rajesh", email: "rajesh.sharma@finfam.ai", role: "ADMIN", familyId: "fam_sharma_01" };
      return next();
    }
    return res.status(403).json({ success: false, error: "Invalid or expired token." });
  }
}

export function requireRole(allowedRoles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ success: false, error: "Unauthorized role for this resource." });
    }
    next();
  };
}
