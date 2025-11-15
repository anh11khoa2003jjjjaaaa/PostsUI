import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Grid, Card, CardContent, Typography, Checkbox, Stack } from '@mui/material';

const colors = ['#FFCDD2', '#F8BBD0', '#E1BEE7', '#D1C4E9','#C5CAE9','#BBDEFB','#B3E5FC','#B2EBF2'];

const Todos = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    api.getTodos().then(res => setTodos(res.data.slice(0, 20))); // load 20 todos đầu
  }, []);

  const handleToggle = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <Grid container spacing={2}>
      {todos.map((todo, index) => (
        <Grid item xs={12} sm={6} md={4} key={todo.id}>
          <Card
            sx={{
              backgroundColor: colors[index % colors.length],
              borderRadius: 3,
              boxShadow: 3,
              cursor: 'pointer',
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.03)' },
            }}
          >
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Checkbox
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                  sx={{ color: '#333' }}
                />
                <Typography
                  variant="body1"
                  sx={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    fontWeight: 'bold',
                  }}
                >
                  {todo.title}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Todos;
