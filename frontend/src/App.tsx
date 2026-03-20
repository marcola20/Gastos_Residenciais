import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { LayoutDashboard, Users, Tag, ArrowLeftRight, BarChart3 } from 'lucide-react';
import { DashboardPage } from './pages/DashboardPage';
import { PessoasPage } from './pages/PessoasPage';
import { CategoriasPage } from './pages/CategoriasPage';
import { TransacoesPage } from './pages/TransacoesPage';
import { RelatoriosPage } from './pages/RelatoriosPage';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/pessoas', label: 'Pessoas', icon: Users },
  { to: '/categorias', label: 'Categorias', icon: Tag },
  { to: '/transacoes', label: 'Transações', icon: ArrowLeftRight },
  { to: '/relatorios', label: 'Relatórios', icon: BarChart3 },
];

export function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex bg-gray-100">
        <aside className="w-56 bg-white shadow-md flex flex-col">
          <div className="px-6 py-5 border-b">
            <h1 className="text-base font-bold text-blue-700 leading-tight">
              Gastos<br />Residenciais
            </h1>
          </div>

          <nav className="flex-1 py-4 px-3 space-y-1">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-8 overflow-auto">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/pessoas" element={<PessoasPage />} />
            <Route path="/categorias" element={<CategoriasPage />} />
            <Route path="/transacoes" element={<TransacoesPage />} />
            <Route path="/relatorios" element={<RelatoriosPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
