import { useState } from 'react';
import { allGames,allTrainings } from '../data';
import CardComponent from './CardComponent';
import { useNavigate } from 'react-router-dom';
import { data } from '../onet';
import { abilitiesToSkills} from '../data';
import { useEffect } from 'react';
export default function SkillAssessment() {
    const navigate = useNavigate();
    const trainingToShow = allTrainings.slice(0, 6); // Show only 6 by default
    const gamesToShow = allGames.slice(0, 6); // Show only 6 by default
    const cognitiveSkills = new Set();
    const [trainingSuggested, setTrainingSuggested] = useState([]);
    useEffect(() => {
        const onetToCognifit = () => {
            data[0].abilities.element.forEach((element) =>
                cognitiveSkills.add(abilitiesToSkills[element.name])
            );
        };
    
        const suggestedTraining = () => {
            const suggested = allTrainings.filter((training) =>
                Array.from(cognitiveSkills).every((skill) => training.skills.includes(skill))
            );
            setTrainingSuggested(suggested);
        };
    
        onetToCognifit();
        suggestedTraining();
    }, []);
    
    
    return (
        <div className="min-h-screen bg-gray-50 text-white p-8 bg-[#16181E] bg-[url('/main-banner-bg.png')] ">
            <div className="mx-auto max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold  mb-2">Skills Assessment</h1>
                    <p className="text-gray-600">Let's evaluate your skills and competencies</p>
                </div>

                {/* Assessment Progress */}
                <div className=" rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Your Assessment Progress</h2>
                    <div className="grid grid-cols-3 md:grid-cols-1 gap-6">
                        {/* Technical Skills */}
                        <div className="space-y-2 ">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Technical Skills</span>
                                <span className="text-purple-600">8/10</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '80%' }}></div>
                            </div>
                        </div>
                        {/* Soft Skills */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Soft Skills</span>
                                <span className="text-purple-600">6/10</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '60%' }}></div>
                            </div>
                        </div>
                        {/* Cognitive Skills */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Cognitive Skills</span>
                                <span className="text-purple-600">7/10</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '70%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
                {/*Sugested Training */}
                <div className=" rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Suggested Training</h2>
                    <div className="space-y-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-center justify-center ">
                      {trainingSuggested.map((training) => (
                          <div key={training.key} className="px-2">
                              <div className="rounded-lg transition-transform duration-300 hover:scale-105 ">
                                  <CardComponent
                                      title={training.assets.titles.en}
                                      category="Training"
                                      imageUrl={training.assets.images.scareIconZodiac}
                                      buttonDisplay={true}
                                      navigateTo={`/activity/play?type=TRAINING&key=${training.key}`}
                                  />
                              </div>
                          </div>
                      ))}
                    </div>
                   
                </div>
                {/* Available Assessments */}
                <div className=" rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Available Assessments</h2>
                    <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {gamesToShow.map((game) => (
                            <div key={game.key} className="px-2">
                                <div className="rounded-lg shadow-md p-4 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                                    <CardComponent
                                        title={game.assets.titles.en}
                                        category="Game"
                                        imageUrl={game.assets.images.icon}
                                        buttonDisplay={true}
                                        navigateTo={`/activity/play?type=GAME&key=${game.key}`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* See More Button */}
                    <div className="text-center mt-6">
                        <button
                            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                            onClick={() => navigate('/cognitive-training') }
                        >
                            See More
                        </button>
                    </div>
                </div>
                <div className=" rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Available Trainings</h2>
                    <div className="space-y-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {trainingToShow.map((training) => (
                            <div key={training.key} className="px-2">
                                <div className="rounded-lg shadow-md p-4 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                                    <CardComponent
                                        title={training.assets.titles.en}
                                        category="Training"
                                        imageUrl={training.assets.images.scareIconZodiac}
                                        buttonDisplay={true}
                                        navigateTo={`/activity/play?type=TRAINING&key=${training.key}`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* See More Button */}
                    <div className="text-center mt-6">
                    <button
                            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                            onClick={() => navigate('/cognitive-training') }
                        >
                            See More
                        </button>
                    </div>
                </div>

                {/* Skills Matrix */}
                <div className=" rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Skills Matrix</h2>
                    <div className="space-y-6">
                        {/* Problem Solving */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Problem Solving</span>
                                <span className="text-purple-600">85%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '85%' }}></div>
                            </div>
                        </div>
                        {/* Communication */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Communication</span>
                                <span className="text-purple-600">75%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '75%' }}></div>
                            </div>
                        </div>
                        {/* Leadership */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Leadership</span>
                                <span className="text-purple-600">70%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '70%' }}></div>
                            </div>
                        </div>
                        {/* Adaptability */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Adaptability</span>
                                <span className="text-purple-600">90%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '90%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex justify-end gap-4">
                    <button className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors">
                        Download Report
                    </button>
                    <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                        Continue to Recommendations
                    </button>
                </div>
            </div>
        </div>
    );
}
