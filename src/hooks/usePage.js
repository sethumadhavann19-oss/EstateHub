import { useEffect, useState } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | EstateHub` : 'EstateHub — Find Your Place. Live Your Dream.';
  }, [title]);
}

// Data is local; this short delay only demonstrates the loading skeletons.
export function useSimulatedLoading(key, ms = 450) {
  const [loadedKey, setLoadedKey] = useState(null);
  useEffect(() => {
    const timer = setTimeout(() => setLoadedKey(key), ms);
    return () => clearTimeout(timer);
  }, [key, ms]);
  return loadedKey !== key;
}
