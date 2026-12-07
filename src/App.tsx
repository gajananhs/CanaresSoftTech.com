import { Route, Routes } from 'react-router';
import { SiteLayout } from './layouts/SiteLayout';
import { routeTable } from './routes';

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        {routeTable.map(({ path, page: Page }) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
      </Route>
    </Routes>
  );
}
