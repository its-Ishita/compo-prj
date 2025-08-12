import React from 'react'
import CompoLeft from './compo-left';
import CompoRight from './compo-right';

const ThirdCompo = () => {
  return (
    <div>
       <div className="compo-flex">
         <CompoLeft />
         <CompoRight />
       </div>
    </div>
  )
}

export default ThirdCompo ;
