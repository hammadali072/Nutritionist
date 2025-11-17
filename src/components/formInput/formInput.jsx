import React from 'react'

const FormInput = (props) => {
  return (
    <div className='flex flex-col gap-2.5'>
      <label className='text-sm md:text-base 2xl:text-lg font-semibold'>{props.label}</label>
      <input type={props.type}
        name={props.name}
        placeholder={props.placeholder}
        required={true}
        className={`w-full outline-none bg-green90 rounded-md border border-green80 xl:p-5 p-4 text-sm md:text-base 2xl:text-lg font-medium text-grey40 ${props.className}`} />
    </div>
  )
}

export default FormInput
