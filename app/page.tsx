"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {

  const colleges = [
    {
      id: 1,
      name: "KL University",
      location: "Vijayawada",
      fees: "2 Lakhs",
      rating: 4.2,
      description: "Good placements and infrastructure",
    },

    {
      id: 2,
      name: "VIT",
      location: "Vellore",
      fees: "3 Lakhs",
      rating: 4.5,
      description: "Top private university with strong academics",
    },

    {
      id: 3,
      name: "SRM University",
      location: "Chennai",
      fees: "2.5 Lakhs",
      rating: 4.3,
      description: "Excellent campus and placement opportunities",
    },

    {
      id: 4,
      name: "Andhra Loyola College",
      location: "Vijayawada",
      fees: "80,000",
      rating: 4.0,
      description: "Famous degree college with good faculty",
    },

    {
      id: 5,
      name: "SRKR Engineering College",
      location: "Bhimavaram",
      fees: "1 Lakh",
      rating: 4.1,
      description: "Strong engineering academics and placements",
    },

    {
      id: 6,
      name: "Seshadri Rao Gudlavalleru Engineering College",
      location: "Gudlavalleru",
      fees: "90,000",
      rating: 4.0,
      description: "Well known engineering college in Andhra Pradesh",
    },

    {
      id: 7,
      name: "Andhra University",
      location: "Visakhapatnam",
      fees: "70,000",
      rating: 4.4,
      description: "Top government university in Andhra Pradesh",
    },

    {
      id: 8,
      name: "JNTU Kakinada",
      location: "Kakinada",
      fees: "85,000",
      rating: 4.2,
      description: "Popular engineering university with good placements",
    },

    {
      id: 9,
      name: "NRI Institute of Technology",
      location: "Guntur",
      fees: "95,000",
      rating: 4.0,
      description: "Growing engineering college with modern campus",
    },

    {
      id: 10,
      name: "RVR & JC College of Engineering",
      location: "Guntur",
      fees: "1.1 Lakhs",
      rating: 4.3,
      description: "Highly reputed engineering college in AP",
    },
  ];

  const [search, setSearch] = useState("");

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(search.toLowerCase()) ||
    college.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold text-blue-600">
        College Discovery Platform
      </h1>

      <p className="mt-4 text-lg">
        Search and compare colleges easily
      </p>

      <input
        type="text"
        placeholder="Search by college or location..."
        className="border p-3 mt-6 w-full rounded-lg bg-white"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredColleges.length === 0 ? (

        <div className="mt-10 bg-white p-6 rounded-lg shadow">

          <h2 className="text-2xl font-semibold text-red-500">
            No colleges found
          </h2>

          <p className="mt-2 text-gray-600">
            Try searching with another college name or location.
          </p>

        </div>

      ) : (

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">

          {filteredColleges.map((college) => (

            <div
              key={college.id}
              className="bg-white border p-5 rounded-xl shadow"
            >

              <h2 className="text-2xl font-semibold text-blue-700">
                {college.name}
              </h2>

              <p className="mt-2">
                📍 {college.location}
              </p>

              <p>
                💰 Fees: {college.fees}
              </p>

              <p>
                ⭐ Rating: {college.rating}
              </p>

              <p className="mt-3 text-gray-600">
                {college.description}
              </p>

              <div className="flex gap-3 mt-5">

                <Link href={`/college/${college.id}`}>
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
                    View Details
                  </button>
                </Link>

                <Link href="/compare">
                  <button className="bg-green-500 text-white px-4 py-2 rounded-lg">
                    Compare
                  </button>
                </Link>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}