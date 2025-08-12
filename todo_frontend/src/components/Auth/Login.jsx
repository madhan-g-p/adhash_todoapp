import React, { useState, useContext } from 'react';
import {
  Box, Card, CardContent, Typography, TextField, Button, Stack, Alert, Link
} from '@mui/material';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <Box sx={{
      minHeight: '98vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding:0,margin:0,
      flexDirection: 'column',
      background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)'
    }}>
      {/* Shazam-like Thunder SVG */}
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
      <Card sx={{
        maxWidth: 400,
        width: '100%',
        p: 2,
        boxShadow: 4,
        background: 'rgba(255,255,255,0.97)'
      }}>
        <CardContent>
          <Typography variant="h5" align="center" mb={2} color="primary">
            Login to Todo App
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                name="email"
                label="Email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                fullWidth
              />
              <TextField
                name="password"
                label="Password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                fullWidth
                slotProps={{ htmlInput: {minLength: 6 }}}
              />
              <Button type="submit" variant="contained" color="primary" fullWidth>
                Login
              </Button>
              <Typography align="center" variant="body2">
                New user?{' '}
                <Link href="/register" underline="hover">
                  Register here
                </Link>
              </Typography>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;