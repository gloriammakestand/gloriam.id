import { initializeApp } from "./stub/app.js";
import * as A from "./stub/auth.js";
import * as F from "./stub/firestore.js";
import { firebaseConfig } from "./jurnal-firebase-config.js";

export const configured = !String(firebaseConfig.apiKey).startsWith("PASTE");
export const app = initializeApp(firebaseConfig, "jurnalAdmin");
export const auth = A.getAuth(app);
export const db = F.getFirestore(app);
export { A, F };
