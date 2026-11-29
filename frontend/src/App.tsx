import { useState } from 'react';
import { DashboardPage } from './pages/DashboardPage';
import { CareerDiscoveryPage } from './pages/CareerDiscoveryPage';
import { SAMPLE_STUDENT } from './data/mockData';
import { StudentProfile } from './types/dashboard';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<'dashboard' | 'career-discovery' | string>('dashboard');
  const [student, setStudent] = useState<StudentProfile>(SAMPLE_STUDENT);

  const handleNavigate = (route: string) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateTargetCareer = (careerTitle: string, careerDescription?: string) => {
    setStudent((prev) => ({
      ...prev,
      targetCareer: careerTitle,
      careerDescription: careerDescription || prev.careerDescription,
    }));
  };

  // Render appropriate view based on route
  if (currentRoute === 'career-discovery') {
    return (
      <CareerDiscoveryPage
        student={student}
        onNavigate={handleNavigate}
        onUpdateTargetCareer={handleUpdateTargetCareer}
      />
    );
  }

  // Fallback to Dashboard for 'dashboard' or un-implemented subroutes
  return (
    <DashboardPage
      student={student}
      onNavigate={handleNavigate}
    />
  );
}
