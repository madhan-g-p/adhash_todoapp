import React, { useState, useEffect, useContext } from 'react';
import {
  Container, Typography, Button, Box, TextField, Stack, Snackbar, Alert
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import TaskList from '../components/Tasks/TaskList';
import TaskForm from '../components/Tasks/TaskForm';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState('');
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const params = { page, search, status:status==="All" ? "" : status };
      const res = await api.get('/tasks', { params });
      setTasks(res.data.tasks);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not fetch tasks');
    }
  };

  useEffect(() => { fetchTasks(); }, [page, search, status]);

  // Handlers
  const handleAdd = () => { setEditingTask(null); setOpenForm(true); };
  const handleEdit = (task) => { setEditingTask(task); setOpenForm(true); };
  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setSnack({ open: true, message: 'Task deleted', severity: 'success' });
      fetchTasks();
    } catch (err) {
      setSnack({ open: true, message: err.response?.data?.message || 'Delete failed', severity: 'error' });
    }
  };
  const handleFormSubmit = async (data) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, data);
        setSnack({ open: true, message: 'Task updated', severity: 'success' });
      } else {
        await api.post('/tasks', data);
        setSnack({ open: true, message: 'Task added', severity: 'success' });
      }
      setOpenForm(false);
      fetchTasks();
    } catch (err) {
      setSnack({ open: true, message: err.response?.data?.message || 'Save failed', severity: 'error' });
    }
  };

  const handleSnackClose = () => setSnack({ ...snack, open: false });

  return (
    <Container maxWidth="md" sx={{   
      minHeight: "98vh",
      minWidth: "99vw",
      margin:0,padding:0,
      background: 'linear-gradient(135deg, rgba(173,216,230,0.7) 0%, rgba(135,206,250,0.5) 100%)'
}}>
      <Box display="flex" justifyContent="space-between"  alignItems="center" pt={4}>
        <Typography variant="h4">My Tasks</Typography>
        <Box display="flex" alignItems="center"  gap={2}>
          <Typography color="text.secondary" variant="body1">
            {user?.name}
          </Typography>
          <Button onClick={logout} color="secondary" variant="outlined">Logout</Button>
        </Box>
      </Box>
      <Stack direction="row" spacing={2} mt={2}>
        <TextField
          label="Search Tasks"
          value={search}
          onChange={e => setSearch(e.target.value)}
          variant="outlined"
          size="small"
        />
        <TextField
          select
          label="Status"
          value={status}
          onChange={e => setStatus(e.target.value)}
          SelectProps={{ native: true }}
          size="small"
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </TextField>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAdd}
          color="primary"
        >
          Add Task
        </Button>
      </Stack>
      {error && (
        <Alert severity="error" sx={{ my: 2 }}>{error}</Alert>
      )}
      <TaskList
        tasks={tasks}
        page={page}
        setPage={setPage}
        totalPages={totalPages}
        onEdit={handleEdit}
        onDelete={handleDelete}
        setSnack={setSnack}
      />
      <TaskForm
        open={openForm}
        handleClose={() => setOpenForm(false)}
        handleSubmit={handleFormSubmit}
        editingTask={editingTask}
      />
      <Snackbar open={snack.open} anchorOrigin={{vertical:"top",horizontal:"right"}}  autoHideDuration={3000} onClose={handleSnackClose}>
        <Alert onClose={handleSnackClose} severity={snack.severity} sx={{ width: '100%' }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
export default Dashboard;