import React, { useState, useEffect } from "react";
import { api } from "../services/api";
import {
  Grid, Card, CardContent, Typography, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Stack
} from "@mui/material";

const colors = ['#FFCDD2', '#F8BBD0', '#E1BEE7', '#D1C4E9','#C5CAE9','#BBDEFB','#B3E5FC','#B2EBF2'];

export default function Comments() {
  const [comments, setComments] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingComment, setEditingComment] = useState({ name: "", email: "", body: "" });

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    const res = await api.getComments();
    setComments(res.data.slice(0, 20)); // load 20 comment đầu
  };

  const handleOpenDialog = (comment = null) => {
    if (comment) setEditingComment(comment);
    else setEditingComment({ name: "", email: "", body: "" });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => setOpenDialog(false);

  const handleSubmit = async () => {
    if (editingComment.id) await api.updateComment(editingComment.id, editingComment);
    else await api.createComment(editingComment);
    handleCloseDialog();
    fetchComments();
  };

  const handleDelete = async (id) => {
    await api.deleteComment(id);
    fetchComments();
  };

  return (
    <>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Typography variant="h4">Comments Manager</Typography>
        <Button variant="contained" onClick={() => handleOpenDialog()}>Add Comment</Button>
      </Stack>

      <Grid container spacing={2}>
        {comments.map((comment, index) => (
          <Grid item xs={12} sm={6} md={4} key={comment.id}>
            <Card sx={{ backgroundColor: colors[index % colors.length], borderRadius: 3, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>{comment.name}</Typography>
                <Typography variant="body2" sx={{ fontStyle: 'italic', fontSize: 12 }}>{comment.email}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>{comment.body}</Typography>
                <Stack direction="row" spacing={1} mt={1}>
                  <Button variant="outlined" size="small" onClick={() => handleOpenDialog(comment)}>Edit</Button>
                  <Button variant="contained" color="error" size="small" onClick={() => handleDelete(comment.id)}>Delete</Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialog Form */}
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>{editingComment.id ? "Edit Comment" : "Add Comment"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Name"
              fullWidth
              value={editingComment.name}
              onChange={(e) => setEditingComment({ ...editingComment, name: e.target.value })}
            />
            <TextField
              label="Email"
              fullWidth
              value={editingComment.email}
              onChange={(e) => setEditingComment({ ...editingComment, email: e.target.value })}
            />
            <TextField
              label="Comment"
              fullWidth
              multiline
              rows={4}
              value={editingComment.body}
              onChange={(e) => setEditingComment({ ...editingComment, body: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
