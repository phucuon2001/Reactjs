import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function CreateStudent() {
    const [Ma, setMa] =  useState('');
    const [Ten, setTen] =  useState('');

    const navigate = useNavigate();
    function handleSubmit(event){
        event.preventDefault();
        axios.post('http://localhost:3036/create',{
            Ma: Ma,
            Ten: Ten
        })
        .then(
            res => {
                console.log(res);
                navigate('/');
            }
        )
        .catch(err => console.error(err));
    }
  return (
    <div className='d-flex  vh-100  bg-primary justify-content-center align-items-center'>
        <div className='w-50 bg-white rounded p-3'>
            <form onSubmit={handleSubmit}>
                <h2>Add Student</h2>
                <div className='mb-2'>
                    <label htmlFor=''>Mã</label>
                    <input type="text" placeholder='Nhập mã nhân sự' className='form-control' onChange={ e=> setMa(e.target.value) }/>
                </div>
                <div className='mb-2'>
                    <label htmlFor=''>Tên</label>
                    <input type="text" placeholder='Nhập tên nhân sự' className='form-control' onChange={ e=> setTen(e.target.value) }/>
                </div>
                <button className='btn btn-success'>Submit</button>
            </form>
        </div>
    </div>
  )
}

export default CreateStudent