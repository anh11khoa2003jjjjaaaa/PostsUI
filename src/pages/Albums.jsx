import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Grid, Card, CardContent, Typography } from '@mui/material';

const colors = [
  '#FFCDD2', '#F8BBD0', '#E1BEE7', '#D1C4E9',
  '#C5CAE9', '#BBDEFB', '#B3E5FC', '#B2EBF2',
  '#B2DFDB', '#C8E6C9', '#DCEDC8', '#F0F4C3'
];

const Albums = () => {
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    api.getAlbums().then(res => setAlbums(res.data.slice(0, 20))); // lấy 20 album đầu
  }, []);

  return (
    <Grid container spacing={3}>
      {albums.map((album, index) => (
        <Grid item xs={12} sm={6} md={4} key={album.id}>
          <Card
            sx={{
              backgroundColor: colors[index % colors.length],
              borderRadius: 3,
              boxShadow: 3,
              cursor: 'pointer',
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.05)' }
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  fontWeight: 'bold'
                }}
              >
                {album.title}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Albums;
