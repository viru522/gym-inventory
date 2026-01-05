import { useNavigate } from "react-router-dom"

export default function Card({ title, desc, count, path }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => path && navigate(path)}
      className="relative bg-white p-6 rounded-xl shadow hover:shadow-md transition cursor-pointer"
    >
      <span className="absolute top-3 right-3 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
        {count}
      </span>
      <h2 className="text-red-600 font-semibold text-lg mb-1">{title}</h2>
      <p className="text-gray-500 text-sm">{desc}</p>
    </div>
  )
}