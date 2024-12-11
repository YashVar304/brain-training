import { Route, Routes } from "react-router-dom"
import { CognitiveTraining } from "../pages/CognitiveTraining"
import { ActivityView } from "../pages/ActivityView"
import { ResultsView } from "../pages/ResultsView"

export const AllRoutes = ()=>{
    return (
        <Routes>
        <Route path="/" element={<div className="text-lightest">Home Page</div>} />
            <Route path="/cognitive-training" element={<CognitiveTraining />} />
            <Route path="/activity/play" element={<ActivityView />} />
            <Route path="/activity/session/results" element={<ResultsView/>}/>
        </Routes>
    )
}