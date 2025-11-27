import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { Role } from '@prisma/client';
import { prisma } from '../services/prisma.js';

export const createTeacher = async (req: Request, res: Response) => {
  const { nombreCompleto, email, password } = req.body;
  if (!nombreCompleto || !email || !password) {
    return res.status(400).json({ message: 'Nombre, email y contraseña son requeridos' });
  }
  const hashed = await bcrypt.hash(password, 10);
  const teacher = await prisma.user.create({
    data: { nombreCompleto, email, password: hashed, rol: Role.PROFESOR }
  });
  return res.status(201).json(teacher);
};

export const updateTeacher = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { nombreCompleto, email, estado, password } = req.body;
  const data: Record<string, unknown> = {};
  if (nombreCompleto) data.nombreCompleto = nombreCompleto;
  if (email) data.email = email;
  if (estado !== undefined) data.estado = estado;
  if (password) data.password = await bcrypt.hash(password, 10);

  const teacher = await prisma.user.update({ where: { id: Number(id) }, data });
  return res.json(teacher);
};

export const listTeachers = async (_req: Request, res: Response) => {
  const teachers = await prisma.user.findMany({ where: { rol: Role.PROFESOR } });
  return res.json(teachers);
};

export const crudGrade = {
  list: async (_req: Request, res: Response) => res.json(await prisma.grade.findMany()),
  create: async (req: Request, res: Response) => res.status(201).json(await prisma.grade.create({ data: req.body })),
  update: async (req: Request, res: Response) => res.json(await prisma.grade.update({ where: { id: Number(req.params.id) }, data: req.body })),
  remove: async (req: Request, res: Response) => {
    await prisma.grade.delete({ where: { id: Number(req.params.id) } });
    return res.status(204).send();
  }
};

export const crudSubject = {
  list: async (_req: Request, res: Response) => res.json(await prisma.subject.findMany()),
  create: async (req: Request, res: Response) => res.status(201).json(await prisma.subject.create({ data: req.body })),
  update: async (req: Request, res: Response) => res.json(await prisma.subject.update({ where: { id: Number(req.params.id) }, data: req.body })),
  remove: async (req: Request, res: Response) => {
    await prisma.subject.delete({ where: { id: Number(req.params.id) } });
    return res.status(204).send();
  }
};

export const crudGroup = {
  list: async (_req: Request, res: Response) => res.json(await prisma.group.findMany({ include: { grade: true } })),
  create: async (req: Request, res: Response) => res.status(201).json(await prisma.group.create({ data: req.body })),
  update: async (req: Request, res: Response) => res.json(await prisma.group.update({ where: { id: Number(req.params.id) }, data: req.body })),
  remove: async (req: Request, res: Response) => {
    await prisma.group.delete({ where: { id: Number(req.params.id) } });
    return res.status(204).send();
  }
};

export const assignTeacher = async (req: Request, res: Response) => {
  const { teacherId, groupId, subjectId } = req.body;
  const assignment = await prisma.teacherAssignment.upsert({
    where: { teacherId_groupId_subjectId: { teacherId, groupId, subjectId } },
    update: {},
    create: { teacherId, groupId, subjectId }
  });
  return res.status(201).json(assignment);
};
