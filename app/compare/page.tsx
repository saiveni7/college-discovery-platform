export default function ComparePage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-blue-600">Compare Colleges</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="border p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold">KL University</h2>
          <p>📍 Location: Vijayawada</p>
          <p>💰 Fees: 2 Lakhs</p>
          <p>⭐ Rating: 4.2</p>
        </div>
        <div className="border p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold">VIT</h2>
          <p>📍 Location: Vellore</p>
          <p>💰 Fees: 3 Lakhs</p>
          <p>⭐ Rating: 4.5</p>
        </div>
      </div>
    </div>
  );
}