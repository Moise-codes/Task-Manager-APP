import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar    from './components/Navbar';
import AppRoutes from './routes/AppRoutes';

const App = () => (
  <BrowserRouter>
    <Navbar />
    <AppRoutes />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.9rem',
          borderRadius: '10px',
          padding: '12px 18px',
        },
        success: {
          iconTheme: { primary: '#3B31D1', secondary: '#fff' },
        },
      }}
    />
  </BrowserRouter>
);

export default App;
