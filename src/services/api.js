const BASE = (import.meta.env.VITE_API_BASE_URL || 'https://document-access-control-system-backend-p9zy.onrender.com').replace(/\/$/, '');
export function getToken(){ return localStorage.getItem('vault_token'); }
export async function api(path, options={}) {
 const headers = new Headers(options.headers || {});
 if (!(options.body instanceof FormData) && options.body && !headers.has('Content-Type')) headers.set('Content-Type','application/json');
 if (getToken()) headers.set('Authorization',`Bearer ${getToken()}`);
 const res = await fetch(`${BASE}${path}`,{...options,headers});
 if (!res.ok) { let message=`Request failed (${res.status})`; try { const data=await res.json(); message=data.message || data.error || message; } catch {} throw new Error(message); }
 if (res.status===204) return null;
 const type=res.headers.get('content-type') || '';
 return type.includes('application/json') ? res.json() : res;
}
export const authApi={login:(body)=>api('/api/auth/login',{method:'POST',body:JSON.stringify(body)}),register:(body)=>api('/api/auth/register',{method:'POST',body:JSON.stringify(body)}),me:()=>api('/api/auth/me')};
export const documentApi={list:()=>api('/api/documents'),upload:(form)=>api('/api/documents',{method:'POST',body:form}),request:(id)=>api(`/api/documents/${id}/access-request`,{method:'POST'}),update:(id,body)=>api(`/api/documents/${id}`,{method:'PUT',body:JSON.stringify(body)}),remove:(id)=>api(`/api/documents/${id}`,{method:'DELETE'}),download:(id)=>api(`/api/documents/${id}/download`)};
export const requestApi={mine:()=>api('/api/access-requests/my'),all:(status='')=>api(`/api/access-requests${status?`?status=${status}`:''}`),approve:(id)=>api(`/api/access-requests/${id}/approve`,{method:'PUT'}),reject:(id)=>api(`/api/access-requests/${id}/reject`,{method:'PUT'})};