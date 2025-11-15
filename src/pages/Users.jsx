import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import {
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  Typography,
} from "@mui/material";

const rowColors = ["#FFCDD2", "#F8BBD0", "#E1BEE7", "#D1C4E9", "#C5CAE9", "#BBDEFB", "#B3E5FC", "#B2EBF2"];

export default function Users() {
  const [users, setUsers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState({ name: "", username: "", email: "", city: "" });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.getUsers();
      setUsers(res.data.slice(0, 20));
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenDialog = (user = null) => {
    if (user) setEditingUser({ ...user, city: user.address?.city || "" });
    else setEditingUser({ name: "", username: "", email: "", city: "" });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => setOpenDialog(false);

  const handleSubmit = async () => {
    const payload = { ...editingUser, address: { city: editingUser.city } };
    if (editingUser.id) await api.updateUser(editingUser.id, payload);
    else await api.createUser(payload);
    handleCloseDialog();
    fetchUsers();
  };

  const handleDelete = async (id) => {
    await api.deleteUser(id);
    fetchUsers();
  };

  return (
    <>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Typography variant="h4">Users Manager</Typography>
        <Button variant="contained" onClick={() => handleOpenDialog()}>Add User</Button>
      </Stack>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>City</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user, index) => (
              <TableRow
                key={user.id}
                sx={{
                  backgroundColor: rowColors[index % rowColors.length],
                  "&:hover": { backgroundColor: "#ffd54f" },
                  transition: "0.3s",
                }}
              >
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.address?.city || user.city}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined" size="small" onClick={() => handleOpenDialog(user)}>Edit</Button>
                    <Button variant="contained" color="error" size="small" onClick={() => handleDelete(user.id)}>Delete</Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Dialog Form */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>{editingUser.id ? "Edit User" : "Add User"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Name"
              fullWidth
              value={editingUser.name}
              onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
            />
            <TextField
              label="Username"
              fullWidth
              value={editingUser.username}
              onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })}
            />
            <TextField
              label="Email"
              fullWidth
              value={editingUser.email}
              onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
            />
            <TextField
              label="City"
              fullWidth
              value={editingUser.city}
              onChange={(e) => setEditingUser({ ...editingUser, city: e.target.value })}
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
