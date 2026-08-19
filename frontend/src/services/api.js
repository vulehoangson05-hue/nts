import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Notification APIs
export const createNotification = (data) => api.post('/notifications', data);
export const getNotifications = (params) => api.get('/notifications', { params });
export const getNotificationById = (id) => api.get(`/notifications/${id}`);
export const cancelNotification = (id) => api.delete(`/notifications/${id}`);
export const retryNotification = (id) => api.post(`/notifications/${id}/retry`);

// Queue Stats APIs
export const getQueueStats = () => api.get('/queue/stats');
export const getQueueJobs = (params) => api.get('/queue/jobs', { params });
export const getQueueJobById = (id) => api.get(`/queue/jobs/${id}`);
export const getNotificationStats = () => api.get('/notifications/stats');

// Settings APIs
export const getSmtpConfig = () => api.get('/settings/smtp');
export const saveSmtpConfig = (data) => api.post('/settings/smtp', data);
export const testSmtpConfig = (data) => api.post('/settings/smtp/test', data);

export default api;
