import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputNumber = (num) => {
    if (display === 'Error') {
      setDisplay(String(num))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(false)
      return
    }
    if (waitingForOperand) {
      setDisplay(String(num))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const inputDecimal = () => {
    if (display === 'Error') {
      setDisplay('0.')
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(false)
      return
    }
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const toggleSign = () => {
    if (display === 'Error' || display === '0') {
      return
    }
    setDisplay(display.charAt(0) === '-' ? display.slice(1) : '-' + display)
  }

  const percentage = () => {
    if (display === 'Error') {
      return
    }
    const value = parseFloat(display) / 100
    setDisplay(String(value))
  }

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation && !waitingForOperand) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      if (newValue === 'Error') {
        setDisplay('Error')
        setPreviousValue(null)
        setOperation(null)
      } else {
        setDisplay(String(newValue))
        setPreviousValue(newValue)
      }
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '–':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        if (secondValue === 0) {
          return 'Error'
        }
        return firstValue / secondValue
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation)
      if (newValue === 'Error') {
        setDisplay('Error')
        setPreviousValue(null)
        setOperation(null)
        setWaitingForOperand(true)
      } else {
        setDisplay(String(newValue))
        setPreviousValue(null)
        setOperation(null)
        setWaitingForOperand(true)
      }
    }
  }

  const formatDisplay = (value) => {
    // Format large numbers with commas
    if (value === '0' || value === '' || value === 'Error') return String(value)
    
    const valueStr = String(value)
    
    // Handle negative numbers
    const isNegative = valueStr.startsWith('-')
    const numStr = isNegative ? valueStr.slice(1) : valueStr
    
    // Split into integer and decimal parts
    const parts = numStr.split('.')
    
    // Format integer part with commas
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    
    // Reconstruct with negative sign if needed
    const result = parts.join('.')
    return isNegative ? '-' + result : result
  }

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="display">
          {formatDisplay(display)}
        </div>
        <div className="buttons">
          <button className="btn function" onClick={clear}>C</button>
          <button className="btn function" onClick={toggleSign}>+/-</button>
          <button className="btn function" onClick={percentage}>%</button>
          <button className={`btn operator ${operation === '÷' ? 'active' : ''}`} onClick={() => performOperation('÷')}>÷</button>

          <button className="btn number" onClick={() => inputNumber(7)}>7</button>
          <button className="btn number" onClick={() => inputNumber(8)}>8</button>
          <button className="btn number" onClick={() => inputNumber(9)}>9</button>
          <button className={`btn operator ${operation === '×' ? 'active' : ''}`} onClick={() => performOperation('×')}>×</button>

          <button className="btn number" onClick={() => inputNumber(4)}>4</button>
          <button className="btn number" onClick={() => inputNumber(5)}>5</button>
          <button className="btn number" onClick={() => inputNumber(6)}>6</button>
          <button className={`btn operator ${operation === '–' ? 'active' : ''}`} onClick={() => performOperation('–')}>–</button>

          <button className="btn number" onClick={() => inputNumber(1)}>1</button>
          <button className="btn number" onClick={() => inputNumber(2)}>2</button>
          <button className="btn number" onClick={() => inputNumber(3)}>3</button>
          <button className={`btn operator ${operation === '+' ? 'active' : ''}`} onClick={() => performOperation('+')}>+</button>

          <button className="btn number zero" onClick={() => inputNumber(0)}>0</button>
          <button className="btn number" onClick={inputDecimal}>.</button>
          <button className="btn operator" onClick={handleEquals}>=</button>
        </div>
        <div className="home-indicator"></div>
      </div>
    </div>
  )
}

export default App
