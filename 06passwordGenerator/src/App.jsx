import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {

  const [length, setLength] = useState(16)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [characterAllowed, setCharacterAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const passwordRef = useRef(null)

  const copyPassword = useCallback(() => {
     passwordRef.current?.select()
     passwordRef.current?.setSelectionRange(0, 999)
     window.navigator.clipboard.writeText(password)
  }, [password])

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) {
      str += "0123456789"
    }

    if (characterAllowed) {
      str += "!@#$%^&*()[]{}?:`~;/"
    }

    for (let i = 1; i < length; i++) {
      const char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)

    }
    setPassword(pass)

    }, [length, numberAllowed, characterAllowed, setPassword])

    useEffect(() => {
      passwordGenerator()
    }, [length, numberAllowed, characterAllowed,passwordGenerator])

  return (
    <>
      <h1 className='text-white text-5xl py-6 pt-20 pb-0'>Password Generator</h1>
      <div className='flex flex-wrap justify-center py-28'>
      <div className="bg-gray-400 p-6 rounded-2xl shadow-md w-full max-w-md space-y-4">
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Password..."
            value={password}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            ref={passwordRef}
            readOnly/>
          <button
            className="bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
            onClick={copyPassword}>
            Copy
          </button>
        </div>

        <div>
          <label for="length" className="block mb-1 font-medium">Length: {length}</label>
          <input
            type="range"
            id="length"
            min="0"
            max="100"
            value={length}
            className='accent-red-500 cursor-pointer'
            onChange={(e) => {setLength(e.target.value)}}/>
        </div>

        <div className="flex items-center justify-center space-x-4">
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="accent-blue-500"
            defaultChecked={numberAllowed}
            onChange={() => {setNumberAllowed((prev) => !prev)}} />
            <span>Include Numbers</span>
          </label>
          <label className="flex items-center  justify-center space-x-2">
            <input type="checkbox" className="accent-blue-500"
            defaultChecked={characterAllowed} 
            onChange={() => {setCharacterAllowed((prev) => !prev)}} />
            <span>Include Characters</span>
          </label>
        </div>

      </div>
      </div>
    </>
  )
}

export default App
