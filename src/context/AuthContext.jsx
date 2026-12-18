import { createContext,useContext,useEffect,useState } from 'react';
import { authApi,getToken } from '../services/api';
const Ctx=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(null),[loading,setLoading]=useState(!!getToken());
 useEffect(()=>{if(!getToken()){setLoading(false);return;} authApi.me().then(setUser).catch(()=>{localStorage.removeItem('vault_token');localStorage.removeItem('vault_user');}).finally(()=>setLoading(false));},[]);
 const signIn=async(credentials)=>{const data=await authApi.login(credentials);localStorage.setItem('vault_token',data.token);const profile={id:data.id,name:data.name,email:data.email,role:data.role};localStorage.setItem('vault_user',JSON.stringify(profile));setUser(profile);return profile;};
 const signUp=async(values)=>{const data=await authApi.register(values);localStorage.setItem('vault_token',data.token);const profile={id:data.id,name:data.name,email:data.email,role:data.role};localStorage.setItem('vault_user',JSON.stringify(profile));setUser(profile);return profile;};
 const signOut=()=>{localStorage.removeItem('vault_token');localStorage.removeItem('vault_user');setUser(null);};
 return <Ctx.Provider value={{user,loading,signIn,signUp,signOut}}>{children}</Ctx.Provider>; }
export const useAuth=()=>useContext(Ctx);