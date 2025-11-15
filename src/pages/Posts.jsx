import React, { useState, useEffect } from "react";
import { api } from "../services/api";
import {
  Grid, Card, CardContent, Typography, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, Stack
} from "@mui/material";
import PostForm from "../components/PostForm"; // import form

const colors = ['#FFCDD2', '#F8BBD0', '#E1BEE7', '#D1C4E9','#C5CAE9','#BBDEFB','#B3E5FC','#B2EBF2'];

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPost, setEditingPost] = useState({ title: "", body: "" });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await api.getPosts();
    setPosts(res.data.slice(0, 20));
  };

  const handleOpenDialog = (post = null) => {
    setEditingPost(post || { title: "", body: "" });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => setOpenDialog(false);

  const handleSubmit = async (post) => {
    if (post.id) await api.updatePost(post.id, post);
    else await api.createPost(post);
    handleCloseDialog();
    fetchPosts();
  };

  const handleDelete = async (id) => {
    await api.deletePost(id);
    fetchPosts();
  };

  return (
    <>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Typography variant="h4">Posts Manager</Typography>
        <Button variant="contained" onClick={() => handleOpenDialog()}>Add Post</Button>
      </Stack>

      <Grid container spacing={2}>
        {posts.map((post, index) => (
          <Grid item xs={12} sm={6} md={4} key={post.id}>
            <Card sx={{ backgroundColor: colors[index % colors.length], borderRadius: 3, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="h6">{post.title}</Typography>
                <Typography variant="body2">{post.body}</Typography>
                <Stack direction="row" spacing={1} mt={1}>
                  <Button variant="outlined" size="small" onClick={() => handleOpenDialog(post)}>Edit</Button>
                  <Button variant="contained" color="error" size="small" onClick={() => handleDelete(post.id)}>Delete</Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialog sử dụng PostForm */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="md">
  <DialogTitle>{editingPost.id ? "Edit Post" : "Add Post"}</DialogTitle>
  <DialogContent>
    <PostForm
      postData={editingPost}
      onSubmit={handleSubmit}
      onCancel={handleCloseDialog}
    />
  </DialogContent>
</Dialog>

    </>
  );
}
