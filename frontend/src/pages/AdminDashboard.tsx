import { useEffect, useState } from 'react';
import api from '../services/api';
import { User } from '../types';

interface Grade { id: number; nombre: string; }
interface Group { id: number; nombre: string; grade: Grade; }
interface Subject { id: number; nombre: string; }

const Card = ({ title, value }: { title: string; value: string | number }) => (
  <div className="rounded-lg bg-white p-4 shadow">
    <p className="text-sm text-slate-500">{title}</p>
    <p className="text-2xl font-semibold text-slate-800">{value}</p>
  </div>
);

const AdminDashboard = () => {
  const [teachers, setTeachers] = useState<User[]>([]);
  const [grades, setGrades] = useState<Grade[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    const load = async () => {
      const [teachersRes, gradesRes, groupsRes, subjectsRes] = await Promise.all([
        api.get('/admin/teachers'),
        api.get('/admin/grades'),
        api.get('/admin/groups'),
        api.get('/admin/subjects')
      ]);
      setTeachers(teachersRes.data);
      setGrades(gradesRes.data);
      setGroups(groupsRes.data);
      setSubjects(subjectsRes.data);
    };
    load();
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Profesores activos" value={teachers.filter((t) => t.rol === 'PROFESOR').length} />
        <Card title="Grupos" value={groups.length} />
        <Card title="Grados" value={grades.length} />
        <Card title="Materias" value={subjects.length} />
      </div>

      <section className="rounded-lg bg-white p-6 shadow">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">Profesores</h2>
          <a
            href="https://www.prisma.io/docs"
            className="text-sm text-indigo-600 underline"
            target="_blank"
            rel="noreferrer"
          >
            Ver cómo extender el API
          </a>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="py-2">Nombre</th>
                <th>Email</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="border-b border-slate-100">
                  <td className="py-2 font-medium text-slate-800">{teacher.nombreCompleto}</td>
                  <td>{teacher.email}</td>
                  <td>{'Activo'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
