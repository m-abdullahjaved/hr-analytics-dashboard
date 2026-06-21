import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FilterBar from './components/FilterBar';
import Sidebar from './components/Sidebar';
import { FilterProvider } from './context/FilterContext';
import Attrition from './pages/Attrition';
import Diversity from './pages/Diversity';
import Headcount from './pages/Headcount';
import Hiring from './pages/Hiring';
import Overview from './pages/Overview';
import Satisfaction from './pages/Satisfaction';

export default function App() {
  return (
    <BrowserRouter>
      <FilterProvider>
        <div className="app-layout">
          <Sidebar />
          <div className="main-content">
            <FilterBar />
            <div className="page-scroll">
              <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/headcount" element={<Headcount />} />
                <Route path="/attrition" element={<Attrition />} />
                <Route path="/hiring" element={<Hiring />} />
                <Route path="/diversity" element={<Diversity />} />
                <Route path="/satisfaction" element={<Satisfaction />} />
              </Routes>
            </div>
          </div>
        </div>
      </FilterProvider>
    </BrowserRouter>
  );
}
