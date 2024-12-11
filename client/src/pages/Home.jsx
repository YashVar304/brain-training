import { useNavigate } from "react-router-dom"
export const HomePage = () => {
    const navigate = useNavigate();
    return (
        <div className="text-lightest">
            <button className="text-white" onClick={() => navigate('/activity/session/results')}>Go to </button>
        </div>
    )
}
