import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import TestBuilderPage from './pages/TestBuilderPage';
import AnswerKeyPage from './pages/AnswerKeyPage';
import StudentResponsesPage from './pages/StudentResponsesPage';
import ResultsPage from './pages/ResultsPage';
import { useAuth } from './context/AuthContext';
import Layout from './layouts/Layout';

const PrivateRoute = ({ children, role }: { children: JSX.Element; role?: string }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.rol !== role) return <Navigate to="/" replace />;
  return children;
};

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/admin"
          element={
            <PrivateRoute role="ADMIN">
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/profesor"
          element={
            <PrivateRoute role="PROFESOR">
              <TeacherDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/profesor/pruebas/nueva"
          element={
            <PrivateRoute role="PROFESOR">
              <TestBuilderPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/profesor/pruebas/:id/respuestas-correctas"
          element={
            <PrivateRoute role="PROFESOR">
              <AnswerKeyPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/profesor/pruebas/:id/respuestas"
          element={
            <PrivateRoute role="PROFESOR">
              <StudentResponsesPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/profesor/pruebas/:id/resultados"
          element={
            <PrivateRoute role="PROFESOR">
              <ResultsPage />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
