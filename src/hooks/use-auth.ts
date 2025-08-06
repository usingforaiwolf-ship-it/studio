
'use client';

import { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';
import type { User } from 'firebase/auth';

interface AuthState {
  user: User | null | undefined;
  loading: boolean;
  isAdmin: boolean;
  claims: any;
}

const ADMIN_EMAIL = 'admin@example.com';

export function useAuth(): AuthState {
  const [user, loading] = useAuthState(auth);
  const [isAdmin, setIsAdmin] = useState(false);
  const [claims, setClaims] = useState<any>(null);

  useEffect(() => {
    if (user) {
      user.getIdTokenResult().then((idTokenResult) => {
        setClaims(idTokenResult.claims);
        // Check for custom claim OR fallback to hardcoded email
        if (idTokenResult.claims.admin) {
          setIsAdmin(true);
        } else if (user.email === ADMIN_EMAIL) {
            setIsAdmin(true);
        } else {
            setIsAdmin(false);
        }
      });
    } else {
      setIsAdmin(false);
      setClaims(null);
    }
  }, [user]);

  return { user, loading, isAdmin, claims };
}
