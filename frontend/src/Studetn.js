import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Student() {
  const [student, setStudents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3036/')
    .then(res => setStudents(res.data))
    .catch(err => console.error(err));
  }, []);

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-50 bg-white rounded p-3'>
        <Link to="/create" className='btn btn-success'>Add +</Link>
        <table className='table'>
          <thead>
            <tr>
              <th>Mã</th>
              <th>Tên</th>
            </tr>
          </thead>
          <tbody>
            {
              student.map((data, i) => (
                <tr key={i} >
                  <td>{data.Ma}</td>
                  <td>{data.Ten}</td>
                  <td>
                    <button className='btn btn-primary me-2'>Update</button>
                    <button className='btn btn-danger'>Delete</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Student