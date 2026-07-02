import { useState } from 'react'
import './App.css'
import {InputBox} from './components/index.js'
import useCurrencyInfo from './hooks/useCurrencyInfo.js'
function App() {
  const [amount, setAmount] = useState(0)
  const [from,setFrom] = useState("usd")
  const [to,setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)
  const currencyInfo = useCurrencyInfo(from)
  const options=Object.keys(currencyInfo)
  const swap=()=>{
    setFrom(to)
    setTo(from)
    setAmount(amount)
    setAmount(convertedAmount)
  }
  const convert=()=>{
    setConvertedAmount(amount*currencyInfo[to])
  }
  return (
    <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat ' style={{backgroundImage:`url(https://images.pexels.com/photos/34067357/pexels-photo-34067357.jpeg)`}}>
      <div className='w-full'>
        <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blue-sm bg-white/30'>
          <form action="" onSubmit={(e)=>{e.preventDefault() 
            convert()}}>
              <h1 className='text-2xl font-bold text-center mb-5'>Currency Convertor</h1>
              <div className='w-full mb-1'>
                <InputBox label="From" amount={amount} onAmountChange={(amount)=>setAmount(amount)} currencyOptions={options} selectedCurrency={from} onCurrencyChange={(currency)=>setFrom(currency)}/>
              </div>
              <div className='relative w-full h-0.5 text-center'>
                <button className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5' onClick={swap}>Swap</button>
              </div>
              <div className='w-full mb-1'>
                <InputBox label="Converted Amount" amount={convertedAmount} onAmountChange={setConvertedAmount} currencyOptions={options} selectedCurrency={to} onCurrencyChange={setTo}/>
              </div>
              <div className='w-full mb-1 text-center'>
                <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg mt-5' type="submit">Convert</button>
              </div>
          </form>
        </div>
      </div>
    </div>
  )
}
export default App