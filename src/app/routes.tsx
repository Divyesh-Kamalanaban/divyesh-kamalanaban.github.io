import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from '../pages/Home/HomePage';
import WorkListPage from '../pages/Work/WorkListPage';
import ProjectDetailPage from '../pages/Project/ProjectDetailPage';
import ContactPage from '../pages/Contact/ContactPage';

export default function AppRoutes() {
  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/work" element={<WorkListPage />} />
    <Route path="/work/:slug" element={<ProjectDetailPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/about" element={<Navigate to="/#about" replace />} />
    <Route path="/writing/*" element={<Navigate to="/" replace />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
