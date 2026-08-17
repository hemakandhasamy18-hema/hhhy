import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { initialFamily } from "../../lib/initial-data";

const JWT_SECRET = process.env.JWT_SECRET || "finfam_secret_jwt_key_2026_secure";

export const register = async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;
  const user = {
    id: `usr_${Date.now()}`,
    name: name || "Family Admin",
    email: email || "admin@finfam.ai",
    role: role || "ADMIN",
    walletBalance: 100000,
    monthlyBudget: 50000,
  };

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
  res.status(201).json({ success: true, token, user });
};

export const login = async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = initialFamily.members[0];
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ success: true, token, user });
};

export const refresh = async (req: Request, res: Response) => {
  const token = jwt.sign({ id: "usr_rajesh", role: "ADMIN" }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ success: true, token });
};
