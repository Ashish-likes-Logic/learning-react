import React from 'react'

export default function card({title , context  , price}) {
 
  return (
    <div className="card bg-base-100 w-96 shadow-black ">
        <figure>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJnJ0fNekFYNxsIqPciwmuumtCQqA5eLs_2IrLHXCAEg&s=10"
            alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>{context}</p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary bg-indigo-600 bg-shadow-indigo-400 p-1rounded text-white ">Buy Now ${price || "999.01"}</button>
          </div>
        </div>
      </div>
  )
}


           /* If no props is given for a specific thing the the text or element next to || will be displayed
            || acts as an or statement if first element is available then its passed if not then the right side to the || pipe sign will be passed */
