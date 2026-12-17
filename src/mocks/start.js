let workerPromise;

export function startMockWorker() {
  if (!workerPromise) {
    workerPromise = import('./browser')
      .then(({ worker }) =>
        worker.start({
          onUnhandledFrame: 'bypass',
          serviceWorker: {
            url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
          },
        }),
      )
      .catch((error) => {
        workerPromise = null;
        throw error;
      });
  }

  return workerPromise;
}
