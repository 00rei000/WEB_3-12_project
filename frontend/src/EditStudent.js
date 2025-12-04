import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';


function EditStudent() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stuClass, setStuClass] = useState("");
  const [oldData, setOldData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/students/${id}`)
      .then(res => {
        setName(res.data.name);
        setAge(res.data.age);
        setStuClass(res.data.class);
        setOldData(res.data);
      })
      .catch(err => console.error(err));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const updateData = {
      name: name !== "" ? name : oldData.name,
      age: age !== "" ? Number(age) : oldData.age,
      class: stuClass !== "" ? stuClass : oldData.class
    };
    axios.put(`http://localhost:5000/api/students/${id}`, updateData)
      .then(res => {
        navigate("/");
      })
      .catch(err => console.error("Lỗi khi cập nhật:", err));
  };

  return (
    <div>
      <h2>Chỉnh sửa thông tin học sinh</h2>
      <form onSubmit={handleUpdate}>
        <input type="text" value={name} onChange={e => setName(e.target.value)} />
        <input type="number" value={age} onChange={e => setAge(e.target.value)} />
        <input type="text" value={stuClass} onChange={e => setStuClass(e.target.value)} />
        <button type="submit">Cập nhật</button>
      </form>
    </div>
  );
}

export default EditStudent;
