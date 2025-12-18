import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

function UpdateStudent() {
    const [Ma, setMa] =  useState('');
    const [Ten, setTen] =  useState('');
    const {id} = useParams();
    const navigate = useNavigate();
    function handleSubmit(event){
        event.preventDefault();
        axios.put('http://localhost:3036/update/'+ id,{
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
                <h2>Update Student</h2>
                <div className='mb-2'>
                    <label htmlFor=''>Mã</label>
                    <input type="text" placeholder='Nhập mã nhân sự' className='form-control' onChange={ e=> setMa(e.target.value) }/>
                </div>
                <div className='mb-2'>
                    <label htmlFor=''>Tên</label>
                    <input type="text" placeholder='Nhập tên nhân sự' className='form-control' onChange={ e=> setTen(e.target.value) }/>
                </div>
                <button className='btn btn-success'>Update</button>
            </form>
        </div>
    </div>
  )
}

export default UpdateStudent