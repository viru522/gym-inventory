import { useEffect, useState } from "react"

export default function Members() {
  const [members, setMembers] = useState([])
  const [name, setName] = useState("")

  useEffect(() => {
    setMembers(JSON.parse(localStorage.getItem("members")) || [])
  }, [])

  const save = (data) => {
    localStorage.setItem("members", JSON.stringify(data))
    setMembers(data)
  }

  const add = () => {
    if (!name) return
    save([...members, { id: Date.now(), name }])
    setName("")
  }

  const remove = (id) => save(members.filter(m => m.id !== id))

  return (
    <div className="p-12">
      <h1 className="text-xl font-semibold mb-4">Members</h1>
      <div className="flex gap-2 mb-4">
        <input className="border p-2" placeholder="Member name"
          value={name} onChange={e=>setName(e.target.value)} />
        <button onClick={add} className="bg-red-600 text-white px-4 rounded">Add</button>
      </div>

      <ul className="bg-white rounded shadow">
        {members.map(m => (
          <li key={m.id} className="flex justify-between p-3 border-b">
            {m.name}
            <button onClick={()=>remove(m.id)} className="text-red-600">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}