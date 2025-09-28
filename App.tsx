import React, { useState, useCallback } from 'react';
import { User, Role, Audit, Area } from './types';
import { USERS, AREAS, CHECKLISTS, INITIAL_AUDITS } from './constants';
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import ManagerHomeScreen from './components/ManagerHomeScreen';
import AuditListScreen from './components/AuditListScreen';
import AuditFormScreen from './components/AuditFormScreen';
import ReportDetailScreen from './components/ReportDetailScreen';

type Screen = 'login' | 'manager_home' | 'audit_list' | 'audit_form' | 'audit_detail';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [audits, setAudits] = useState<Audit[]>(INITIAL_AUDITS);
  const [activeScreen, setActiveScreen] = useState<Screen>('login');
  const [selectedArea, setSelectedArea] = useState<Area | null>(null);
  const [selectedAudit, setSelectedAudit] = useState<Audit | null>(null);

  const handleLogin = useCallback((username: string) => {
    const user = USERS.find(u => u.username === username);
    if (user) {
      setCurrentUser(user);
      setActiveScreen(user.role === Role.Manager ? 'manager_home' : 'audit_list');
    } else {
      alert('Tên đăng nhập không hợp lệ');
    }
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setActiveScreen('login');
    setSelectedArea(null);
    setSelectedAudit(null);
  }, []);

  const handleStartAudit = useCallback((area: Area) => {
    setSelectedArea(area);
    setActiveScreen('audit_form');
  }, []);

  const handleCancelAudit = useCallback(() => {
    setSelectedArea(null);
    setActiveScreen('audit_list');
  }, []);

  const handleSubmitAudit = useCallback((completedAudit: Audit) => {
    setAudits(prevAudits => [completedAudit, ...prevAudits]);
    setSelectedArea(null);
    setActiveScreen('audit_list');
    alert('Đã nộp bài đánh giá thành công!');
  }, []);
  
  const handleViewAuditDetail = useCallback((audit: Audit) => {
    setSelectedAudit(audit);
    setActiveScreen('audit_detail');
  }, []);

  const handleBackFromDetail = useCallback(() => {
    setSelectedAudit(null);
    setActiveScreen('manager_home');
  }, []);

  const renderContent = () => {
    if (!currentUser) {
      return <LoginScreen onLogin={handleLogin} />;
    }

    switch (activeScreen) {
      case 'manager_home':
        return <ManagerHomeScreen audits={audits} areas={AREAS} onViewAuditDetail={handleViewAuditDetail} />;
      case 'audit_detail':
        if (selectedAudit) {
          return <ReportDetailScreen audit={selectedAudit} onBack={handleBackFromDetail} />;
        }
        // Fallback an toàn
        setActiveScreen('manager_home'); 
        return null;
      case 'audit_list':
        return <AuditListScreen areas={AREAS} onStartAudit={handleStartAudit} />;
      case 'audit_form':
        if (selectedArea) {
          const checklist = CHECKLISTS[selectedArea.id];
          return <AuditFormScreen 
                    area={selectedArea} 
                    checklistData={checklist} 
                    assessor={currentUser}
                    onSubmit={handleSubmitAudit} 
                    onCancel={handleCancelAudit}
                  />;
        }
         // Fallback an toàn
        setActiveScreen('audit_list');
        return null;
      default:
        return <LoginScreen onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {currentUser && <Header user={currentUser} onLogout={handleLogout} />}
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;