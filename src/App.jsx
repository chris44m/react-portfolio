import { Fragment, lazy, Suspense } from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Main from './components/Main';
import { languages, pagePath, sectionPath } from './i18n/routes';
import { ui } from './i18n/ui';

const Resume = lazy(() => import('./components/Resume'));
const CaseStudy = lazy(() => import('./components/CaseStudy'));

const redirects = {
  '/about': sectionPath('es', 'about'),
  '/proyectos': sectionPath('es', 'projects'),
  '/contact': sectionPath('es', 'contact'),
  '/en/projects': sectionPath('en', 'projects'),
};

const loading = (text) => <p className="section">{text}</p>;

function App() {
  return (
      <Routes>
        <Route element={<Layout />}>
          {languages.map((lang) => (
            <Fragment key={lang}>
              <Route path={pagePath(lang, 'home')} element={<Main key={lang} />} />
              <Route path={pagePath(lang, 'case')} element={
                <Suspense fallback={loading(ui[lang].loadingCase)}>
                  <CaseStudy key={lang} />
                </Suspense>
              } />
              <Route path={pagePath(lang, 'cv')} element={
                <Suspense fallback={loading(ui[lang].loadingCv)}>
                  <Resume key={lang} />
                </Suspense>
              } />
            </Fragment>
          ))}
          {Object.entries(redirects).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
        </Route>
      </Routes>
  )
}

export default App;
