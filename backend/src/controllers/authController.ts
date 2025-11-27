import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../services/prisma.js';
import { env } from '../config/env.js';

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email y contraseña son requeridos' });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.estado) {
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }

  const token = jwt.sign({ userId: user.id, role: user.rol }, env.jwtSecret, { expiresIn: '12h' });
  return res.json({
    token,
    user: {
      id: user.id,
      nombreCompleto: user.nombreCompleto,
      email: user.email,
      rol: user.rol
    }
  });
};
