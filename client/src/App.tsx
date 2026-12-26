import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ErrorProvider } from './context/ErrorContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { Dashboard } from './pages/Dashboard';
import { AdminLogin, AdminPasswordReset } from './pages/AdminLogin';
import { ProjectDetails } from './pages/ProjectDetails';
import { NotFound } from './pages/NotFound';
import { ProtectedAdminRoute } from './components/common/ProtectedAdminRoute';
import { Experience } from './pages/Experience';
import { RouteScroll } from './components/common/RouteScroll';
import { PageMetadata } from './components/common/PageMetadata';
import site from './data/site.json';
import './index.css';

// Main app layout
const AppLayout = () => {
  return (
    <div className="app-layout">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <RouteScroll />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<><PageMetadata {...site.pages['/']} canonical="/" /><Home /></>} />
          <Route path="/experience" element={<><PageMetadata {...site.pages['/experience']} canonical="/experience" /><Experience /></>} />
          <Route path="/projects" element={<><PageMetadata {...site.pages['/projects']} canonical="/projects" /><Projects /></>} />
          <Route path="/admin" element={<><PageMetadata title="Portfolio admin" description="Sign in to manage the portfolio." noIndex /><AdminLogin /></>} />
          <Route path="/admin/reset" element={<><PageMetadata title="Reset admin password" description="Reset a portfolio admin password." noIndex /><AdminPasswordReset /></>} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedAdminRoute>
                <PageMetadata title="Portfolio dashboard" description="Manage the portfolio." noIndex />
                <Dashboard />
              </ProtectedAdminRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ErrorProvider>
          <AuthProvider>
            <AppLayout />
          </AuthProvider>
        </ErrorProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
