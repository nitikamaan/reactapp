// import React, { useState } from 'react'
// import './App.css'

// const App = () => {
//   const [count, setCount] = useState(0)

//   return (
//   <div className="container">
//   <h1>Counter: {count}</h1>
//   <div className="buttons">
//     <button className="increment" onClick={() => setCount(count + 1)}>+</button>
//     <button className="decrement" onClick={() => setCount(count - 1)}>-</button>
//     <button className="reset" onClick={() => setCount(0)}>Reset</button>
//     </div>
//   </div>
//   )
// }


import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [bmi, setBmi] = useState(null)
  const [status, setStatus] = useState('')
  const [advice, setAdvice] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  const calculateBMI = () => {
    if (!weight || !height) return

    const h = height / 100
    const bmiValue = (weight / (h * h)).toFixed(2)
    setBmi(bmiValue)

    let result = ''
    let suggestion = ''

    if (bmiValue < 18.5) {
      result = "Underweight"
      const minWeight = (18.5 * h * h).toFixed(1)
      suggestion = `Gain ${(minWeight - weight).toFixed(1)} kg to reach Normal`
    } 
    else if (bmiValue < 24.9) {
      result = "Normal"
      suggestion = "You're in a healthy range 🎉"
    } 
    else {
      result = bmiValue < 29.9 ? "Overweight" : "Obese"
      const maxWeight = (24.9 * h * h).toFixed(1)
      suggestion = `Lose ${(weight - maxWeight).toFixed(1)} kg to reach Normal`
    }

    setStatus(result)
    setAdvice(suggestion)
  }

  const getColor = () => {
    if (status === "Normal") return "#00e676"
    if (status === "Underweight") return "#ff9800"
    return "#ff5252"
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="card">

        {/* Dark Mode Toggle */}
        <button className="toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>

        <h1>BMI Calculator</h1>

        {/* Inputs */}
        <div className="inputs">
          <input
            type="number"
            placeholder="Weight (kg)"
            onChange={(e) => setWeight(Number(e.target.value))}
          />

          <input
            type="number"
            placeholder="Height (cm)"
            onChange={(e) => setHeight(Number(e.target.value))}
          />
        </div>

        {/* Button */}
        <button className="calc-btn" onClick={calculateBMI}>
          Calculate BMI
        </button>

        {/* Result */}
        {bmi && (
          <div className="result">
            <h2 className="bmi-value">{bmi}</h2>

            <p className="status" style={{ color: getColor() }}>
              {status}
            </p>

            {/* BMI Scale */}
            <div className="scale">
              <div
                className="indicator"
                style={{
                  left: `${Math.min((bmi / 40) * 100, 100)}%`
                }}
              ></div>
            </div>

            <div className="labels">
              <span>Under</span>
              <span>Normal</span>
              <span>Over</span>
            </div>

            {/* Advice */}
            <p className="advice">{advice}</p>
          </div>
        )}

      </div>
    </div>
  )
}

export default App