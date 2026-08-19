import { useEffect, useRef, useState } from 'react';
import socket from '../services/socket';

export function useSocket() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [lastEvent, setLastEvent] = useState(null);
  const listenersRef = useRef({});

  useEffect(() => {
    socket.on('connect', () => {
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
    };
  }, []);

  const on = (event, callback) => {
    useEffect(() => {
      const handler = (data) => {
        setLastEvent({ event, data });
        callback(data);
      };
      socket.on(event, handler);
      listenersRef.current[event] = handler;
      return () => {
        socket.off(event, handler);
        delete listenersRef.current[event];
      };
    }, [event]);
  };

  const emit = (event, data) => {
    socket.emit(event, data);
  };

  return { isConnected, lastEvent, on, emit };
}
