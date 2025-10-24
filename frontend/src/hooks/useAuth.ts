import { useEffect, useState } from 'react';

 export default function useAuth() {
   const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));

   useEffect(() => {
     const storedToken = localStorage.getItem('token');
     setToken(storedToken);
   }, []);

   const login = (jwt: string) => {
     localStorage.setItem('token', jwt);
     setToken(jwt);
   };

   const logout = () => {
     localStorage.removeItem('token');
     setToken(null);
   };

   return { token, login, logout };
 }