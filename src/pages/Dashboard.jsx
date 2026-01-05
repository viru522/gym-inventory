import Card from "../components/Card"

export default function Dashboard() {
  const members = JSON.parse(localStorage.getItem("members")) || []
  const bills = JSON.parse(localStorage.getItem("bills")) || []
  const revenue = bills.reduce((s,b)=>s+b.amount,0)

  return (
    <div className="p-12 text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Strength & Fitness Gym
      </h1>
      <p className="text-gray-600 mb-10">
        Admin Panel – Manage Members, Billing, Plans, Trainers, and Equipment
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Dashboard" desc="Overview and quick metrics" count="1" />
        <Card title="Members" desc="Manage member details" count={members.length} path="/members" />
        <Card title="Billing" desc="Manage fees and payments" count={bills.length} path="/billing" />
        <Card title="Revenue" desc="Total gym revenue" count={`₹${revenue}`} />
      </div>

      <p className="text-gray-400 text-sm mt-16">
        © 2026 Strength & Fitness Gym
      </p>
    </div>
  )
}