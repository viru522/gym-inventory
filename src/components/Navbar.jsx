import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <div className="bg-red-700 text-white px-6 py-3 flex justify-between items-center">
      <div className="font-bold text-lg">Strength & Fitness Gym</div>
      <div className="flex gap-6 text-sm">
        <Link to="/">Dashboard</Link>
        <Link to="/members">Members</Link>
        <Link to="/billing">Billing</Link>
        <span>Plans</span>
        <span>Trainers</span>
        <span>Equipment</span>
        <span>Settings</span>
      </div>
    </div>
  )
}