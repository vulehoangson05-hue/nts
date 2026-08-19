import { useState, useEffect, useCallback } from 'react';
import { getNotifications, createNotification, cancelNotification, retryNotification } from '../services/api';
import socket from '../services/socket';

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNotifications = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const response = await getNotifications(params);
      setNotifications(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Không thể tải danh sách thông báo');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Listen to realtime events
  useEffect(() => {
    const handleCreated = () => fetchNotifications();
    const handleQueued = () => fetchNotifications();
    const handleProcessing = () => fetchNotifications();
    const handleSent = () => fetchNotifications();
    const handleFailed = () => fetchNotifications();
    const handleCancelled = () => fetchNotifications();

    socket.on('notification:created', handleCreated);
    socket.on('notification:queued', handleQueued);
    socket.on('notification:processing', handleProcessing);
    socket.on('notification:sent', handleSent);
    socket.on('notification:failed', handleFailed);
    socket.on('notification:cancelled', handleCancelled);

    return () => {
      socket.off('notification:created', handleCreated);
      socket.off('notification:queued', handleQueued);
      socket.off('notification:processing', handleProcessing);
      socket.off('notification:sent', handleSent);
      socket.off('notification:failed', handleFailed);
      socket.off('notification:cancelled', handleCancelled);
    };
  }, [fetchNotifications]);

  const create = async (data) => {
    const response = await createNotification(data);
    await fetchNotifications();
    return response.data.data;
  };

  const cancel = async (id) => {
    const response = await cancelNotification(id);
    await fetchNotifications();
    return response.data.data;
  };

  const retry = async (id) => {
    const response = await retryNotification(id);
    await fetchNotifications();
    return response.data.data;
  };

  return {
    notifications,
    loading,
    error,
    fetchNotifications,
    create,
    cancel,
    retry,
  };
}
