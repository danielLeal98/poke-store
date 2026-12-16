import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from '../pages/Home/HomePage';
import { StorePage } from '../pages/Store/StorePage';
import { NotFoundPage } from '../pages/NotFound/NotFoundPage';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="/:type" element={<StorePage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
