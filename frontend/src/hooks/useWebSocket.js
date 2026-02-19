import { useState, useEffect, useRef, useCallback } from 'react';
import { toast } from 'sonner';

const useWebSocket = (userId) => {
  const [isConnected, setIsConnected] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const ws = useRef(null);
  const reconnectTimeout = useRef(null);

  const connect = useCallback(() => {
    if (!userId) return;

    try {
      // Get WebSocket URL from environment
      const backendUrl = process.env.REACT_APP_BACKEND_URL || '';
      const wsUrl = backendUrl.replace('https://', 'wss://').replace('http://', 'ws://');
      
      ws.current = new WebSocket(`${wsUrl}/ws/${userId}`);

      ws.current.onopen = () => {
        console.log('✓ WebSocket connected');
        setIsConnected(true);
        // Clear any reconnect timeout
        if (reconnectTimeout.current) {
          clearTimeout(reconnectTimeout.current);
        }
      };

      ws.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (data.type === 'pong' || data.type === 'system') {
            return; // Ignore heartbeat and system messages
          }

          // Add notification to list
          setNotifications((prev) => [data, ...prev].slice(0, 50));
          setUnreadCount((prev) => prev + 1);

          // Show toast notification
          if (data.type === 'connection_request') {
            toast.success(data.title, {
              description: data.message,
              duration: 5000,
            });
          } else if (data.type === 'message') {
            toast.info(data.title, {
              description: data.message,
              duration: 4000,
            });
          } else if (data.type === 'engagement') {
            toast(data.title, {
              description: data.message,
              duration: 3000,
            });
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      ws.current.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

      ws.current.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);
        
        // Attempt to reconnect after 3 seconds
        reconnectTimeout.current = setTimeout(() => {
          console.log('Attempting to reconnect...');
          connect();
        }, 3000);
      };
    } catch (error) {
      console.error('WebSocket connection error:', error);
    }
  }, [userId]);

  const disconnect = useCallback(() => {
    if (ws.current) {
      ws.current.close();
      ws.current = null;
    }
    if (reconnectTimeout.current) {
      clearTimeout(reconnectTimeout.current);
    }
  }, []);

  const sendHeartbeat = useCallback(() => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ type: 'ping' }));
    }
  }, []);

  const markAsRead = useCallback((notificationId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  }, []);

  const clearNotification = useCallback((notificationId) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
  }, []);

  useEffect(() => {
    connect();

    // Send heartbeat every 30 seconds
    const heartbeatInterval = setInterval(sendHeartbeat, 30000);

    return () => {
      clearInterval(heartbeatInterval);
      disconnect();
    };
  }, [connect, disconnect, sendHeartbeat]);

  return {
    isConnected,
    notifications,
    unreadCount,
    markAsRead,
    clearNotification,
  };
};

export default useWebSocket;