export default function Training() {
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Training Recommendations</h1>
                    <p className="text-gray-600">Personalized learning paths to achieve your career goals</p>
                </div>

                {/* Priority Skills */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Priority Skills to Develop</h2>
                    <div className="grid md:grid-cols-3 gap-4">
                        {/* Strategic Planning */}
                        <div className="p-4 border rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-medium text-gray-900">Strategic Planning</h3>
                                <span className="text-xs text-purple-600 font-medium">High Priority</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Current Level: Intermediate</p>
                            <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                                Start Training
                            </button>
                        </div>

                        {/* Leadership */}
                        <div className="p-4 border rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-medium text-gray-900">Leadership</h3>
                                <span className="text-xs text-orange-600 font-medium">Medium Priority</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Current Level: Basic</p>
                            <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                                Start Training
                            </button>
                        </div>

                        {/* Technical Architecture */}
                        <div className="p-4 border rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-medium text-gray-900">Technical Architecture</h3>
                                <span className="text-xs text-blue-600 font-medium">Low Priority</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-4">Current Level: Advanced</p>
                            <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                                Start Training
                            </button>
                        </div>
                    </div>
                </div>

                {/* Recommended Courses */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Recommended Courses</h2>
                    <div className="space-y-4">
                        {/* Strategic Management Course */}
                        <div className="border rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-medium text-gray-900">Strategic Management Fundamentals</h3>
                                    <p className="text-sm text-gray-600">Learn essential strategy planning and management skills</p>
                                </div>
                                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                                    Enroll Now
                                </button>
                            </div>
                            <div className="flex items-center gap-4 mt-4">
                                <span className="flex items-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    8 hours
                                </span>
                                <span className="flex items-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Video Lessons
                                </span>
                                <span className="flex items-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Certificate
                                </span>
                            </div>
                        </div>

                        {/* Leadership Course */}
                        <div className="border rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-medium text-gray-900">Leadership & Team Management</h3>
                                    <p className="text-sm text-gray-600">Develop effective leadership and team management skills</p>
                                </div>
                                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                                    Enroll Now
                                </button>
                            </div>
                            <div className="flex items-center gap-4 mt-4">
                                <span className="flex items-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    12 hours
                                </span>
                                <span className="flex items-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    Interactive Lessons
                                </span>
                                <span className="flex items-center text-sm text-gray-500">
                                    <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Certificate
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Skill-Building Games */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">CogniFit Skill-Building Games</h2>
                        <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                            View All Games
                        </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="border rounded-lg p-4">
                            <div className="flex gap-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-lg"></div>
                                <div className="flex-1">
                                    <h3 className="font-medium text-gray-900">Strategic Thinking Challenge</h3>
                                    <p className="text-sm text-gray-600 mb-2">Improve decision making and planning skills</p>
                                    <p className="text-sm text-gray-500">15 min daily</p>
                                </div>
                                <button className="text-purple-600 hover:text-purple-700">
                                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        <div className="border rounded-lg p-4">
                            <div className="flex gap-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-lg"></div>
                                <div className="flex-1">
                                    <h3 className="font-medium text-gray-900">Team Coordination Simulator</h3>
                                    <p className="text-sm text-gray-600 mb-2">Enhance team management capabilities</p>
                                    <p className="text-sm text-gray-500">15 min daily</p>
                                </div>
                                <button className="text-purple-600 hover:text-purple-700">
                                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Weekly Schedule */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Weekly Learning Schedule</h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between py-2">
                            <div className="flex items-center gap-4">
                                <span className="w-12 text-sm font-medium text-gray-600">Mon</span>
                                <div>
                                    <h3 className="font-medium text-gray-900">Strategic Management Course</h3>
                                    <p className="text-sm text-gray-600">Module 1: Introduction</p>
                                </div>
                            </div>
                            <span className="text-sm text-gray-600">45 min</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <div className="flex items-center gap-4">
                                <span className="w-12 text-sm font-medium text-gray-600">Wed</span>
                                <div>
                                    <h3 className="font-medium text-gray-900">Leadership Training</h3>
                                    <p className="text-sm text-gray-600">Team Building Workshop</p>
                                </div>
                            </div>
                            <span className="text-sm text-gray-600">60 min</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <div className="flex items-center gap-4">
                                <span className="w-12 text-sm font-medium text-gray-600">Fri</span>
                                <div>
                                    <h3 className="font-medium text-gray-900">Skill Games Session</h3>
                                    <p className="text-sm text-gray-600">Strategic Thinking Challenge</p>
                                </div>
                            </div>
                            <span className="text-sm text-gray-600">20 min</span>
                        </div>
                    </div>
                    <div className="flex justify-end gap-4 mt-6">
                        <button className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors">
                            Customize Schedule
                        </button>
                        <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                            Start Learning
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

