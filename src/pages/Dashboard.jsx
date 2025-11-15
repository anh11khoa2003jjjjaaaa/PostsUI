import React from 'react';
import { Typography, Grid, Card, CardContent } from '@mui/material';

const colors = ['#FFCDD2', '#F8BBD0', '#E1BEE7', '#D1C4E9','#C5CAE9','#BBDEFB','#B3E5FC','#B2EBF2'];

const Dashboard = () => {
  const stats = [
    { title: 'Posts', value: 100 },
    { title: 'Comments', value: 500 },
    { title: 'Albums', value: 100 },
    { title: 'Photos', value: 5000 },
    { title: 'Todos', value: 200 },
    { title: 'Users', value: 10 },
  ];

  return (
    <Grid container spacing={2}>
      {stats.map((stat, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card
            sx={{
              backgroundColor: colors[index % colors.length],
              borderRadius: 3,
              boxShadow: 3,
              cursor: 'pointer',
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.05)' },
              color: '#333',
            }}
          >
            <CardContent>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                {stat.title}
              </Typography>
              <Typography variant="h6" sx={{ mt: 1 }}>
                {stat.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Dashboard;
