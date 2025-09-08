import { useAPIContext } from "../context/APIContext";

export default function LoadingIndicator() {
    const { isLoading } = useAPIContext();
    return isLoading ?
        <div className="page-container fill-page loading-indicator">
            <div className="loading-spinner">
            </div>
        </div>
        : <></>
}