import React, { useEffect, useState } from 'react';
import './css/Todo.css';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

import axios from 'axios';

const TodoList = () => {
  const [todo, setTodo] = useState('');
  const [status, setStatus] = useState(false);
  const [deleteStatus, setDeleteStatus] = useState(false);
  const [todoArray, setTodoArray] = useState([]);

  const postTodo = async () => {
    if (!todo) return;
    try {
      await axios.post('http://localhost:5000/csbs/addtodo', { todo });
      setTodo('');
      setStatus(true);
      getTodo();
      setTimeout(() => setStatus(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const getTodo = async () => {
    try {
      const res = await axios.get('http://localhost:5000/csbs/gettodo');
      setTodoArray(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/csbs/deletetodo/${id}`);
      setDeleteStatus(true);
      getTodo();
      setTimeout(() => setDeleteStatus(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getTodo();
  }, []);

  return (
    <div className="todoList">
      <Typography variant="h3">Todo</Typography>

      <Box className="box">
        <Stack direction="row" spacing={2}>
          <TextField
            fullWidth
            label="Enter Todo"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <Button variant="contained" onClick={postTodo}>
            Add
          </Button>
        </Stack>
      </Box>

      {status && (
        <Alert icon={<CheckIcon />} severity="success">
          Todo added
        </Alert>
      )}

      {deleteStatus && (
        <Alert severity="error">
          Todo deleted
        </Alert>
      )}

      <ul>
        {todoArray.map((item) => (
          <li key={item._id}>
            <h3>{item.todo}</h3>
            <IconButton onClick={() => deleteTodo(item._id)}>
              <DeleteIcon />
            </IconButton>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;