export default function CareerPath() {
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Path Mapping</h1>
                    <p className="text-gray-600">Discover career opportunities aligned with your skills and goals</p>
                </div>

                {/* Top Career Matches */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Top Career Matches</h2>
                    <div className="space-y-6">
                        {/* Software Development Lead */}
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <h3 className="font-medium text-gray-900">Software Development Lead</h3>
                                <p className="text-sm text-gray-600">Match Score: 92%</p>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Technical Leadership</span>
                                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Project Management</span>
                                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">Architecture</span>
                                </div>
                            </div>
                            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">View Details</button>
                        </div>

                        {/* Technical Product Manager */}
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <h3 className="font-medium text-gray-900">Technical Product Manager</h3>
                                <p className="text-sm text-gray-600">Match Score: 87%</p>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">Product Strategy</span>
                                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Agile Methods</span>
                                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">User Experience</span>
                                </div>
                            </div>
                            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">View Details</button>
                        </div>
                    </div>
                </div>

                {/* Skills Gap Analysis */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Skills Gap Analysis</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Current Skills */}
                        <div>
                            <h3 className="text-sm font-medium text-gray-700 mb-4">Current Skills</h3>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Programming</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full">
                                        <div className="h-2 bg-green-500 rounded-full" style={{ width: '85%' }}></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">System Design</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full">
                                        <div className="h-2 bg-green-500 rounded-full" style={{ width: '75%' }}></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Team Leadership</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full">
                                        <div className="h-2 bg-green-500 rounded-full" style={{ width: '65%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Skills to Develop */}
                        <div>
                            <h3 className="text-sm font-medium text-gray-700 mb-4">Skills to Develop</h3>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Strategic Planning</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full">
                                        <div className="h-2 bg-orange-500 rounded-full" style={{ width: '45%' }}></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Stakeholder Management</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full">
                                        <div className="h-2 bg-orange-500 rounded-full" style={{ width: '35%' }}></div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Product Vision</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full">
                                        <div className="h-2 bg-orange-500 rounded-full" style={{ width: '30%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Career Progression Path */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Career Progression Path</h2>
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="flex-1 text-right text-sm">
                                <h3 className="font-medium text-gray-900">Senior Developer</h3>
                                <p className="text-gray-500">Current Position</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                                <div className="w-0.5 h-12 bg-gray-200"></div>
                            </div>
                            <div className="flex-1 text-sm text-gray-600">2-3 years experience</div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex-1 text-right text-sm">
                                <h3 className="font-medium text-gray-900">Tech Lead</h3>
                                <p className="text-gray-500">Next Step</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
                                <div className="w-0.5 h-12 bg-gray-200"></div>
                            </div>
                            <div className="flex-1 text-sm text-gray-600">1-2 years transition</div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex-1 text-right text-sm">
                                <h3 className="font-medium text-gray-900">Engineering Manager</h3>
                                <p className="text-gray-500">Future Goal</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
                            </div>
                            <div className="flex-1 text-sm text-gray-600">2-3 years transition</div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex justify-end gap-4">
                    <button className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors">
                        Download Career Map
                    </button>
                    <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                        Start Skill Development
                    </button>
                </div>
            </div>
        </div>
    )
}

