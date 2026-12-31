const A=[];export const initializeApp=(c,n='[DEFAULT]')=>{const a={name:n,options:c};A.push(a);return a;};export const getApps=()=>A;export const getApp=n=>A.find(a=>a.name===(n||'[DEFAULT]'));
