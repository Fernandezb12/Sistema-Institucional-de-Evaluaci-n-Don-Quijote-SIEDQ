import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import teacherRoutes from './routes/teacherRoutes.js';
import { authenticate, authorize } from './middleware/auth.js';
import { Role } from '@prisma/client';

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/admin', authenticate, authorize(Role.ADMIN), adminRoutes);
app.use('/api/teacher', authenticate, authorize(Role.PROFESOR), teacherRoutes);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

export default app;
