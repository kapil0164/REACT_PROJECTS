import { useId } from "react"
import React from 'react'
import { useState } from "react"

function Box({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencySelect = "usd",
    currencyOption = [],
    amountDisable = false,
    currencyDisable = false,
    
}){
       const [amounts, setAmount] = useState(0)
          const [from, setFrom] = useState("usd")
          const [to, setTo] = useState("inr")
          const [convertedAmount, setConvertedAmount] = useState(0)
      const swap = () => {
      setFrom(to)
      setTo(from)
      setConvertedAmount(amounts)
      setAmount(convertedAmount)
    }
    const amountID = useId()

    return (
    <div>
    <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg">
    <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">💱 Currency Converter</h2>

    {/* Amount Input */}
    <div className="mb-5">
      <label className="block text-sm font-semibold text-gray-700 mb-2">Amount</label>
      <input
        id="amount"
        type="number"
        placeholder="Enter amount"
        disabled={amountDisable}
        value={amount}
        onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
        className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" />
    </div>

    {/* Currency Dropdowns with Swap Button */}
    <div className="grid grid-cols-12 gap-2 mb-6 items-center">
      <div className="col-span-5">
        <label htmlFor={amountID} className="block text-sm font-semibold text-gray-700 mb-2"
        >{label}</label>
        <select
          id={amountID}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          value={currencySelect}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}>
          {currencyOption.map((currency) => (
            <option kay={currency} value={currency}>
            {currency}
          </option>
          ))}
          
           </select>
      </div>

      {/* Swap Button */}
      <div className="col-span-2 flex justify-center items-end mb-2">
        <button
          id="swapBtn"
          className="bg-indigo-500 hover:bg-indigo-600 text-white p-4 rounded-full shadow-lg transition transform hover:rotate-180 duration-300"
          onClick={swap}
        >
          🔄
        </button>
      </div>

      <div className="col-span-5">
        <label className="block text-sm font-semibold text-gray-700 mb-2">To</label>
        <select
          id="toCurrency"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition">
          <option>INR</option>
          <option>USD</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>JPY</option>
        </select>
      </div>
    </div>

    {/* Convert Button */}
    <button
      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl shadow-lg transform hover:scale-105 transition"
    >
      🔁 Convert
    </button>

    {/* Result Display */}
    <div className="mt-6 text-center text-lg text-gray-700">
      Converted Amount:
      <span className="font-bold text-indigo-800 text-xl ml-2">₹0.00</span>
    </div>
  </div>
</div>

    );
}


export default Box
