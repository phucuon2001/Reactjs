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

  const handDelete = async (id) => {
    try{
      console.log(id);
      axios.delete('http://localhost:3036/delete/' + id);
      window.location.reload();
    }catch(err){
      console.error(err);
    }
  }

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-50 bg-white rounded p-3'>
        <Link to="/create" className='btn btn-success'>Add +</Link>
        <table className='table'>
          <thead>
            <tr>
              <th>Mã</th>
              <th>Tên</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {
              student.map((data, i) => (
                <tr key={i} >
                  <td>{data.Ma}</td>
                  <td>{data.Ten}</td>
                  <td>
                    <Link to={`update/${data.ID}`} className='btn btn-primary me-2'>Update</Link>
                    <button className='btn btn-danger' onClick={e => handDelete(data.ID)}>Delete</button>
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