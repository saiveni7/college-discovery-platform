"use client";

import { useParams } from "next/navigation";

export default function CollegeDetails() {

  const params = useParams();

  const id = Number(params.id);

  const collegeData = [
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
  ];

  const college = collegeData.find(
    (college) => college.id === id
  );

  if (!college) {
    return (
      <div className="p-10">
        <h1 className="text-3xl font-bold text-red-500">
          College Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold text-blue-600">
        College Details
      </h1>

      <div className="mt-6 bg-white border p-6 rounded-xl shadow">

        <h2 className="text-3xl font-semibold text-blue-700">
          {college.name}
        </h2>

        <p className="mt-4">
          📍 Location: {college.location}
        </p>

        <p>
          💰 Fees: {college.fees}
        </p>

        <p>
          ⭐ Rating: {college.rating}
        </p>

        <p className="mt-4 text-gray-700">
          {college.description}
        </p>

      </div>
    </div>
  );
}