import { createContext, useContext, useEffect, useState } from "react";
import { useAPIContext } from "./APIContext";


export const AuthContext = createContext({});

export function AuthProvider({ children }) {
    const { toggleLoading } = useAPIContext();
    const [accessToken, setAccessToken] = useState("");

    useEffect(() => {
        if (!accessToken) getAndSetToken();
    }, [])

    async function getAndSetToken() {
        toggleLoading();
        const response = await fetch("http://localhost:3001/api/v1/getAccessToken");
        const data = await response.json();
        setAccessToken(data.access_token)
        toggleLoading();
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