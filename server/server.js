const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();
const authenticate = require('./middleware/authmiddleware');
app.use(cors());
app.use(express.json());



app.get('/employees', (req, res) => {
  db.query('SELECT * FROM employees', (err, result) => {
    if (err) return res.json({ error: err });
    res.json(result);
  });
});


app.post('/employees', (req, res) => {
  const { name, email, address, salary, department } = req.body;
  db.query(
    'INSERT INTO employees (name, email, address, salary, department) VALUES (?, ?, ?, ?, ?)',
    [name, email, address, salary, department],
    (err, result) => {
      if (err) return res.json({ error: err });
      res.json({ message: 'Employee Added' });
    }
  );
});


app.delete('/employees/:id', (req, res) => {
  db.query('DELETE FROM employees WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.json({ error: err });
    res.json({ message: 'Employee Deleted' });
  });
});

app.get('/employees/:id', (req, res) => {
  db.query('SELECT * FROM employees WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0) return res.status(404).json({ message: 'Employee not found' });
    res.json(result[0]);
  });
});



app.get('/departments', (req, res) => {
  db.query('SELECT * FROM departments', (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
});


app.post('/departments', (req, res) => {
  const { name } = req.body;
  db.query('INSERT INTO departments (name) VALUES (?)', [name], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Department added successfully' });
  });
});


app.delete('/departments/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM departments WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.affectedRows === 0) return res.status(404).send('Department not found');
    res.send('Department deleted');
  });
});


app.get('/protected', authenticate, (req, res) => {
  res.send(`Hello ${req.user.name}`);
});



app.post('/login', (req, res) => {
  const { name, email } = req.body;


  if (name === 'admin' && email === 'admin@gmail.com') {
    return res.json({
      success: true,
      user: {
        name: 'admin',
        email: 'admin@gmail.com',
        role: 'admin'
      },
      token: 'dummy-jwt-token'
    });
  } else {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});



app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
