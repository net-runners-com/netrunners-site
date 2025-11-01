import { lazy, Suspense } from 'react';

const BackgroundScene = lazy(() => import('./BackgroundScene').then(module => ({
  default: module.BackgroundScene
})));

export const BackgroundSceneLazy = () => {
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-bg-light dark:bg-bg-dark z-0" />}>
      <BackgroundScene />
    </Suspense>
  );
};

