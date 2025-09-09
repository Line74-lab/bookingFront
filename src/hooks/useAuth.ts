'use client';

import { useAuth } from '@/context/AuthContext';
import { isAdmin } from '@/lib/auth';

export const useAuthHook = () => {
  const auth = useAuth();
  
  return {
    ...auth,
    isAdmin: isAdmin(auth.user),
  };
};