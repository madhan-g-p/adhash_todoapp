import React, { useState, useContext } from 'react';
import {
  Box, Card, CardContent, Typography, TextField, Button, Stack, Alert, Link, MenuItem
} from '@mui/material';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', mobile: '', password: '',
    county: '', city: '', state: '', gender: ''
  });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/register', form);
      const loginRes = await api.post('/auth/login', { email: form.email, password: form.password });
      login(loginRes.data.user, loginRes.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <Box sx={{
      minHeight: '98vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)'
    }}>
      {/* Doodle SVG (can swap with any SVG or remove) */}
      <Box sx={{ mb: 2 }}>
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="38" stroke="#2196f3" strokeWidth="4" fill="#e3f2fd" />
          <polygon
            points="40,18 52,40 44,40 50,62 28,38 36,38"
            fill="#1976d2"
            stroke="#42a5f5"
            strokeWidth="2"
            style={{ filter: 'drop-shadow(0 2px 6px #42a5f5)' }}
          />
        </svg>
      </Box>
      <Card sx={{ maxWidth: 400, width: '100%', p: 2, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" align="center" mb={2}>
            Register for Todo App
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField name="name" label="Name" value={form.name} onChange={handleChange} required fullWidth />
              <TextField name="email" type="email" label="Email" value={form.email} onChange={handleChange} required fullWidth />
              <TextField name="mobile" label="Mobile Number" value={form.mobile} onChange={handleChange} required fullWidth inputProps={{ minLength: 10 }} />
              <TextField name="password" type="password" label="Password" value={form.password} onChange={handleChange} required fullWidth inputProps={{ minLength: 6 }} />
              <TextField name="county" label="County" value={form.county} onChange={handleChange} fullWidth />
              <TextField name="city" label="City" value={form.city} onChange={handleChange} fullWidth />
              <TextField name="state" label="State" value={form.state} onChange={handleChange} fullWidth />
              <TextField
                name="gender"
                label="Gender"
                select
                value={form.gender}
                onChange={handleChange}
                required
                fullWidth
              >
                <MenuItem value="">Select Gender</MenuItem>
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>
              <Button type="submit" variant="contained" color="primary" fullWidth>
                Register
              </Button>
              <Typography align="center" variant="body2">
                Already registered?{' '}
                <Link href="/login" underline="hover">
                  Login here
                </Link>
              </Typography>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Register;