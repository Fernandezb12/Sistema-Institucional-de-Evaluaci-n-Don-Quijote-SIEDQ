import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

interface StudentRow {
  id: number;
  nombres: string;
  apellidos: string;
}

const StudentResponsesPage = () => {
  const { id } = useParams();
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [cantidadPreguntas, setCantidadPreguntas] = useState(5);
  const [responses, setResponses] = useState<Record<string, string>>({});

  useEffect(() => {
    api.get('/teacher/assignments').then((res) => {
      if (res.data[0]) {
        api.get(`/admin/groups`).then(() => {
          // placeholder to show how to fetch students in real implementation
        });
      }
    });
    const demoStudents: StudentRow[] = [
      { id: 1, nombres: 'Ana', apellidos: 'García' },
      { id: 2, nombres: 'Luis', apellidos: 'Pérez' }
    ];
    setStudents(demoStudents);
  }, []);

  const handleSave = async () => {
    const payload = students.flatMap((student) =>
      Array.from({ length: cantidadPreguntas }, (_, idx) => {
        const key = `${student.id}-${idx + 1}`;
        return {
          studentId: student.id,
          numeroPregunta: idx + 1,
          respuestaEstudiante: responses[key] || 'A'
        };
      })
    );
    await api.post('/teacher/tests/responses', { testId: Number(id), responses: payload });
    alert('Respuestas registradas y calificadas');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Registro de respuestas</p>
          <h1 className="text-2xl font-semibold text-slate-800">Prueba #{id}</h1>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-600">Preguntas</label>
          <input
            type="number"
            className="w-20 rounded border border-slate-200 px-2 py-1"
            value={cantidadPreguntas}
            min={1}
            onChange={(e) => setCantidadPreguntas(Number(e.target.value))}
          />
        </div>
      </div>
      <div className="overflow-x-auto rounded-lg bg-white p-4 shadow">
        <table className="min-w-full text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr>
              <th className="py-2 text-left">Estudiante</th>
              {Array.from({ length: cantidadPreguntas }, (_, idx) => (
                <th key={idx} className="px-2 text-center">
                  {idx + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-t border-slate-100">
                <td className="py-2 font-medium text-slate-800">
                  {student.nombres} {student.apellidos}
                </td>
                {Array.from({ length: cantidadPreguntas }, (_, idx) => {
                  const key = `${student.id}-${idx + 1}`;
                  return (
                    <td key={key} className="px-2 py-1 text-center">
                      <select
                        className="w-full rounded border border-slate-200 px-2 py-1"
                        value={responses[key] || 'A'}
                        onChange={(e) => setResponses((prev) => ({ ...prev, [key]: e.target.value }))}
                      >
                        {['A', 'B', 'C', 'D'].map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={handleSave} className="rounded bg-indigo-600 px-4 py-2 font-semibold text-white">
        Guardar respuestas
      </button>
    </div>
  );
};

export default StudentResponsesPage;
