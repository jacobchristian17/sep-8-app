import { createContext, useContext, useEffect, useState } from "react";
import { APIContext } from "./APIContext";


export const AuthContext = createContext({});

export function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState("");
    const { toggleLoading } = useContext(APIContext);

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