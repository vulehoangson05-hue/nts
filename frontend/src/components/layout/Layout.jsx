import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({ currentPage, onNavigate, children }) {
  return (
    <div className="flex h-screen">
      <Sidebar currentPage={currentPage} onNavigate={onNavigate} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}
