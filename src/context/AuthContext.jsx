import { createContext, useContext, useEffect, useState } from "react";


export const AuthContext = createContext({});

export function AuthProvider({children}) {
    const [accessToken, setAccessToken] = useState("");

    useEffect(() => {
        if (!accessToken) getAndSetToken();
    }, [])

    async function getAndSetToken() {
        const response = await fetch("http://localhost:3001/api/v1/getAccessToken");
        const data = await response.json();
        setAccessToken(data.access_token)
    }

    return (
        <AuthContext.Provider value={accessToken}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuthContext() {
    const context = useContext(AuthContext);
    return context;
}