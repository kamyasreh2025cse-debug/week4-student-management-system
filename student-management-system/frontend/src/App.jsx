import { useEffect, useMemo, useState } from 'react';

const API = 'http://localhost:5000/api/students';
const emptyForm = { name: '', roll_no: '', department: '', email: '' };

export default function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadStudents(term = search) {
    try {
      setLoading(true);
      const response = await fetch(`${API}?search=${encodeURIComponent(term)}`);
      if (!response.ok) throw new Error('Could not load students');
      setStudents(await response.json());
    } catch (error) {
      setMessage(`${error.message}. Is the backend running and MySQL configured?`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadStudents(''); }, []);

  const total = useMemo(() => students.length, [students]);

  function changeForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitForm(event) {
    event.preventDefault();
    setMessage('');
    try {
      const response = await fetch(editingId ? `${API}/${editingId}` : API, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Request failed');
      setForm(emptyForm);
      setEditingId(null);
      setMessage(editingId ? 'Student updated successfully.' : 'Student added successfully.');
      await loadStudents();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function editStudent(student) {
    setForm({
      name: student.name,
      roll_no: student.roll_no,
      department: student.department,
      email: student.email
    });
    setEditingId(student.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function deleteStudent(id) {
    if (!window.confirm('Delete this student record?')) return;
    try {
      const response = await fetch(`${API}/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Delete failed');
      setMessage('Student deleted successfully.');
      await loadStudents();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function searchStudents(event) {
    event.preventDefault();
    await loadStudents(search);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand-mark">SMS</div>
        <div><p className="eyebrow">CAMPUS ADMINISTRATION</p><h1>Student Management</h1></div>
      </header>

      <section className="welcome">
        <div><p className="eyebrow">STUDENT DIRECTORY</p><h2>Manage your students</h2>
          <p className="muted">Add, update, search and organize student records in one place.</p></div>
        <div className="count-card"><span>Total students</span><strong>{total}</strong></div>
      </section>

      {message && <div className="notice" role="status">{message}</div>}

      <section className="panel">
        <div className="section-heading"><div><p className="eyebrow">{editingId ? 'UPDATE RECORD' : 'NEW RECORD'}</p>
          <h3>{editingId ? 'Edit student details' : 'Add a student'}</h3></div></div>
        <form className="student-form" onSubmit={submitForm}>
          <label>Student name<input name="name" value={form.name} onChange={changeForm} placeholder="Enter full name" required /></label>
          <label>Roll number<input name="roll_no" value={form.roll_no} onChange={changeForm} placeholder="e.g. CSE001" required /></label>
          <label>Department<input name="department" value={form.department} onChange={changeForm} placeholder="e.g. CSE" required /></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={changeForm} placeholder="student@example.com" required /></label>
          <div className="form-actions"><button className="primary" type="submit">{editingId ? 'Save changes' : 'Add student'}</button>
            {editingId && <button className="secondary" type="button" onClick={cancelEdit}>Cancel</button>}</div>
        </form>
      </section>

      <section className="panel">
        <div className="section-heading table-heading"><div><p className="eyebrow">ALL RECORDS</p><h3>Student list</h3></div>
          <form className="search" onSubmit={searchStudents}><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or roll number" />
            <button className="secondary" type="submit">Search</button><button className="text-button" type="button" onClick={() => { setSearch(''); loadStudents(''); }}>Clear</button></form>
        </div>
        {loading ? <p className="muted">Loading students...</p> : students.length === 0 ? <p className="empty">No students found. Add a student to get started.</p> :
          <div className="table-wrap"><table><thead><tr><th>Name</th><th>Roll number</th><th>Department</th><th>Email</th><th>Actions</th></tr></thead>
            <tbody>{students.map(student => <tr key={student.id}><td className="student-name">{student.name}</td><td>{student.roll_no}</td><td><span className="department">{student.department}</span></td><td>{student.email}</td>
              <td className="actions"><button className="edit" onClick={() => editStudent(student)}>Edit</button><button className="delete" onClick={() => deleteStudent(student.id)}>Delete</button></td></tr>)}</tbody></table></div>}
      </section>
      <footer>Student Management System · Built with React, Express and MySQL</footer>
    </main>
  );
}
