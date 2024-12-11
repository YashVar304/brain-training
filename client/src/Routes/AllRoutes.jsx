import { Route, Routes } from "react-router-dom"
import { CognitiveTraining } from "../pages/CognitiveTraining"
import { ActivityView } from "../pages/ActivityView"
import { ResultsView } from "../pages/ResultsView"
import { HomePage } from "../pages/Home"

export const AllRoutes = ()=>{
    return (
        <Routes>
            <Route path="/" element={ <HomePage/>} />
        <Route path="/cognitive-training" element={<CognitiveTraining />} />
        <Route path="/activity/play" element={<ActivityView />} />
        <Route path="/activity/session/results" element={<ResultsView/>}/>
        </Routes>
    )
}