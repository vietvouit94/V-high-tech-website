import { useEffect, useState } from 'react';
import Home from '@/pages/Home';
import EducationSolutions from '@/pages/EducationSolutions';

const routes: Record<string, () => React.ReactNode> = {
  '/': () => <Home />,
  '/education-solutions': () => <EducationSolutions />,
};

function getPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [path, setPath] = useState(getPath());

  useEffect(() => {
    const onPop = () => setPath(getPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [path]);

  const render = routes[path];

  if (!render) {
    // Fallback: known route names handled via query, else home
    return <Home />;
  }

  return <>{render()}</>;
}
