import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import GridExample from '@/pages/GridExample';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="grid" element={<GridExample />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;

