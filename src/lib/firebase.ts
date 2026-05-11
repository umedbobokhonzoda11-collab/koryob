import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const authenticateWithEmailOnly = async (email: string) => {
  // We use a consistent internal password for this "email-only" flow.
  // In production, one would typically use Email Link (Magic Link) authentication.
  const internalPass = `koriob_magic_${email.split('@')[0]}_992`;
  
  try {
    // Try to login first
    return await signInWithEmailAndPassword(auth, email, internalPass);
  } catch (error: any) {
    // If user doesn't exist, register them automatically
    if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
      return await createUserWithEmailAndPassword(auth, email, internalPass);
    }
    throw error;
  }
};

// Test connection as required by instructions
async function testConnection() {
  try {
    const testDoc = doc(db, 'test', 'connection');
    await getDocFromServer(testDoc);
    console.log("Firestore connection successful.");
  } catch (error: any) {
    if (error?.code === 'permission-denied' || error?.message?.includes('permissions')) {
      console.warn("Firestore reachability confirmed, but access was restricted (this is expected if not explicitly allowed).");
    } else if (error?.code === 'unavailable' || error?.message?.includes('offline')) {
      console.error("Please check your Firebase configuration. The client appears to be offline.");
    } else if (error?.code === 'not-found') {
      console.log("Firestore connection successful (test document not found).");
    } else {
      console.error("Firestore connectivity test error:", error?.message || error);
    }
  }
}
testConnection();
