import Progress from "../components/Progress";
import SkillAssessment from "../components/SkillAssessment";
import Training from "../components/Training";
import { useAppDispatch } from "../store/hooks";
import { fetchAssessmentScores } from "../store/slices/trainingSlice";
import { useEffect } from "react";

export const HomePage = () => {
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(fetchAssessmentScores());
    },[dispatch])
    return (
        <div className="bg-darkest">
            <SkillAssessment />
            <Progress />
            <Training />
      
        </div>
    )
}
