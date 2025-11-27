import { Request, Response } from 'express';
import { prisma } from '../services/prisma.js';
import { AuthenticatedRequest } from '../types/auth.js';

export const listAssignments = async (req: AuthenticatedRequest, res: Response) => {
  const assignments = await prisma.teacherAssignment.findMany({
    where: { teacherId: req.user?.userId },
    include: { group: true, subject: true }
  });
  return res.json(assignments);
};

export const createTest = async (req: AuthenticatedRequest, res: Response) => {
  const { nombre, descripcion, gradeId, subjectId, groupId, fechaAplicacion, cantidadPreguntas, estado } = req.body;
  const test = await prisma.test.create({
    data: {
      nombre,
      descripcion,
      gradeId,
      subjectId,
      groupId,
      fechaAplicacion: new Date(fechaAplicacion),
      cantidadPreguntas,
      estado,
      createdBy: req.user!.userId
    }
  });
  return res.status(201).json(test);
};

export const saveAnswerKeys = async (req: AuthenticatedRequest, res: Response) => {
  const { testId, answers } = req.body as { testId: number; answers: { numeroPregunta: number; respuestaCorrecta: string }[] };
  const operations = answers.map((answer) =>
    prisma.answerKey.upsert({
      where: { testId_numeroPregunta: { testId, numeroPregunta: answer.numeroPregunta } },
      update: { respuestaCorrecta: answer.respuestaCorrecta },
      create: { testId, numeroPregunta: answer.numeroPregunta, respuestaCorrecta: answer.respuestaCorrecta }
    })
  );
  await prisma.$transaction(operations);
  return res.json({ message: 'Respuestas guardadas' });
};

export const saveStudentResponses = async (req: AuthenticatedRequest, res: Response) => {
  const { testId, responses } = req.body as {
    testId: number;
    responses: { studentId: number; numeroPregunta: number; respuestaEstudiante: string }[];
  };

  const answerKeys = await prisma.answerKey.findMany({ where: { testId } });
  const answerMap = new Map(answerKeys.map((a) => [a.numeroPregunta, a.respuestaCorrecta]));

  const studentResponses = responses.map((r) => {
    const correcta = answerMap.get(r.numeroPregunta);
    const esCorrecta = correcta ? correcta.toLowerCase() === r.respuestaEstudiante.toLowerCase() : false;
    return prisma.studentResponse.upsert({
      where: { testId_studentId_numeroPregunta: { testId, studentId: r.studentId, numeroPregunta: r.numeroPregunta } },
      update: { respuestaEstudiante: r.respuestaEstudiante, esCorrecta },
      create: { testId, studentId: r.studentId, numeroPregunta: r.numeroPregunta, respuestaEstudiante: r.respuestaEstudiante, esCorrecta }
    });
  });

  await prisma.$transaction(studentResponses);

  const groupedByStudent = responses.reduce<Record<number, number>>((acc, r) => {
    const correcta = answerMap.get(r.numeroPregunta);
    const esCorrecta = correcta ? correcta.toLowerCase() === r.respuestaEstudiante.toLowerCase() : false;
    acc[r.studentId] = (acc[r.studentId] || 0) + (esCorrecta ? 1 : 0);
    return acc;
  }, {});

  const totalPreguntas = answerMap.size || (responses.length ? responses[0].numeroPregunta : 0);
  const resultOps = Object.entries(groupedByStudent).map(([studentId, correctas]) => {
    const porcentaje = (correctas / totalPreguntas) * 100;
    return prisma.testResult.upsert({
      where: { testId_studentId: { testId, studentId: Number(studentId) } },
      update: { totalCorrectas: correctas, totalPreguntas, porcentaje, aprobado: porcentaje >= 60 },
      create: { testId, studentId: Number(studentId), totalCorrectas: correctas, totalPreguntas, porcentaje, aprobado: porcentaje >= 60 }
    });
  });

  await prisma.$transaction(resultOps);
  return res.json({ message: 'Respuestas registradas y resultados calculados' });
};

export const getTestResults = async (req: Request, res: Response) => {
  const { testId, groupId, subjectId } = req.query;
  const filters: Record<string, unknown> = {};
  if (testId) filters.testId = Number(testId);
  if (groupId) filters.groupId = Number(groupId);
  if (subjectId) filters.subjectId = Number(subjectId);

  const tests = await prisma.test.findMany({
    where: filters,
    include: {
      group: true,
      subject: true,
      results: { include: { student: true } }
    }
  });
  return res.json(tests);
};

export const groupSummary = async (req: Request, res: Response) => {
  const { testId } = req.query;
  if (!testId) return res.status(400).json({ message: 'testId requerido' });
  const results = await prisma.testResult.findMany({ where: { testId: Number(testId) } });
  const porcentajes = results.map((r) => r.porcentaje);
  const promedio = porcentajes.reduce((a, b) => a + b, 0) / (porcentajes.length || 1);
  const mejor = Math.max(...porcentajes, 0);
  const peor = Math.min(...porcentajes, 100);
  const aprobados = results.filter((r) => r.aprobado).length;
  return res.json({ promedio, mejor, peor, aprobados, total: results.length });
};
