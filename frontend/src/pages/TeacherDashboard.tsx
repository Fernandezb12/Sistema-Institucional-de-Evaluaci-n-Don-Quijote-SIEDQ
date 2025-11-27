import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../services/api';
import { Assignment } from '../types';

interface TestItem {
  id: number;
  nombre: string;
  subject: { nombre: string };
  group: { nombre: string } | null;
  estado: string;
}

const TeacherDashboard = () => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [tests, setTests] = useState<TestItem[]>([]);

  useEffect(() => {
    const load = async () => {
      const assignmentsRes = await api.get('/teacher/assignments');
      setAssignments(assignmentsRes.data);
      const testsRes = await api.get('/teacher/tests/results');
      setTests(testsRes.data);
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Panel del profesor</p>
          <h1 className="text-2xl font-semibold text-slate-800">Mis pruebas</h1>
        </div>
        <Link
          to="/profesor/pruebas/nueva"
          className="rounded bg-indigo-600 px-4 py-2 font-semibold text-white shadow hover:bg-indigo-500"
        >
          Crear nueva prueba
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-white p-5 shadow">
          <h2 className="mb-3 text-lg font-semibold text-slate-800">Asignaciones</h2>
          <ul className="space-y-2 text-sm text-slate-700">
            {assignments.map((a) => (
              <li key={a.id} className="flex items-center justify-between rounded border border-slate-100 px-3 py-2">
                <span>
                  {a.group.nombre} · {a.subject.nombre}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg bg-white p-5 shadow">
          <h2 className="mb-3 text-lg font-semibold text-slate-800">Pruebas recientes</h2>
          <div className="space-y-2 text-sm text-slate-700">
            {tests.map((test) => (
              <div key={test.id} className="flex items-center justify-between rounded border border-slate-100 px-3 py-2">
                <div>
                  <p className="font-medium text-slate-800">{test.nombre}</p>
                  <p className="text-xs text-slate-500">{test.group?.nombre ?? 'General'} · {test.subject.nombre}</p>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">{test.estado}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeacherDashboard;
