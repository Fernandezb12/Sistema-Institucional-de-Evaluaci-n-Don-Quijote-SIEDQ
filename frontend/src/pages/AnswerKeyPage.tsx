import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../services/api';

interface AnswerRow {
  numeroPregunta: number;
  respuestaCorrecta: string;
}

const AnswerKeyPage = () => {
  const { id } = useParams();
  const [cantidadPreguntas, setCantidadPreguntas] = useState(5);
  const [answers, setAnswers] = useState<AnswerRow[]>([]);

  useEffect(() => {
    const base = Array.from({ length: cantidadPreguntas }, (_, idx) => ({ numeroPregunta: idx + 1, respuestaCorrecta: 'A' }));
    setAnswers(base);
  }, [cantidadPreguntas]);

  const handleSave = async () => {
    await api.post('/teacher/tests/answer-keys', { testId: Number(id), answers });
    alert('Respuestas correctas guardadas');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Configura las respuestas correctas</p>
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
        <table className="min-w-full text-center text-sm">
          <thead>
            <tr>
              {answers.map((a) => (
                <th key={a.numeroPregunta} className="px-2 py-2 text-xs uppercase text-slate-500">
                  Pregunta {a.numeroPregunta}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {answers.map((answer, idx) => (
                <td key={answer.numeroPregunta} className="px-2 py-2">
                  <select
                    className="w-full rounded border border-slate-200 px-2 py-1"
                    value={answer.respuestaCorrecta}
                    onChange={(e) => {
                      const next = [...answers];
                      next[idx] = { ...answer, respuestaCorrecta: e.target.value };
                      setAnswers(next);
                    }}
                  >
                    {['A', 'B', 'C', 'D'].map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <button onClick={handleSave} className="rounded bg-indigo-600 px-4 py-2 font-semibold text-white">
        Guardar respuestas correctas
      </button>
    </div>
  );
};

export default AnswerKeyPage;
