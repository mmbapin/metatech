import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DataProvider, useData } from './context/DataContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Partners } from './components/Partners';
import { StrategicPillars } from './components/StrategicPillars';
import { AmICredibleFeature } from './components/AmICredibleFeature';
import { TechSpectrum } from './components/TechSpectrum';
import { Footer } from './components/Footer';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ErrorAlert } from './components/ErrorAlert';

const MainContent: React.FC = () => {
  const { data, loading, error, refetchData } = useData();

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error || !data) {
    return (
      <ErrorAlert
        message={error || 'Unable to retrieve page data from Express server.'}
        onRetry={refetchData}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#021B12] text-white flex flex-col font-sans selection:bg-[#00FF75] selection:text-[#021B12]">
      <Navbar />
      <main className="flex-1">
        <Hero data={data.hero} />
        <Partners data={data.partners} />
        <StrategicPillars data={data.strategicPillars} />
        <AmICredibleFeature data={data.spotlightFeature} />
        <TechSpectrum data={data.techSpectrum} />
      </main>
      <Footer data={data.footer} />
    </div>
  );
};

export function App() {
  return (
    <DataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="*" element={<MainContent />} />
        </Routes>
      </Router>
    </DataProvider>
  );
}

export default App;
