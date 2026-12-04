import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScanPage from './pages/ScanPage';
import ResultsPage from './pages/ResultsPage';
import FindingDetailsPage from './pages/FindingDetailsPage';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ScanPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/results/:id" element={<FindingDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
