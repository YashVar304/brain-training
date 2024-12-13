import { useNavigate } from "react-router-dom"
import CareerPath from "../components/CarrerPath";
import Progress from "../components/Progress";
import SkillAssessment from "../components/SkillAssessment";
import Training from "../components/Training";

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
        <div>
      <SkillAssessment />
      <CareerPath />
      <Training />
      <Progress />
        </div>
    )
}
