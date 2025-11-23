import React from 'react'

const Category = ({text,active,setActive}) => {
  let extraClasses=active==text ? 'bg-neutral-100 text-neutral-900' : 'bg-neutral-800 text-neutral-100'
  return (
    <div className={`cursor-pointer rounded-sm py-1 px-2 ${extraClasses}`} onClick={()=>setActive(text)}>
      {text}
    </div>
  )
}

export default Category
