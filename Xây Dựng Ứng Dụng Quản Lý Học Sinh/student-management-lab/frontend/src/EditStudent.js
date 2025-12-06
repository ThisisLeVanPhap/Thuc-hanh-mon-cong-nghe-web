import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';

function EditStudent() {
  const { id } = useParams();          // lấy id từ URL
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [stuClass, setStuClass] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Lấy dữ liệu hiện tại của học sinh
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/students/${id}`)
      .then((res) => {
        setName(res.data.name);
        setAge(res.data.age);
        setStuClass(res.data.class);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Lỗi khi lấy thông tin học sinh:', err);
        setError('Không tìm thấy học sinh');
        setLoading(false);
      });
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:5000/api/students/${id}`, {
        name,
        age: Number(age),
        class: stuClass,
      })
      .then((res) => {
        console.log('Đã cập nhật:', res.data);
        // Sau khi cập nhật xong, quay lại trang chủ
        navigate('/');
      })
      .catch((err) => {
        console.error('Lỗi khi cập nhật học sinh:', err);
        alert('Cập nhật thất bại!');
      });
  };

  if (loading) {
    return <p style={{ padding: '20px' }}>Đang tải dữ liệu học sinh...</p>;
  }

  if (error) {
    return (
      <div style={{ padding: '20px' }}>
        <p style={{ color: 'red' }}>{error}</p>
        <Link to="/">Quay lại danh sách</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Sửa thông tin học sinh</h1>
      <form onSubmit={handleUpdate}>
        <div style={{ marginBottom: '8px' }}>
          <label>
            Họ tên:{' '}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ padding: '4px 8px', minWidth: '200px' }}
            />
          </label>
        </div>

        <div style={{ marginBottom: '8px' }}>
          <label>
            Tuổi:{' '}
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
              style={{ padding: '4px 8px', minWidth: '200px' }}
            />
          </label>
        </div>

        <div style={{ marginBottom: '8px' }}>
          <label>
            Lớp:{' '}
            <input
              type="text"
              value={stuClass}
              onChange={(e) => setStuClass(e.target.value)}
              required
              style={{ padding: '4px 8px', minWidth: '200px' }}
            />
          </label>
        </div>

        <button type="submit" style={{ padding: '6px 12px', marginRight: '8px' }}>
          Lưu
        </button>

        <Link to="/">Hủy, quay lại</Link>
      </form>
    </div>
  );
}

export default EditStudent;
