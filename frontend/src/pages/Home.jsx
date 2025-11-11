
import React from 'react'

export default function Home() {
    return (
        <div className="bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-700 text-white py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-6xl font-bold mb-6">Browse Amazing Prducts</h1>
                <p className="text-2xl text-indigo-100 mb-8">The modern Store for Geeks</p>
                <div className="flex gap-4">
                    <button className="bg-white text-indigo-700 px-8 py-3 rounded-lg hover:bg-indigo-50 transition font-semibold shadow-xl">
                        Get Started
                    </button>
                    <button className="bg-indigo-800 text-white px-8 py-3 rounded-lg hover:bg-indigo-900 transition font-semibold border border-indigo-400">
                        Learn More
                    </button>
                </div>
            </div>
        </div>
    )
}