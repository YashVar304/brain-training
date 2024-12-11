import { useNavigate } from "react-router-dom"
export const HomePage = () => {
    const navigate = useNavigate();
    async function fetchData() {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/`, {
            method:'GET'
        })
        const data = await response.json();
        console.log(data);
    }
    return (
        <div className="text-lightest">
            <button className="text-white" onClick={() => navigate('/activity/session/results')}>Go to </button>
            <button className="text-red" onClick={fetchData}>Fetch</button>
        </div>
    )
}
