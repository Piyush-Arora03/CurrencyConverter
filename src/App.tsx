import { useEffect, useState } from 'react'
import './App.css'
import {InputBox } from './components'
import useCurrencyInfo from './hooks/currencyInfo'

function App() {
  const [ammount, setAmmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const currencyInfo= useCurrencyInfo(from);

  console.log("component rendered ", currencyInfo);

  const options=currencyInfo? Object.keys(currencyInfo): ["usd"];
  console.log("currency options: ",Object.keys(currencyInfo || {}));


  const convert=()=>{
    if(ammount && currencyInfo){
      setConvertedAmount(ammount*currencyInfo[to]);
    }
  };

  const swap=()=>{
    setFrom(to);
    setTo(from);
    setAmmount(convertedAmount);
    setConvertedAmount(ammount);
  }
  return (
    <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat bg-black'
    style={{backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`}}>
      <div className='w-full'>
        <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30'>
          <form
          onSubmit={
            (e)=>{
              e.preventDefault();
            }
          }>
            <div className='w-full mb-1'>
              <InputBox
                onAmmountChange={(e)=>setAmmount(Number(e.target.value))}
                ammount={ammount}
                onCurrencyChange={(e)=>setFrom(e.target.value)}
                currency={from}
                currencyOptions={options}
                label="From"
              />
            </div>
            <div className='w-full relative'>
              <button
              type='button'
              className='max-w-sm bg-blue-600 text-white px-3 py-1 rounded-lg absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 shadow-md'
              onClick={swap}
              >
                Swap
              </button>
            </div>
            <div className='w-full mb-4'>
              <InputBox
                onAmmountChange={(e)=>setConvertedAmount(Number(e.target.value))}
                ammount={convertedAmount}
                onCurrencyChange={(e)=>setTo(e.target.value)}
                currency={to}
                currencyOptions={options}
                label="To"
              />
            </div>
            <button type="submit" className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'
            onClick={
              convert
            }>
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
    )
}

export default App
