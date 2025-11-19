import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation, Outlet } from 'react-router-dom';
import { UserRole, User } from './types';
import { MOCK_USERS } from './constants';
import LandingPage from './components/LandingPage';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import ProjectEditor from './components/ProjectEditor';
import MaterialManager from './components/MaterialManager';
import WorkforceManager from './components/WorkforceManager';
import NotificationCenter from './components/NotificationCenter';
import NotificationsPage from './components/NotificationsPage'; // Fixed: Relative path
import DocumentManager from './components/Documents';
import Financials from './components/Financials';
import { ProjectProvider } from './ProjectContext';
import { NotificationProvider, useNotifications } from './NotificationContext';
import { DataProvider } from './DataContext';
import { AuthProvider, useAuth } from './AuthContext';
import { Menu, Bell } from 'lucide-react';

const ProtectedLayout: React.FC<{
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}> = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  
  const titleMap: Record<string, string> = {
    '/app/dashboard': 'Dashboard',
    '/app/projects': 'Projects',
    '/app/projects/new': 'New Project',
    '/app/materials': 'Materials',
    '/app/workforce': 'Workforce',
    '/app/finance': 'Financials',
    '/app/documents': 'Documents',
    '/app/reports': 'Reports',
    '/app/notifications': 'Notifications'
  };
  
  let currentTitle = titleMap[location.pathname] || 'D Square Infozone';
  if(location.pathname.includes('/app/projects/')) {
      if(location.pathname.includes('/edit')) currentTitle = 'Edit Project';
      else if(location.pathname.includes('/new')) currentTitle = 'Create Project';
      else currentTitle = 'Project Details';
  }

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const { unreadCount, notifications, markAsRead, markAllAsRead } = useNotifications();

  if (!user) return <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex">
      <Sidebar 
        role={user.role} 
        onLogout={logout} 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        unreadCount={unreadCount}
      />
      
      <div className="flex-1 md:ml-72 flex flex-col min-w-0">
        <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30">
           <div className="flex items-center gap-4">
             <button 
               onClick={() => setSidebarOpen(true)}
               className="md:hidden text-slate-500 hover:text-slate-800"
             >
               <Menu size={24} />
             </button>
             <h1 className="text-xl font-bold text-slate-800 hidden sm:block">{currentTitle}</h1>
           </div>
           <div className="flex items-center gap-4">
              <div className="relative">
                <button 
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                  className={`relative p-2 rounded-full transition-all duration-200 ${isNotificationOpen ? 'bg-brand-primary/10 text-brand-primary' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'}`}
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-brand-accent rounded-full border border-white ring-1 ring-white"></span>
                  )}
                </button>
                <NotificationCenter 
                  isOpen={isNotificationOpen}
                  onClose={() => setIsNotificationOpen(false)}
                  notifications={notifications}
                  onMarkAsRead={markAsRead}
                  onMarkAllRead={markAllAsRead}
                />
              </div>
           </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const { user, login } = useAuth();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const LoginModal = () => {
    if (!isLoginOpen) return null;
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl transform scale-100 transition-all">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome to D Square</h2>
          <p className="text-slate-500 mb-6">Please select your role to simulate login.</p>
          
          <div className="space-y-3">
            {MOCK_USERS.map(u => (
              <button
                key={u.id}
                onClick={() => {
                  login(u);
                  setIsLoginOpen(false);
                }}
                className="w-full p-4 border border-slate-200 rounded-xl hover:border-brand-primary hover:bg-brand-primary/5 flex items-center justify-between group transition-all"
              >
                <div className="text-left">
                  <p className="font-bold text-slate-800 group-hover:text-brand-primary">{u.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{u.role.replace('_', ' ').toLowerCase()}</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-brand-primary"></div>
              </button>
            ))}
          </div>
          <button 
            onClick={() => setIsLoginOpen(false)} 
            className="mt-6 text-slate-400 text-sm hover:text-slate-600 w-full text-center"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  };

  return (
    <Router>
      <LoginModal />
      <Routes>
        <Route 
          path="/" 
          element={
            user ? <Navigate to="/app/dashboard" /> : <LandingPage onLoginClick={() => setIsLoginOpen(true)} />
          } 
        />
        
        <Route element={
          <ProtectedLayout 
            sidebarOpen={sidebarOpen} 
            setSidebarOpen={setSidebarOpen} 
          />
        }>
          <Route path="/app/dashboard" element={<Dashboard role={user?.role || UserRole.CLIENT} />} />
          <Route path="/app/projects" element={<ProjectList />} />
          <Route path="/app/projects/new" element={<ProjectEditor />} />
          <Route path="/app/projects/:id" element={<ProjectDetails />} />
          <Route path="/app/projects/:id/edit" element={<ProjectEditor />} />
          <Route path="/app/my-project" element={<Navigate to="/app/projects/p1" replace />} />
          
          <Route path="/app/materials" element={<MaterialManager />} />
          <Route path="/app/workforce" element={<WorkforceManager />} />
          <Route path="/app/finance" element={<Financials />} />
          <Route path="/app/documents" element={<DocumentManager />} />
          <Route path="/app/notifications" element={<NotificationsPage />} />
        </Route>
        
        <Route path="/app/*" element={<Navigate to="/app/dashboard" />} />
      </Routes>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ProjectProvider>
        <NotificationProvider>
          <DataProvider>
            <AppContent />
          </DataProvider>
        </NotificationProvider>
      </ProjectProvider>
    </AuthProvider>
  );
};

export default App;