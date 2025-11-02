import { useMutation, useQuery } from '@tanstack/react-query';
import * as api from '../services/api';
import useAuthStore from '../store/authStore';
import { useNavigate } from 'react-router-dom';

// Login Hook
export const useLogin = () => {
  const { login: loginStore } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ email, password }) => api.login(email, password),
    onSuccess: (data) => {
      loginStore(data.data.user, data.data.token);
      navigate('/');
    },
  });
};

// Signup Hook
export const useSignup = () => {
  const { login: loginStore } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ email, password, firstName, lastName }) =>
      api.signup(email, password, firstName, lastName),
    onSuccess: (data) => {
      loginStore(data.data.user, data.data.token);
      navigate('/');
    },
  });
};

// Logout Hook
export const useLogout = () => {
  const { logout: logoutStore } = useAuthStore();
  const navigate = useNavigate();

  return () => {
    logoutStore();
    navigate('/login');
  };
};

// Get Profile Hook
export const useProfile = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: ['profile'],
    queryFn: () => api.getProfile(),
    enabled: isAuthenticated,
  });
};
