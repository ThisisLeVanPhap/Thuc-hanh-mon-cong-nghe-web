const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import model Student
const Student = require('./Student');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Kết nối MongoDB
mongoose
  .connect('mongodb://localhost:27017/student_db')
  .then(() => console.log('✅ Đã kết nối MongoDB'))
  .catch((err) => console.error('❌ Lỗi kết nối MongoDB:', err));

// Route test
app.get('/', (req, res) => {
  res.send('Backend chạy OK');
});

// ================== API STUDENTS ==================

// Lấy toàn bộ danh sách học sinh
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Lấy thông tin 1 học sinh theo id (dùng cho trang Edit)
app.get('/api/students/:id', async (req, res) => {
  try {
    const stu = await Student.findById(req.params.id);
    if (!stu) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(stu);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Thêm học sinh mới
app.post('/api/students', async (req, res) => {
  try {
    console.log('📩 Dữ liệu client gửi lên:', req.body);
    const newStudent = await Student.create(req.body);
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Cập nhật thông tin học sinh (Bài 3)
app.put('/api/students/:id', async (req, res) => {
  try {
    const updatedStu = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // trả về bản ghi đã cập nhật
    );

    if (!updatedStu) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(updatedStu);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// XÓA học sinh (Bài 4)
app.delete('/api/students/:id', async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Đã xóa học sinh', id: deleted._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================== END API STUDENTS ==================

app.listen(PORT, () => {
  console.log(`🚀 Server chạy tại http://localhost:${PORT}`);
});
