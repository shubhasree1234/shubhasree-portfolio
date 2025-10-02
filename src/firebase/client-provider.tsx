'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { initializeFirebase } from '.';
import { FirebaseProvider } from './provider';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';

type FirebaseServices = {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
};

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const [firebase, setFirebase] = useState<FirebaseServices | null>(null);

  useEffect(() => {
    // Initialize Firebase on the client
    try {
        const firebaseServices = initializeFirebase();
        setFirebase(firebaseServices);
    } catch (e) {
        console.error("Failed to initialize Firebase", e);
    }
  }, []);

  if (!firebase) {
    // You can render a loading state here if needed
    // For now, just render children to not block the UI
    return <>{children}</>;
  }

  return (
    <FirebaseProvider {...firebase}>
      <FirebaseErrorListener />
      {children}
    </FirebaseProvider>
  );
}
