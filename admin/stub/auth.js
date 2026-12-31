const U={email:'admin@contoh.id',uid:'u',getIdToken:async()=>'x'};export const getAuth=a=>({app:a,currentUser:U});export const onAuthStateChanged=(a,f)=>{setTimeout(()=>f(U),0);return()=>{}};
export class GoogleAuthProvider{static credentialFromResult(){return{}}}
export const createUserWithEmailAndPassword=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const sendPasswordResetEmail=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const signInWithCredential=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const signInWithEmailAndPassword=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const signInWithPopup=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const signOut=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};