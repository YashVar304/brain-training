export default function SkillAssessment() {
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Skills Assessment</h1>
                    <p className="text-gray-600">Let's evaluate your skills and competencies</p>
                </div>

                {/* Assessment Progress */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Your Assessment Progress</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Technical Skills */}
                        <div className="space-y-2">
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

                {/* Available Assessments */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Available Assessments</h2>
                    <div className="space-y-4">
                        {/* Technical Assessment */}
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <h3 className="font-medium text-gray-900">Technical Proficiency Assessment</h3>
                                <p className="text-sm text-gray-600">Evaluate your technical skills and knowledge</p>
                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                    <span className="flex items-center">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        45 minutes
                                    </span>
                                    <span>30 questions</span>
                                </div>
                            </div>
                            <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                                Start
                            </button>
                        </div>

                        {/* Cognitive Assessment */}
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <h3 className="font-medium text-gray-900">Cognitive Abilities Test</h3>
                                <p className="text-sm text-gray-600">Assess problem-solving and analytical thinking</p>
                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                    <span className="flex items-center">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        60 minutes
                                    </span>
                                    <span className="flex items-center">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                        Various exercises
                                    </span>
                                </div>
                            </div>
                            <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg">Coming Soon</span>
                        </div>
                    </div>
                </div>

                {/* Skills Matrix */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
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
    )
}

