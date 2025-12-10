import React, { useState, useEffect } from 'react'; // El useEffect ya no es estrictamente necesario si quitamos la persistencia
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from './Componentes/Sidebar';
import AdminLayout from './Layouts/AdminLayout';
import Dashboard from './Pages/Dashboard';
import Reports from './Pages/Reports';
import MyStudents from './Pages/MyStudents';
import Login from './Pages/Login';
import Admin from './Pages/Admin';
import ClassesAdmin from './Pages/ClassesAdmin';

import './index.css';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null); 
  const navigate = useNavigate();

  // ❌ BLOQUE ELIMINADO/COMENTADO
  // Esto es lo que hacía que te recordara. Al quitarlo, siempre inicia como "nuevo".
  /* useEffect(() => {
    const saved = localStorage.getItem('usuario_classaccess');
    if (saved) { setUser(JSON.parse(saved)); setIsLoggedIn(true); }
  }, []);
  */

  const handleLogin = (data) => {
    // ⚠️ OPCIONAL: Si no quieres que se guarde NUNCA en el navegador, quita esta línea:
    // localStorage.setItem('usuario_classaccess', JSON.stringify(data)); 
    
    // Solo guardamos en el estado temporal (RAM)
    setUser(data); 
    setIsLoggedIn(true);
    navigate(data.num_empleado === 'ADMIN' ? '/admin' : '/dashboard');
  };

  const handleLogout = () => {
    // Limpiamos todo por si acaso
    localStorage.removeItem('usuario_classaccess');
    setUser(null); 
    setIsLoggedIn(false); 
    navigate('/login');
  };

  return (
    <>
      {isLoggedIn ? (
        user?.num_empleado === 'ADMIN' ? (
          <AdminLayout onLogout={handleLogout}>
            <Routes>
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/clases" element={<ClassesAdmin />} />
              <Route path="*" element={<Navigate to="/admin" />} />
            </Routes>
          </AdminLayout>
        ) : (
          <div className="flex min-h-screen bg-slate-100 text-slate-900">
            <Sidebar user={user} onLogout={handleLogout} /> 
            <main className="flex-1 p-8 ml-64">
              <Routes>
                <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <div>Cargando...</div>} />
                <Route path="/reports" element={user ? <Reports user={user} /> : <div>Cargando...</div>} />
                <Route path="/my-students" element={user ? <MyStudents user={user} /> : <div>Cargando...</div>} />
                <Route path="/" element={<Navigate to="/dashboard" />} /> 
                <Route path="*" element={<Navigate to="/dashboard" />} />
              </Routes>
            </main>
          </div>
        )
      ) : (
        <Routes>
            {/* Si no está logueado, cualquier ruta lo manda al Login */}
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </>
  );
}