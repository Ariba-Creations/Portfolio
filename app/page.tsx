"use client"
import { useState } from "react"

export default function Page() {
  const [name, setName] = useState("")
  const [day, setDay] = useState("")
  const [month, setMonth] = useState("")
  const [year, setYear] = useState("")

  const [result, setResult] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const sendData = async () => {
    setLoading(true)
    setError("")
    setResult(null)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"   // 🔥 REQUIRED FIX
        },
        body: JSON.stringify({
          personName: name,
          d: day,
          m: month,
          y: year
        })
      })

      const data = await res.json()

      if (!data.success) {
        setError(data.message)
      } else {
        setResult(data)
      }
    } catch (err) {
      setError("Something went wrong")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-8 w-[350px]">

        <h1 className="text-2xl font-bold text-center mb-6 tracking-wide">
          Age Calculator
        </h1>

        {/* Name */}
        <input
          type="text"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-3 px-4 py-3 rounded-xl bg-white/20 placeholder-gray-300 text-white outline-none border border-transparent focus:border-purple-400"
        />

        {/* Date Inputs */}
        <div className="flex gap-2 mt-2 w-full overflow-hidden">
  <input
    type="number"
    placeholder="DD"
    value={day}
    onChange={(e) => setDay(e.target.value)}
    className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white/20 text-white outline-none"
  />
  <input
    type="number"
    placeholder="MM"
    value={month}
    onChange={(e) => setMonth(e.target.value)}
    className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white/20 text-white outline-none"
  />
  <input
    type="number"
    placeholder="YYYY"
    value={year}
    onChange={(e) => setYear(e.target.value)}
    className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white/20 text-white outline-none"
  />
</div>

        {/* Button */}
        <button
          onClick={sendData}
          className="w-full mt-5 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-indigo-500 hover:to-purple-500 font-semibold shadow-lg"
        >
          {loading ? "Calculating..." : "Submit"}
        </button>

        {/* Error */}
        {error && (
          <p className="mt-4 text-red-300 text-center">{error}</p>
        )}

        {/* Result */}
        {result && (
          <div className="mt-5 text-center text-green-300">
            <p className="text-lg font-semibold">{result.name}</p>
            <p>
              Age: {result.age.years} years, {result.age.months} months, {result.age.days} days
            </p>
            <p className="mt-1 italic">Category: {result.category}</p>
          </div>
        )}

      </div>
    </div>
  )
}