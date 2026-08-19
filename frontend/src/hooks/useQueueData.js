import { useState, useEffect, useCallback } from 'react';
import { getQueueStats, getQueueJobs } from '../services/api';
import socket from '../services/socket';

export function useQueueData() {
  const [stats, setStats] = useState({
    waiting: 0,
    active: 0,
    completed: 0,
    failed: 0,
    delayed: 0,
  });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    try {
      const response = await getQueueStats();
      setStats(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Không thể tải thống kê queue');
    }
  }, []);

  const fetchJobs = useCallback(async (status = 'waiting') => {
    setLoading(true);
    try {
      const response = await getQueueJobs({ status, limit: 50 });
      setJobs(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Không thể tải danh sách jobs');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
    fetchJobs();
  }, [fetchStats, fetchJobs]);

  // Listen to realtime queue events
  useEffect(() => {
    const handleStats = (data) => {
      setStats(data);
    };
    const handleJobUpdate = () => {
      fetchStats();
      fetchJobs();
    };

    socket.on('queue:stats', handleStats);
    socket.on('queue:job-added', handleJobUpdate);
    socket.on('queue:job-completed', handleJobUpdate);
    socket.on('queue:job-failed', handleJobUpdate);
    socket.on('queue:job-active', handleJobUpdate);

    return () => {
      socket.off('queue:stats', handleStats);
      socket.off('queue:job-added', handleJobUpdate);
      socket.off('queue:job-completed', handleJobUpdate);
      socket.off('queue:job-failed', handleJobUpdate);
      socket.off('queue:job-active', handleJobUpdate);
    };
  }, [fetchStats, fetchJobs]);

  return {
    stats,
    jobs,
    loading,
    error,
    fetchStats,
    fetchJobs,
  };
}
