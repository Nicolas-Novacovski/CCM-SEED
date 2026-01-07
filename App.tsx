
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { SchoolList } from './pages/SchoolList';
import { ClassList } from './pages/ClassList';
import { StudentList } from './pages/StudentList';
import { AdminTools } from './pages/AdminTools';
import { FOModal } from './components/FOModal';
import { ReportModal } from './components/ReportModal';
import { UserModal } from './components/UserModal';
import { ViewState, Classroom, UserRole, FO, Student, School, User } from './types';
import { MOCK_STUDENTS, MOCK_SCHOOLS, MOCK_USERS } from './constants';

export default function App() {
  const [role, setRole] = useState<UserRole>(UserRole.ADMIN);
  // Simulating logged in user's school (for MEIV/Diretiva)
  const userSchoolId = 'SCH01'; 
  // Simulating logged in user's NRE (for NRE role)
  const userNre = 'Curitiba';

  const [currentView, setCurrentView] = useState<ViewState>('SCHOOLS');
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [selectedClass, setSelectedClass] = useState<Classroom | null>(null);
  
  // Modals
  const [isFOModalOpen, setIsFOModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  
  // Data State
  const [currentTrimester, setCurrentTrimester] = useState<string>('2º');
  const isGracePeriod = currentTrimester === '1º'; 
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  const [targetStudentIds, setTargetStudentIds] = useState<string[]>([]);

  // Navigation Logic
  // Reset view when role changes to simulate login
  useEffect(() => {
    if (role === UserRole.ADMIN || role === UserRole.NRE) {
      setCurrentView('SCHOOLS');
      setSelectedSchool(null);
      setSelectedClass(null);
    } else {
      // MEIV/Diretiva start directly at their assigned school's classes
      const mySchool = MOCK_SCHOOLS.find(s => s.id === userSchoolId);
      // Ensure selectedSchool is set so ClassList can filter correctly
      setSelectedSchool(mySchool || null); 
      setCurrentView('CLASSES');
      setSelectedClass(null);
    }
  }, [role]);

  // Handlers
  const handleSelectSchool = (school: School) => {
    setSelectedSchool(school);
    setCurrentView('CLASSES');
  };

  const handleBackToSchools = () => {
    setSelectedSchool(null);
    setCurrentView('SCHOOLS');
  };

  const handleSelectClass = (cls: Classroom) => {
    setSelectedClass(cls);
    setCurrentView('STUDENTS');
  };

  const handleBackToClasses = () => {
    setSelectedClass(null);
    setCurrentView('CLASSES');
  };

  // User Management
  const handleOpenAddUser = () => {
    setEditingUser(null);
    setIsUserModalOpen(true);
  };

  const handleOpenEditUser = (user: User) => {
    setEditingUser(user);
    setIsUserModalOpen(true);
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este usuário?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  const handleSaveUser = (userData: Omit<User, 'id' | 'status'>) => {
    if (editingUser) {
      // Edit Mode
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...userData } : u));
    } else {
      // Create Mode
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        status: 'ATIVO',
        ...userData
      };
      setUsers([...users, newUser]);
    }
    setIsUserModalOpen(false);
    setEditingUser(null);
  };

  // FO Logic
  const handleOpenFOModal = (studentIds: string[]) => {
    setTargetStudentIds(studentIds);
    setIsFOModalOpen(true);
  };

  const handleConfirmFO = (fos: FO[], notify: boolean) => {
    const timestamp = new Date().toISOString();
    
    setStudents(prevStudents => prevStudents.map(student => {
      if (targetStudentIds.includes(student.id)) {
        const newHistoryEntries = fos.map(fo => ({
          id: Math.random().toString(36).substr(2, 9),
          foId: fo.id,
          date: timestamp,
          trimester: currentTrimester,
          assignedBy: role === UserRole.MEIV ? 'MEIV' : (role === UserRole.DIRETIVA ? 'Equipe Diretiva' : 'Admin'),
          description: fo.description,
          points: fo.points
        }));
        
        return {
          ...student,
          history: [...student.history, ...newHistoryEntries]
        };
      }
      return student;
    }));

    setIsFOModalOpen(false);
    setTargetStudentIds([]);
  };

  // History Management Logic (Delete/Edit)
  const handleDeleteFO = (studentId: string, historyId: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id !== studentId) return s;
      return {
        ...s,
        history: s.history.filter(h => h.id !== historyId)
      };
    }));
  };

  const handleBulkDeleteFO = (itemsToDelete: {studentId: string, historyId: string}[]) => {
    setStudents(prev => prev.map(s => {
      // Check if this student has items to delete
      const itemsForThisStudent = itemsToDelete.filter(item => item.studentId === s.id);
      if (itemsForThisStudent.length === 0) return s;
      
      const idsToDelete = itemsForThisStudent.map(i => i.historyId);
      return {
        ...s,
        history: s.history.filter(h => !idsToDelete.includes(h.id))
      };
    }));
  };

  const handleEditFO = (studentId: string, historyId: string, newFoId: number, newDescription: string, newPoints: number) => {
      setStudents(prev => prev.map(s => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          history: s.history.map(h => {
             if (h.id === historyId) {
               return { ...h, foId: newFoId, description: newDescription, points: newPoints };
             }
             return h;
          })
        };
      }));
  };

  const handleBulkEditFO = (items: {studentId: string, historyId: string}[], newFoId: number, newDescription: string, newPoints: number) => {
    setStudents(prev => prev.map(s => {
      const itemsToEditForStudent = items.filter(i => i.studentId === s.id).map(i => i.historyId);
      if (itemsToEditForStudent.length === 0) return s;

      return {
        ...s,
        history: s.history.map(h => {
          if (itemsToEditForStudent.includes(h.id)) {
             return { ...h, foId: newFoId, description: newDescription, points: newPoints };
          }
          return h;
        })
      };
    }));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'SCHOOLS':
        return <SchoolList onSelectSchool={handleSelectSchool} userRole={role} userNre={userNre} />;
      case 'CLASSES':
        return (
          <ClassList 
            onSelectClass={handleSelectClass} 
            selectedSchool={selectedSchool}
            // Only show back button if Admin or NRE (who navigate hierarchy)
            onBackToSchools={(role === UserRole.ADMIN || role === UserRole.NRE) ? handleBackToSchools : undefined}
          />
        );
      case 'STUDENTS':
        return selectedClass ? (
          <StudentList 
            selectedClass={selectedClass} 
            allStudents={students} 
            currentTrimester={currentTrimester} 
            onBack={handleBackToClasses} 
            onAddFO={(ids) => handleOpenFOModal(ids)}
            onOpenReport={() => setIsReportModalOpen(true)}
            readOnly={role === UserRole.NRE}
            onDeleteFO={handleDeleteFO}
            onBulkDeleteFO={handleBulkDeleteFO}
            onEditFO={handleEditFO}
            onBulkEditFO={handleBulkEditFO}
          />
        ) : null;
      case 'ADMIN_MEIVS':
        return (
          <AdminTools 
            type="MEIVS" 
            users={users} 
            onOpenUserModal={handleOpenAddUser}
            onEditUser={handleOpenEditUser}
            onDeleteUser={handleDeleteUser}
            currentUserRole={role}
            currentSchoolId={userSchoolId}
          />
        );
      case 'ADMIN_TRIMESTER':
        return (
           <AdminTools 
             type="TRIMESTER" 
             users={users} 
             onOpenUserModal={handleOpenAddUser}
             // Edit/Delete not used in Trimester view but required by props
             onEditUser={() => {}} 
             onDeleteUser={() => {}}
             currentUserRole={role}
           />
        );
      default:
        // Fallback
        return <SchoolList onSelectSchool={handleSelectSchool} />;
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      onChangeView={setCurrentView}
      userRole={role}
      onRoleChange={setRole}
      currentTrimester={currentTrimester}
      onChangeTrimester={setCurrentTrimester}
      isGracePeriod={isGracePeriod}
    >
      {renderContent()}
      
      <FOModal 
        isOpen={isFOModalOpen}
        onClose={() => setIsFOModalOpen(false)}
        selectedStudentCount={targetStudentIds.length}
        onConfirm={handleConfirmFO}
      />
      
      <ReportModal 
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        classroom={selectedClass}
        students={selectedClass ? students.filter(s => s.turmaId === selectedClass.id) : []}
      />

      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => {
          setIsUserModalOpen(false);
          setEditingUser(null);
        }}
        onConfirm={handleSaveUser}
        currentUserRole={role}
        currentSchoolId={userSchoolId}
        schools={MOCK_SCHOOLS}
        userToEdit={editingUser}
      />
    </Layout>
  );
}
