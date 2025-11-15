import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Grid, Card, CardContent, Typography } from '@mui/material';

const colors = [
  '#FFCDD2', '#F8BBD0', '#E1BEE7', '#D1C4E9',
  '#C5CAE9', '#BBDEFB', '#B3E5FC', '#B2EBF2',
  '#B2DFDB', '#C8E6C9', '#DCEDC8', '#F0F4C3'
];

const Photos = () => {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await api.getPhotos();
        // Dùng picsum.photos thay cho via.placeholder.com
        const photosWithPicsum = res.data.slice(0, 50).map(photo => ({
          ...photo,
          thumbnailUrl: `https://picsum.photos/150?random=${photo.id}`,
          url: `https://picsum.photos/600?random=${photo.id}`
        }));
        setPhotos(photosWithPicsum);
      } catch (error) {
        console.error("Failed to fetch photos:", error);
      }
    };
    fetchPhotos();
  }, []);

  return (
    <Grid container spacing={2}>
      {photos.map((photo, index) => (
        <Grid item xs={6} sm={4} md={3} lg={2} key={photo.id}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              overflow: 'hidden',
              cursor: 'pointer',
              backgroundColor: colors[index % colors.length],
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.05)' }
            }}
          >
            <img
              src={photo.thumbnailUrl}
              alt={photo.title}
              style={{ width: '100%', height: '150px', objectFit: 'cover' }}
              onError={(e) => {
                e.target.src = `https://picsum.photos/150?random=${photo.id}`;
              }}
            />
            <CardContent sx={{ p: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  fontWeight: 'bold',
                  fontSize: 12
                }}
              >
                {photo.title}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Photos;
