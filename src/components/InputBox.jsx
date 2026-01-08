import React, { use, useId } from 'react'

function InputBox({
    className,
    onAmmountChange,
    ammount,
    onCurrencyChange,
    currency,
    currencyOptions=[],
    label="from"
}) {
  const labelId = useId()
  console.log(currencyOptions);
  return (
    <div className={`${className} flex bg-white rounded-lg p-4 shadow-md text-sm`}>
      <div className='ml-4'>
        <p className='text-black/40 mb-2' id={labelId}>
            {label}
        </p>
        <input 
            id={labelId}
            type="number"
            className='text-black/80 w-full outline-none border-none font-bold'
            placeholder='Ammount'
            onChange={onAmmountChange}
            value={ammount}
         />
      </div>
      <div className='ml-4'>
        <p className='text-black/40 mb-2' >
            Currency Type
        </p>
        <select
            className='text-black/80 outline-none border-none font-bold'
            placeholder='Ammount'
            onChange={onCurrencyChange}
            value={currency}
         >
          {currencyOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default InputBox
