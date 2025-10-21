import React, { useState } from 'react';

const App = () => {
 
 const[num,setNum]=useState('') 

  return (
    <div className="h-screen bg-gray-100 flex items-center justify-center italic  ">
      <div className="bg-white rounded-xl shadow-2xl w-[320px]">
       
       <input type="text" placeholder='0' className='p-10 w-full bg-blue-50 text-4xl outline-none text-end font-bold    ' readOnly value={num} />

   
        <div className="grid grid-cols-4 gap-3 p-4 py-10">
     
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + "9")} >9</button>
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + "8")}  >8</button>
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + "7")}  >7</button>
          <button className="bg-blue-100 shadow shadow-blue-300 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + '+')} >+</button>

    
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + "6")}  >6</button>
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + "5")} >5</button>
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + "4")} >4</button>
          <button className="bg-blue-100 shadow shadow-blue-300 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + '-')} >-</button>

          
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + "3")} >3</button>
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + "2")} >2</button>
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + "1")} >1</button>
          <button className="bg-blue-100 shadow shadow-blue-300 px-4 py-2 rounded-4xl" onClick={()=>setNum(num + '*')} >*</button>

      
          <button className="bg-blue-50 shadow shadow-blue-200 px-4 py-2 rounded-4xl"onClick={()=>setNum(num + "0")} >0</button>
          <button className="bg-blue-300 shadow shadow-blue-200 px-4 py-2 rounded-4xl text-white" onClick={()=>setNum('')}>C</button>
          <button className="bg-blue-100 shadow shadow-blue-300 px-4 py-2 rounded-4xl" onClick={()=>setNum(eval(num))} >=</button>
           <button className="bg-blue-100 shadow shadow-blue-300 px-4 py-2 rounded-4xl"onClick={()=>setNum(num + "/")} >/</button>
        </div>
      </div>
    </div>
  );
};

export default App;
