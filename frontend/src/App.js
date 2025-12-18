import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Student from './Studetn';
import CreateStudent from './CreateStudent';

function App() {
  return (
    <div className="App">
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Student/>} ></Route>
      <Route path="/create" element={<CreateStudent/>} ></Route>
     </Routes>
     </BrowserRouter>
    </div>
  );
}

export default App;
