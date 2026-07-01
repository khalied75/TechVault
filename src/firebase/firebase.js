import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, OAuthProvider } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyB74vGtlucUDhPTWR0QCqHNoy_ULSiWwPg',
  authDomain: 'techvault-b4999.firebaseapp.com',
  projectId: 'techvault-b4999',
  storageBucket: 'techvault-b4999.firebasestorage.app',
  messagingSenderId: '386775078522',
  appId: '1:386775078522:web:53795c17d8e6206b5b0dc3',
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider()
const appleProvider = new OAuthProvider('apple.com')

export { app, auth, googleProvider, appleProvider }
