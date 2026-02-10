const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const User = require('../models/UserModel');
const Message = require('../models/MessageModel');

// Store connected users: { userId: socketId }
const connectedUsers = new Map();

/**
 * Initialize Socket.io server
 * @param {http.Server} server - HTTP server instance
 * @returns {Server} Socket.io server instance
 */
const initializeSocketIO = (server) => {
  const io = new Server(server, {
    cors: {
      origin: ['http://localhost:5173', 'http://localhost:5174', 'https://vercel.app'],
      credentials: true,
      methods: ['GET', 'POST']
    },
    pingTimeout: 60000,
    pingInterval: 25000
  });

  // Authentication middleware for Socket.io
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];

      if (!token) {
        return next(new Error('Authentication error: No token provided'));
      }

      // Verify JWT token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Get user from database
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
        return next(new Error('Authentication error: User not found'));
      }

      if (!user.isActive) {
        return next(new Error('Authentication error: User account is inactive'));
      }

      // Attach user to socket
      socket.user = user;
      next();
    } catch (error) {
      console.error('Socket authentication error:', error.message);
      next(new Error('Authentication error: Invalid token'));
    }
  });

  // Handle socket connections
  io.on('connection', (socket) => {
    const userId = socket.user._id.toString();
    console.log(`✅ User connected: ${socket.user.name} (${userId})`);

    // Store connected user
    connectedUsers.set(userId, socket.id);

    // Emit online status to user
    socket.emit('connected', {
      userId,
      message: 'Connected to real-time messaging'
    });

    // Broadcast online status to other users (optional)
    socket.broadcast.emit('user:online', {
      userId,
      name: socket.user.name
    });

    // Join user to their personal room
    socket.join(`user:${userId}`);

    // Handle joining conversation rooms
    socket.on('conversation:join', (conversationId) => {
      // Verify user is part of this conversation
      const userIds = conversationId.split('_');
      if (userIds.includes(userId)) {
        socket.join(`conversation:${conversationId}`);
        console.log(`User ${userId} joined conversation: ${conversationId}`);
      } else {
        socket.emit('error', { message: 'Not authorized to join this conversation' });
      }
    });

    // Handle leaving conversation rooms
    socket.on('conversation:leave', (conversationId) => {
      socket.leave(`conversation:${conversationId}`);
      console.log(`User ${userId} left conversation: ${conversationId}`);
    });

    // Handle new message event
    socket.on('message:send', async (data) => {
      try {
        const { recipient, content, conversationId } = data;

        // Validate data
        if (!recipient || !content || !conversationId) {
          socket.emit('error', { message: 'Missing required fields' });
          return;
        }

        // Verify user is part of this conversation
        const userIds = conversationId.split('_');
        if (!userIds.includes(userId)) {
          socket.emit('error', { message: 'Not authorized for this conversation' });
          return;
        }

        // Create message in database
        const message = await Message.create({
          conversationId,
          sender: userId,
          recipient,
          content: content.trim()
        });

        // Populate sender and recipient details
        await message.populate('sender', 'name role email photo');
        await message.populate('recipient', 'name role email photo');

        // Emit message to conversation room (real-time display)
        io.to(`conversation:${conversationId}`).emit('message:new', {
          message,
          conversationId
        });

        // Emit notification to recipient's personal room
        const recipientSocketId = connectedUsers.get(recipient.toString());
        if (recipientSocketId) {
          io.to(`user:${recipient}`).emit('message:notification', {
            conversationId,
            sender: {
              _id: socket.user._id,
              name: socket.user.name,
              role: socket.user.role
            },
            content: content.substring(0, 50) + (content.length > 50 ? '...' : ''),
            messageId: message._id,
            createdAt: message.createdAt
          });
        }

        // Acknowledge to sender
        socket.emit('message:sent', {
          success: true,
          message
        });

      } catch (error) {
        console.error('Error sending message via socket:', error);
        socket.emit('error', { 
          message: 'Failed to send message',
          error: error.message 
        });
      }
    });

    // Handle typing indicator
    socket.on('typing:start', (data) => {
      const { conversationId } = data;
      // Broadcast to conversation room except sender
      socket.to(`conversation:${conversationId}`).emit('typing:user', {
        userId,
        userName: socket.user.name,
        conversationId
      });
    });

    socket.on('typing:stop', (data) => {
      const { conversationId } = data;
      // Broadcast to conversation room except sender
      socket.to(`conversation:${conversationId}`).emit('typing:stop', {
        userId,
        conversationId
      });
    });

    // Handle read receipt
    socket.on('message:read', async (data) => {
      try {
        const { messageId, conversationId } = data;

        if (!messageId) {
          socket.emit('error', { message: 'Message ID is required' });
          return;
        }

        // Find and update message
        const message = await Message.findById(messageId);

        if (!message) {
          socket.emit('error', { message: 'Message not found' });
          return;
        }

        // Verify current user is the recipient
        if (message.recipient.toString() !== userId) {
          socket.emit('error', { message: 'Not authorized to mark this message as read' });
          return;
        }

        // Update message if not already read
        if (!message.isRead) {
          message.isRead = true;
          message.readAt = new Date();
          await message.save();

          // Emit read receipt to sender
          const senderSocketId = connectedUsers.get(message.sender.toString());
          if (senderSocketId) {
            io.to(`user:${message.sender}`).emit('message:read:receipt', {
              messageId,
              conversationId,
              readAt: message.readAt,
              readBy: userId
            });
          }

          // Acknowledge to reader
          socket.emit('message:read:confirmed', {
            messageId,
            readAt: message.readAt
          });
        }

      } catch (error) {
        console.error('Error marking message as read:', error);
        socket.emit('error', { 
          message: 'Failed to mark message as read',
          error: error.message 
        });
      }
    });

    // Handle bulk read receipts (mark all messages in conversation as read)
    socket.on('conversation:read', async (data) => {
      try {
        const { conversationId } = data;

        // Verify user is part of this conversation
        const userIds = conversationId.split('_');
        if (!userIds.includes(userId)) {
          socket.emit('error', { message: 'Not authorized for this conversation' });
          return;
        }

        // Update all unread messages where current user is recipient
        const result = await Message.updateMany(
          {
            conversationId,
            recipient: userId,
            isRead: false
          },
          {
            $set: {
              isRead: true,
              readAt: new Date()
            }
          }
        );

        // Get the other user in conversation
        const otherUserId = userIds.find(id => id !== userId);

        // Emit read receipt to other user
        if (otherUserId) {
          const otherUserSocketId = connectedUsers.get(otherUserId);
          if (otherUserSocketId) {
            io.to(`user:${otherUserId}`).emit('conversation:read:receipt', {
              conversationId,
              readBy: userId,
              readAt: new Date(),
              count: result.modifiedCount
            });
          }
        }

        // Acknowledge to reader
        socket.emit('conversation:read:confirmed', {
          conversationId,
          count: result.modifiedCount
        });

      } catch (error) {
        console.error('Error marking conversation as read:', error);
        socket.emit('error', { 
          message: 'Failed to mark conversation as read',
          error: error.message 
        });
      }
    });

    // Handle disconnection
    socket.on('disconnect', (reason) => {
      console.log(`❌ User disconnected: ${socket.user.name} (${userId}) - Reason: ${reason}`);
      
      // Remove from connected users
      connectedUsers.delete(userId);

      // Broadcast offline status to other users (optional)
      socket.broadcast.emit('user:offline', {
        userId,
        name: socket.user.name
      });
    });

    // Handle errors
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  });

  console.log('✅ Socket.io initialized successfully');
  return io;
};

/**
 * Get Socket.io instance (to be used in controllers)
 */
let ioInstance = null;

const setSocketIO = (io) => {
  ioInstance = io;
};

const getSocketIO = () => {
  if (!ioInstance) {
    throw new Error('Socket.io not initialized. Call initializeSocketIO first.');
  }
  return ioInstance;
};

/**
 * Get connected users map
 */
const getConnectedUsers = () => {
  return connectedUsers;
};

/**
 * Check if user is online
 */
const isUserOnline = (userId) => {
  return connectedUsers.has(userId.toString());
};

/**
 * Emit event to specific user
 */
const emitToUser = (userId, event, data) => {
  if (ioInstance && connectedUsers.has(userId.toString())) {
    ioInstance.to(`user:${userId}`).emit(event, data);
    return true;
  }
  return false;
};

/**
 * Emit event to conversation
 */
const emitToConversation = (conversationId, event, data) => {
  if (ioInstance) {
    ioInstance.to(`conversation:${conversationId}`).emit(event, data);
    return true;
  }
  return false;
};

module.exports = {
  initializeSocketIO,
  setSocketIO,
  getSocketIO,
  getConnectedUsers,
  isUserOnline,
  emitToUser,
  emitToConversation
};
