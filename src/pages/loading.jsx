import { useContext } from "react"
import { APIContext } from "../context/APIContext"

export default function LoadingIndicator() {
    const { isLoading } = useContext(APIContext);
    return isLoading ?
        <div className="page-container fill-page loading-indicator">
            <div className="loading-spinner">
            </div>
        </div>
        : <></>
}