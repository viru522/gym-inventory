import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import Members from "./pages/Members"
import Billing from "./pages/Billing"

export default function App() {
  return (
    <BrowserRouter>
      <div
        className="min-h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/bg-gym.jpg')" }}
      >
        <Navbar />
        <div className="bg-white/80 backdrop-blur-sm min-h-screen">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/members" element={<Members />} />
            <Route path="/billing" element={<Billing />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}