import { FormEvent, useEffect, useState } from 'react';
import api from '../services/api';

interface Assignment {
  group: { id: number; nombre: string };
  subject: { id: number; nombre: string };
}

const TestBuilderPage = () => {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fechaAplicacion, setFechaAplicacion] = useState('');
  const [cantidadPreguntas, setCantidadPreguntas] = useState(5);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);

  useEffect(() => {
    api.get('/teacher/assignments').then((res) => {
      setAssignments(res.data);
      setSelectedAssignment(res.data[0]);
    });
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedAssignment) return;
    await api.post('/teacher/tests', {
      nombre,
      descripcion,
      gradeId: null,
      groupId: selectedAssignment.group.id,
      subjectId: selectedAssignment.subject.id,
      fechaAplicacion,
      cantidadPreguntas,
      estado: 'BORRADOR'
    });
    alert('Prueba creada como borrador');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-lg bg-white p-6 shadow">
        <h1 className="text-xl font-semibold text-slate-800">Crear prueba</h1>
        <p className="text-sm text-slate-500">Define la información general de la evaluación.</p>
        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-700">Nombre</label>
            <input
              className="mt-1 w-full rounded border border-slate-200 px-3 py-2"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Descripción</label>
            <textarea
              className="mt-1 w-full rounded border border-slate-200 px-3 py-2"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Fecha de aplicación</label>
              <input
                type="date"
                className="mt-1 w-full rounded border border-slate-200 px-3 py-2"
                value={fechaAplicacion}
                onChange={(e) => setFechaAplicacion(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Cantidad de preguntas</label>
              <input
                type="number"
                min={1}
                className="mt-1 w-full rounded border border-slate-200 px-3 py-2"
                value={cantidadPreguntas}
                onChange={(e) => setCantidadPreguntas(Number(e.target.value))}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Grupo y materia</label>
            <select
              className="mt-1 w-full rounded border border-slate-200 px-3 py-2"
              onChange={(e) => setSelectedAssignment(assignments[Number(e.target.value)])}
            >
              {assignments.map((a, index) => (
                <option value={index} key={`${a.group.id}-${a.subject.id}`}>
                  {a.group.nombre} · {a.subject.nombre}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="rounded bg-indigo-600 px-4 py-2 font-semibold text-white">
            Guardar borrador
          </button>
        </form>
      </section>

      <section className="rounded-lg bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-slate-800">Tips de flujo</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
          <li>Crea la prueba y guárdala en borrador.</li>
          <li>Define las respuestas correctas desde el tablero de la prueba.</li>
          <li>Registra respuestas de estudiantes y obtén estadísticas al instante.</li>
        </ul>
      </section>
    </div>
  );
};

export default TestBuilderPage;
