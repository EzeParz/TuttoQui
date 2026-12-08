import { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firestore/config.js';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
} from 'firebase/auth';

import { doc, getDoc } from 'firebase/firestore';



//contexto

export const AuthContext = createContext();

//consumer

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth debe utilizarse dentro de AuthProvider'

        );
    }

    return context;
}

//provider

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = (email, password) => {
        return signInWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    const signup = (email, password) => {
        return createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    const logout = () => {
        return signOut(auth);
    };

    useEffect(() => {
        let revision = 0;
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            const currentRevision = ++revision;

            if (!currentUser) {
                setUser(null);
                setLoading(false);
                return;
            }

            setLoading(true);
            setUser(null);

            let rol = 'user';
            let nombre = currentUser.displayName;
            try {
                const userRef = doc(db, 'UsuariosRoles', currentUser.uid);
                const userSnap = await getDoc(userRef);
                nombre = userSnap.data()?.nombre ?? nombre;
                rol = userSnap.data()?.rol ?? 'user';
            } catch (error) {
                console.error('Error al obtener el rol del usuario', error);
            }

            if (currentRevision === revision) {
                setUser({ ...currentUser, rol, nombre });
                setLoading(false);
            }
        });

        return () => {
            revision++;
            unsubscribe();
        };
    }, []);

    const value = {
        user,
        loading,
        login,
        signup,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
};
