import bcrypt from 'bcrypt';
import { Role, TestStatus } from '@prisma/client';
import { prisma } from './services/prisma.js';

const run = async () => {
  const adminPassword = await bcrypt.hash('admin123', 10);
  const teacherPassword = await bcrypt.hash('profesor123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@siedq.com' },
    update: {},
    create: { nombreCompleto: 'Admin', email: 'admin@siedq.com', password: adminPassword, rol: Role.ADMIN }
  });

  const teacher = await prisma.user.upsert({
    where: { email: 'docente@siedq.com' },
    update: {},
    create: { nombreCompleto: 'Docente Demo', email: 'docente@siedq.com', password: teacherPassword, rol: Role.PROFESOR }
  });

  const grade = await prisma.grade.upsert({
    where: { id: 1 },
    update: {},
    create: { nombre: '3°', nivel: 'Primaria' }
  });

  const group = await prisma.group.upsert({
    where: { id: 1 },
    update: {},
    create: { nombre: '3°A', gradeId: grade.id }
  });

  const subject = await prisma.subject.upsert({
    where: { id: 1 },
    update: {},
    create: { nombre: 'LENGUAJE' }
  });

  await prisma.teacherAssignment.upsert({
    where: { teacherId_groupId_subjectId: { teacherId: teacher.id, groupId: group.id, subjectId: subject.id } },
    update: {},
    create: { teacherId: teacher.id, groupId: group.id, subjectId: subject.id }
  });

  await prisma.student.createMany({
    data: [
      { nombres: 'Ana', apellidos: 'García', documento: 'STU001', groupId: group.id },
      { nombres: 'Luis', apellidos: 'Pérez', documento: 'STU002', groupId: group.id }
    ],
    skipDuplicates: true
  });

  const test = await prisma.test.upsert({
    where: { id: 1 },
    update: {},
    create: {
      nombre: 'Primera prueba Lenguaje',
      descripcion: 'Evaluación diagnóstica',
      gradeId: grade.id,
      subjectId: subject.id,
      groupId: group.id,
      createdBy: teacher.id,
      fechaAplicacion: new Date(),
      cantidadPreguntas: 5,
      estado: TestStatus.BORRADOR
    }
  });

  await prisma.answerKey.createMany({
    data: [
      { testId: test.id, numeroPregunta: 1, respuestaCorrecta: 'A' },
      { testId: test.id, numeroPregunta: 2, respuestaCorrecta: 'B' },
      { testId: test.id, numeroPregunta: 3, respuestaCorrecta: 'C' }
    ],
    skipDuplicates: true
  });

  console.log('Datos seed creados', { admin: admin.email, teacher: teacher.email });
};

run()
  .catch((e) => console.error(e))
  .finally(async () => prisma.$disconnect());
