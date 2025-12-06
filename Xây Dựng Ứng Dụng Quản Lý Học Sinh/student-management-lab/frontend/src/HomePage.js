import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function HomePage() {
  // Danh sách học sinh
  const [students, setStudents] = useState([]);

  // State cho form thêm mới
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [stuClass, setStuClass] = useState('');

  // State phụ
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 👉 TÌM KIẾM (Bài 5)
  const [searchTerm, setSearchTerm] = useState('');

  // 👉 SẮP XẾP (Bài 6) – true: A→Z, false: Z→A
  const [sortAsc, setSortAsc] = useState(true);

  // Lấy danh sách học sinh khi load trang
  useEffect(() => {
    axios
      .get('http://localhost:5000/api/students')
      .then((res) => {
        setStudents(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Lỗi khi lấy danh sách:', err);
        setError('Không thể tải danh sách học sinh');
        setLoading(false);
      });
  }, []);

  // Hàm xử lý thêm học sinh (Bài 2)
  const handleAddStudent = (e) => {
    e.preventDefault();

    const newStu = {
      name: name,
      age: Number(age),
      class: stuClass,
    };

    axios
      .post('http://localhost:5000/api/students', newStu)
      .then((res) => {
        // Thêm bản ghi mới vào danh sách
        setStudents((prev) => [...prev, res.data]);

        // Reset form
        setName('');
        setAge('');
        setStuClass('');
      })
      .catch((err) => {
        console.error('Lỗi khi thêm học sinh:', err);
        alert('Thêm học sinh thất bại!');
      });
  };

  // Hàm XÓA học sinh (Bài 4)
  const handleDelete = (id) => {
    const isConfirm = window.confirm('Bạn có chắc muốn xóa học sinh này không?');
    if (!isConfirm) return;

    axios
      .delete(`http://localhost:5000/api/students/${id}`)
      .then((res) => {
        console.log(res.data.message);
        // Cập nhật lại danh sách trên UI (lọc bỏ thằng vừa xóa)
        setStudents((prev) => prev.filter((s) => s._id !== id));
      })
      .catch((err) => {
        console.error('Lỗi khi xóa học sinh:', err);
        alert('Xóa học sinh thất bại!');
      });
  };

  // 👉 LỌC DANH SÁCH THEO TÊN (Bài 5)
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 👉 SẮP XẾP THEO TÊN (Bài 6)
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();

    if (nameA < nameB) return sortAsc ? -1 : 1;
    if (nameA > nameB) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Quản lý học sinh</h1>

      {/* FORM THÊM HỌC SINH */}
      <h2>Thêm học sinh</h2>
      <form onSubmit={handleAddStudent} style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '8px' }}>
          <input
            type="text"
            placeholder="Họ tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ padding: '4px 8px', marginRight: '8px', minWidth: '200px' }}
          />
        </div>

        <div style={{ marginBottom: '8px' }}>
          <input
            type="number"
            placeholder="Tuổi"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
            style={{ padding: '4px 8px', marginRight: '8px', minWidth: '200px' }}
          />
        </div>

        <div style={{ marginBottom: '8px' }}>
          <input
            type="text"
            placeholder="Lớp"
            value={stuClass}
            onChange={(e) => setStuClass(e.target.value)}
            required
            style={{ padding: '4px 8px', marginRight: '8px', minWidth: '200px' }}
          />
        </div>

        <button type="submit" style={{ padding: '6px 12px' }}>
          Thêm học sinh
        </button>
      </form>

      {/* Ô TÌM KIẾM (Bài 5) + NÚT SẮP XẾP (Bài 6) */}
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Tìm kiếm theo tên..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '4px 8px', minWidth: '250px', marginRight: '10px' }}
        />

        <button onClick={() => setSortAsc((prev) => !prev)} style={{ padding: '4px 8px' }}>
          Sắp xếp theo tên: {sortAsc ? 'A → Z' : 'Z → A'}
        </button>
      </div>

      {/* DANH SÁCH HỌC SINH */}
      <h2>Danh sách học sinh</h2>

      {loading && <p>Đang tải danh sách...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <>
          {sortedStudents.length === 0 ? (
            <p>Không tìm thấy học sinh phù hợp.</p>
          ) : (
            <table border="1" cellPadding="8" cellSpacing="0">
              <thead>
                <tr>
                  <th>Họ tên</th>
                  <th>Tuổi</th>
                  <th>Lớp</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {sortedStudents.map((s) => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{s.age}</td>
                    <td>{s.class}</td>
                    <td>
                      {/* Nút sửa (Bài 3) */}
                      <Link to={`/edit/${s._id}`} style={{ marginRight: '8px' }}>
                        Sửa
                      </Link>
                      {/* Nút xóa (Bài 4) */}
                      <button onClick={() => handleDelete(s._id)}>
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}

export default HomePage;
