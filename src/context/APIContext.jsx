import { createContext, useContext, useEffect, useState } from "react";


export const APIContext = createContext({});

export function APIProvider({ children }) {
    const [APIVersion, setAPIVersion] = useState("");
    const [isLoading, setIsLoading] = useState(false); //default false


    useEffect(() => {
        if (!APIVersion) getAndSetToken();
    }, [])

    async function getAndSetToken() {
        const response = await fetch("http://localhost:3001/api/version ");
        const data = await response.json();
        setAPIVersion(data.version)
    }

    function toggleLoading() {
        setIsLoading(prev => !prev);
    }

    const context = {
        APIVersion,
        isLoading,
        toggleLoading
    }

    return (
        <APIContext.Provider value={context}>
            {children}
        </APIContext.Provider>
    )
}

export function useAPIContext() {
    const context = useContext(APIContext);
    return context;
}