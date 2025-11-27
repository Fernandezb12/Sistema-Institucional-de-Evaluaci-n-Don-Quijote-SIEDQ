import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import api from '../services/api';

interface ResultRow {
  student: { nombres: string; apellidos: string };
  totalCorrectas: number;
  totalPreguntas: number;
  porcentaje: number;
  aprobado: boolean;
}

const ResultsPage = () => {
  const { id } = useParams();
  const [results, setResults] = useState<ResultRow[]>([]);

  useEffect(() => {
    api.get('/teacher/tests/results', { params: { testId: id } }).then((res) => {
      const rows = res.data[0]?.results ?? [];
      setResults(rows);
    });
  }, [id]);

  const distribution = useMemo(() => {
    const buckets = [
      { label: '0-20', min: 0, max: 20, count: 0 },
      { label: '21-40', min: 21, max: 40, count: 0 },
      { label: '41-60', min: 41, max: 60, count: 0 },
      { label: '61-80', min: 61, max: 80, count: 0 },
      { label: '81-100', min: 81, max: 100, count: 0 }
    ];
    results.forEach((r) => {
      const bucket = buckets.find((b) => r.porcentaje >= b.min && r.porcentaje <= b.max);
      if (bucket) bucket.count += 1;
    });
    return buckets;
  }, [results]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Resultados y estadísticas</p>
          <h1 className="text-2xl font-semibold text-slate-800">Prueba #{id}</h1>
        </div>
        <button
          className="rounded border border-indigo-200 px-4 py-2 text-indigo-700 hover:bg-indigo-50"
          onClick={() => window.print()}
        >
          Exportar a PDF
        </button>
      </div>

      <section className="overflow-x-auto rounded-lg bg-white p-4 shadow">
        <table className="min-w-full text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr>
              <th className="py-2 text-left">Estudiante</th>
              <th className="py-2 text-right">Total</th>
              <th className="py-2 text-right">% Acierto</th>
              <th className="py-2 text-right">Estado</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, idx) => (
              <tr key={idx} className="border-t border-slate-100">
                <td className="py-2 font-medium text-slate-800">
                  {r.student.nombres} {r.student.apellidos}
                </td>
                <td className="py-2 text-right">
                  {r.totalCorrectas}/{r.totalPreguntas}
                </td>
                <td className="py-2 text-right">{r.porcentaje.toFixed(1)}%</td>
                <td className="py-2 text-right">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      r.aprobado ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {r.aprobado ? 'Aprobado' : 'No aprobado'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-white p-4 shadow">
          <h2 className="text-lg font-semibold text-slate-800">Barras por estudiante</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={results.map((r) => ({ name: r.student.nombres, porcentaje: r.porcentaje, aprobado: r.aprobado }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="porcentaje" fill="#4f46e5" name="% Acierto" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg bg-white p-4 shadow">
          <h2 className="text-lg font-semibold text-slate-800">Distribución de notas</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={distribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#16a34a" name="Estudiantes" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};

export default ResultsPage;
