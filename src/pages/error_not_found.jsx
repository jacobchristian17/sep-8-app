
import NotFoundImage from "../assets/404notfound.jpg"

export default function ErrorNotFound() {
    return (
        <div className="page-container fill-page">
            <img className="error-img" alt="404 not found error image" src={NotFoundImage}/>
        </div>
    )
}