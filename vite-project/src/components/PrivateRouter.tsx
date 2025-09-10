import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export default function PrivateRouter() {
    const [check, setCheck] = useState<boolean | null>(null);
    const navigate=useNavigate();
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCheck(e.target.value === "true");
    };

    const handleSubmit = () => {
        if(check==true){
            navigate(`/account`);
        }else{
            navigate(`/login`);
        }
    };

  return (
    <div className='flex justify-center'>
        <div className='flex justify-evenly text-4xl flex-wrap'>
            <input type="radio" onChange={handleChange} name="check" id="check" value={'true'} className='w-[20px] h-[30px]'/>true
            <input type="radio" onChange={handleChange} name="check" id="check" value={'false'} className='w-[20px] h-[30px]'/>false
            <br />
            <button onClick={handleSubmit} className='w-[100%] '>submit</button>
        </div>
    </div>
  )
}
