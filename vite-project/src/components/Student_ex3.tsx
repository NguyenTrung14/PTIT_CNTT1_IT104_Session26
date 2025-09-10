import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function Student_ex3() {
    const [student,setStudent]=useState<string>("");
    const navigate=useNavigate();
    const [searchParams] = useSearchParams();
    const studentName = searchParams.get("studentName");

    const handleChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
        setStudent(e.target.value);
    }
    const handleSearch=()=>{
        if(student.trim()!== ""){
            navigate(`/student?studentName=${student}`)
        }
    }
  return (
    <div className='flex justify-center'>
      {studentName ? (
        <p className="text-lg text-center">
          Student Name: <span className="font-bold">{studentName}</span>
        </p>
      ) : (
        <div className='mt-[100px] flex gap-2'>
        <input type="text" name='studentName' onChange={handleChange} placeholder='   Nhap tu khoa tim kiem' className='border w-[300px] rounded-[5px] focus-outline-2 h-[30px] text-[#bebcb7]'/> 
        <button onClick={handleSearch} className='bg-[#2563eb] text-white h-[30px] rounded-[5px] w-[80px]'>Tim kiem</button>
      </div>
      )
    }
    </div>
  )
}
