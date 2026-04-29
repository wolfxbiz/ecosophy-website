import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import EntryGate from './components/EntryGate';
import Women from './pages/Women';
import Men from './pages/Men';
import ServiceDetail from './pages/ServiceDetail';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                    element={<EntryGate />} />
        <Route path="/women"               element={<Women />} />
        <Route path="/women/:serviceId"    element={<ServiceDetail gender="women" />} />
        <Route path="/men"                 element={<Men />} />
        <Route path="/men/:serviceId"      element={<ServiceDetail gender="men" />} />
        <Route path="*"                    element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
