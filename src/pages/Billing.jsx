import { useEffect, useState } from "react"

export default function Billing() {
  const [bills, setBills] = useState([])
  const [member, setMember] = useState("")
  const [amount, setAmount] = useState("")

  useEffect(() => {
    setBills(JSON.parse(localStorage.getItem("bills")) || [])
  }, [])

  const save = (data) => {
    localStorage.setItem("bills", JSON.stringify(data))
    setBills(data)
  }

  const add = () => {
    if (!member || !amount) return
    save([...bills, { id: Date.now(), member, amount: +amount }])
    setMember(""); setAmount("")
  }

  return (
    <div className="p-12">
      <h1 className="text-xl font-semibold mb-4">Billing</h1>
      <div className="flex gap-2 mb-4">
        <input className="border p-2" placeholder="Member"
          value={member} onChange={e=>setMember(e.target.value)} />
        <input className="border p-2" placeholder="Amount"
          value={amount} onChange={e=>setAmount(e.target.value)} />
        <button onClick={add} className="bg-red-600 text-white px-4 rounded">Bill</button>
      </div>

      <ul className="bg-white rounded shadow">
        {bills.map(b => (
          <li key={b.id} className="p-3 border-b">
            {b.member} – ₹{b.amount}
          </li>
        ))}
      </ul>
    </div>
  )
}