import { useToast } from './hooks/useToast';
import UsersPage from './pages/UsersPage';
import ToastContainer from './components/Toast';

function App() {
  const toast = useToast();

  return (
    <>
      <UsersPage onToast={toast} />
      <ToastContainer toasts={toast.toasts} onRemove={toast.removeToast} />
    </>
  );
}

export default App;
