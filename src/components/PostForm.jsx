import React, { useState, useEffect } from "react";
import { TextField, Button, Stack } from "@mui/material";

export default function PostForm({ onSubmit, postData, onCancel }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (postData) {
      setTitle(postData.title);
      setBody(postData.body);
    }
  }, [postData]);

  const handleSubmit = () => {
    onSubmit({ ...postData, title, body });
    setTitle("");
    setBody("");
  };

  return (
    <Stack spacing={2} mb={3}>
      <TextField label="Title" value={title} onChange={e => setTitle(e.target.value)} fullWidth />
      <TextField label="Body" value={body} onChange={e => setBody(e.target.value)} fullWidth multiline rows={4} />
      <Stack direction="row" spacing={2}>
        <Button variant="contained" color="primary" onClick={handleSubmit}>Save</Button>
        {onCancel && <Button variant="outlined" color="secondary" onClick={onCancel}>Cancel</Button>}
      </Stack>
    </Stack>
  );
}
