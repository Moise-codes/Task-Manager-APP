import { Routes, Route } from 'react-router-dom';
import Home     from '../pages/Home';
import AddTask  from '../pages/AddTask';
import EditTask from '../pages/EditTask';
import NotFound from '../pages/NotFound';

const AppRoutes = () => (
  <Routes>
    <Route path="/"        element={<Home />}     />
    <Route path="/add"     element={<AddTask />}  />
    <Route path="/edit/:id" element={<EditTask />} />
    <Route path="*"        element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
