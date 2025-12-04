  import './App.css';
  import axios from 'axios';
  import { useState, useEffect } from 'react';
  import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
  import EditStudent from './EditStudent';

  function HomePage() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [stuClass, setStuClass] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    useEffect(() => {
      axios.get('http://localhost:5000/api/students')
        .then(response => {
          setStudents(response.data);
          setLoading(false);
        })
        .catch(error => {
          setError('Lỗi khi fetch danh sách: ' + error.message);
          setLoading(false);
        });
    }, []);

    const handleAddStudent = (e) => {
      e.preventDefault();
      const newStu = { name, age: Number(age), class: stuClass };
      axios.post('http://localhost:5000/api/students', newStu)
        .then(res => {
          setStudents(prev => [...prev, res.data]);
          setName(""); setAge(""); setStuClass("");
          setSuccessMsg("Thêm học sinh thành công!");
    setTimeout(() => setSuccessMsg(""), 2000);
        })
        .catch(err => setError("Lỗi khi thêm: " + err.message));
    };

    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [sortAsc, setSortAsc] = useState(true);
    const handleDelete = (id) => {
      if (!window.confirm("Bạn có chắc muốn xóa học sinh này?")) return;
      axios.delete(`http://localhost:5000/api/students/${id}`)
        .then(res => {
          setStudents(prevList => prevList.filter(s => s._id !== id));
        })
        .catch(err => alert("Lỗi khi xóa: " + err.message));
    };

    // Lọc theo tên
    const filteredStudents = students.filter(s =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    // Sắp xếp theo tên
    const sortedStudents = [...filteredStudents].sort((a, b) => {
      if (a.name.toLowerCase() < b.name.toLowerCase()) return sortAsc ? -1 : 1;
      if (a.name.toLowerCase() > b.name.toLowerCase()) return sortAsc ? 1 : -1;
      return 0;
    });

    return (
      <div className="App">
        <h1>Danh sách học sinh</h1>
        <form onSubmit={handleAddStudent} style={{ marginBottom: 24 }}>
          <input type="text" placeholder="Họ tên" value={name} onChange={e => setName(e.target.value)} required />
          <input type="number" placeholder="Tuổi" value={age} onChange={e => setAge(e.target.value)} required />
          <input type="text" placeholder="Lớp" value={stuClass} onChange={e => setStuClass(e.target.value)} required />
          <button type="submit">Thêm học sinh</button>
        </form>
        <input
          type="text"
          placeholder="Tìm kiếm theo tên..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ marginBottom: 16, padding: 4 }}
        />
        <button onClick={() => setSortAsc(prev => !prev)} style={{ marginLeft: 8 }}>
          Sắp xếp theo tên: {sortAsc ? 'A → Z' : 'Z → A'}
        </button>
        {successMsg && <p style={{ color: 'green' }}>{successMsg}</p>}
        {loading ? (
          <p>Đang tải...</p>
        ) : error ? (
          <p style={{ color: 'red' }}>{error}</p>
        ) : (
          sortedStudents.length === 0 ? (
            <p>Chưa có học sinh nào.</p>
          ) : (
            <table border="1" cellPadding="8" style={{ margin: '0 auto' }}>
              <thead>
                <tr>
                  <th>Họ tên</th>
                  <th>Tuổi</th>
                  <th>Lớp</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {sortedStudents.map(s => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{s.age}</td>
                    <td>{s.class}</td>
                    <td>
                      <button onClick={() => navigate(`/edit/${s._id}`)}>Sửa</button>
                      <button style={{ marginLeft: 8 }} onClick={() => handleDelete(s._id)}>Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        )}
      </div>
    );
  }


  function App() {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/edit/:id" element={<EditStudent />} />
        </Routes>
      </Router>
    );
  }

  export default App;
