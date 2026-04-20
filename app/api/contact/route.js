export async function POST(req) {
  try {
    const payload = await req.json()

    const { personName: rawName, d, m, y } = payload

    const name =
      typeof rawName === "string" ? rawName.trim() : ""

    const day = Number(d)
    const month = Number(m)
    const year = Number(y)

    const today = new Date()

    // ✅ FIXED validation
    if (!name || !day || !month || !year) {
      return Response.json({
        success: false,
        message: "All fields are required"
      })
    }

    const testDate = new Date(year, month - 1, day)

    if (
      testDate.getFullYear() !== year ||
      testDate.getMonth() !== month - 1 ||
      testDate.getDate() !== day
    ) {
      return Response.json({
        success: false,
        message: "Enter a valid date"
      })
    }

    if (testDate > today) {
      return Response.json({
        success: false,
        message: "Future date not allowed"
      })
    }

    let ageYears = today.getFullYear() - year
    let ageMonths = today.getMonth() + 1 - month
    let ageDays = today.getDate() - day

    if (ageDays < 0) {
      ageMonths--
      const prevMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate()
      ageDays += prevMonth
    }

    if (ageMonths < 0) {
      ageYears--
      ageMonths += 12
    }

    const displayName =
      name.charAt(0).toUpperCase() +
      name.slice(1).toLowerCase()

    // ✅ category
    let category = ""

    if (ageYears < 13) category = "child"
    else if (ageYears < 20) category = "teen"
    else if (ageYears < 60) category = "adult"
    else category = "senior"

    // 🔥 CRITICAL FIX → final return
    return Response.json({
      success: true,
      name: displayName,
      age: {
        years: ageYears,
        months: ageMonths,
        days: ageDays
      },
      category
    })

  } catch {
    return Response.json({
      success: false,
      message: "Invalid request"
    })
  }
}