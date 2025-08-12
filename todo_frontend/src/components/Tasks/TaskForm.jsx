import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem, Stack, Alert
} from '@mui/material';

const statusOptions = ['Pending', 'In Progress', 'Completed'];

function TaskForm({ open, handleClose, handleSubmit, editingTask }) {
  const [form, setForm] = useState({
    name: '', description: '', startDate: '', endDate: '', totalTask: 1, status: 'Pending'
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setForm({
        name: editingTask.name || '',
        description: editingTask.description || '',
        startDate: editingTask.startDate ? editingTask.startDate.substring(0, 10) : '',
        endDate: editingTask.endDate ? editingTask.endDate.substring(0, 10) : '',
        totalTask: editingTask.totalTask || 1,
        status: editingTask.status || 'Pending',
      });
    } else {
      setForm({
        name: '', description: '', startDate: '', endDate: '', totalTask: 1, status: 'Pending'
      });
    }
    setError('');
  }, [editingTask, open]);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // quick client validation
    if (!form.name) {
      setError('Task name is required');
      return;
    }
    handleSubmit(form);
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth>
      <DialogTitle>{editingTask ? 'Edit Task' : 'Add Task'}</DialogTitle>
      <form onSubmit={submit}>
        <DialogContent>
          <Stack spacing={2}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField name="name" label="Name" required value={form.name} onChange={change} />
            <TextField name="description" label="Description" multiline value={form.description} onChange={change} />
            <TextField name="startDate" label="Start Date" type="date" InputLabelProps={{ shrink: true }} value={form.startDate} onChange={change} />
            <TextField name="endDate" label="End Date" type="date" InputLabelProps={{ shrink: true }} value={form.endDate} onChange={change} />
            <TextField name="totalTask" label="Total Tasks" type="number" value={form.totalTask} onChange={change} inputProps={{ min: 1 }} />
            <TextField
              name="status"
              label="Status"
              select
              value={form.status}
              onChange={change}
            >
              {statusOptions.map(opt => (
                <MenuItem key={opt} value={opt}>{opt}</MenuItem>
              ))}
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" variant="contained">{editingTask ? 'Update' : 'Add'}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
export default TaskForm;