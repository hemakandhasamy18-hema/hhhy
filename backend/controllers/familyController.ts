import { Request, Response } from "express";
import { initialFamily } from "../../lib/initial-data";

export const getFamily = async (req: Request, res: Response) => {
  res.json({ success: true, family: initialFamily });
};

export const createFamily = async (req: Request, res: Response) => {
  const { name, totalBudget, currency } = req.body;
  res.status(201).json({
    success: true,
    family: {
      ...initialFamily,
      name: name || initialFamily.name,
      totalBudget: totalBudget || initialFamily.totalBudget,
      currency: currency || "INR",
    },
  });
};

export const inviteMember = async (req: Request, res: Response) => {
  const { email, role } = req.body;
  res.json({
    success: true,
    message: `Invitation generated for ${email} as ${role}`,
    inviteUrl: "https://finfam.ai/join/sharma-vault-7890",
  });
};

export const getMembers = async (req: Request, res: Response) => {
  res.json({ success: true, members: initialFamily.members });
};
