/**
 * Socket Event Handlers
 * Manages all socket.io events
 */
const User = require('../models/User');
const ChatRoom = require('../models/ChatRoom');
const matchingService = require('../services/matchingService');
const logger = require('../utils/logger');

const userSockets = new Map(); // socketId -> User
const activeChatRooms = new Map(); // roomId -> ChatRoom
const userToRoom = new Map(); // socketId -> roomId

module.exports = function setupSocketHandlers(io) {
  io.on('connection', (socket) => {
    logger.info(`User connected`, { socketId: socket.id });

    socket.on('joinQueue', (userData) => {
      try {
        // Create user instance
        const user = new User(socket.id, userData);
        const validation = user.validate();

        if (!validation.isValid) {
          logger.warn(`Invalid user data from ${socket.id}`, validation.errors);
          socket.emit('error', { message: 'Invalid user data', errors: validation.errors });
          return;
        }

        userSockets.set(socket.id, user);
        logger.info(`User joined queue: ${user.name}`, { isListener: user.isListener });

        // Try to find a match
        const match = matchingService.findBestMatch(user);

        if (match) {
          // Create chat room
          const room = new ChatRoom(user, match);
          const matchSocket = io.sockets.sockets.get(match.socketId);

          if (!matchSocket) {
            logger.error(`Match socket not found for ${match.socketId}`);
            matchingService.addToQueue(user);
            return;
          }

          activeChatRooms.set(room.id, room);
          userToRoom.set(socket.id, room.id);
          userToRoom.set(match.socketId, room.id);

          // Join both sockets to room
          socket.join(room.id);
          matchSocket.join(room.id);

          logger.info(`Match created: ${room.id}`);

          // Notify both users of match
          io.to(room.id).emit('matchFound', {
            room: room.id,
            partnerName: room.user1.socketId === socket.id ? room.user2.name : room.user1.name,
            listenerId: room.user1.isListener ? room.user1.socketId : room.user2.isListener ? room.user2.socketId : null,
            partnerMood: room.user1.socketId === socket.id ? room.user2.mood : room.user1.mood
          });

          // Start earning interval for listener
          const earningInterval = setInterval(() => {
            if (room.isActive) {
              const listener = room.user1.isListener ? room.user1 : room.user2;
              listener.earnings += 0.5;
              io.to(room.id).emit('earningsUpdate', { 
                listenerId: listener.socketId, 
                amount: 0.5,
                totalEarnings: listener.earnings 
              });
            } else {
              clearInterval(earningInterval);
            }
          }, 30000); // Every 30 seconds

          socket.on('disconnect', () => clearInterval(earningInterval));
          matchSocket.on('disconnect', () => clearInterval(earningInterval));
        } else {
          // Add to queue if no match found
          matchingService.addToQueue(user);
          socket.emit('queued', { queuePosition: matchingService.getQueueSize() });
        }
      } catch (err) {
        logger.error(`Error in joinQueue`, { error: err.message, socketId: socket.id });
        socket.emit('error', { message: 'Failed to join queue' });
      }
    });

    socket.on('sendMessage', ({ room, message }) => {
      try {
        if (!message || typeof message !== 'string') {
          logger.warn(`Invalid message from ${socket.id}`, { message });
          return;
        }

        const chatRoom = activeChatRooms.get(room);
        if (!chatRoom) {
          logger.warn(`Chat room not found: ${room}`);
          return;
        }

        const safeMsg = message.slice(0, 2000);
        chatRoom.addMessage(socket.id, safeMsg);

        const senderName = chatRoom.user1.socketId === socket.id ? chatRoom.user1.name : chatRoom.user2.name;
        
        io.to(room).emit('receiveMessage', {
          message: safeMsg,
          sender: socket.id,
          senderName,
          timestamp: new Date()
        });

        // Update message count
        if (chatRoom.user1.socketId === socket.id) {
          chatRoom.user1.messagesCount++;
        } else {
          chatRoom.user2.messagesCount++;
        }

        logger.debug(`Message in room ${room}`);
      } catch (err) {
        logger.error(`Error in sendMessage`, { error: err.message, socketId: socket.id });
      }
    });

    socket.on('typing', ({ room, isTyping }) => {
      try {
        const chatRoom = activeChatRooms.get(room);
        if (!chatRoom) return;

        socket.to(room).emit('typing', {
          sender: socket.id,
          isTyping: !!isTyping,
          senderName: chatRoom.user1.socketId === socket.id ? chatRoom.user1.name : chatRoom.user2.name
        });
      } catch (err) {
        logger.error(`Error in typing event`, { error: err.message, socketId: socket.id });
      }
    });

    socket.on('report', ({ room, reason }) => {
      try {
        if (!reason || typeof reason !== 'string') {
          logger.warn(`Invalid report from ${socket.id}`);
          return;
        }

        const safeReason = String(reason).slice(0, 500);
        const chatRoom = activeChatRooms.get(room);

        logger.warn(`Report submitted in room ${room}`, {
          reportedBy: socket.id,
          reason: safeReason,
          otherUser: chatRoom ? (chatRoom.user1.socketId === socket.id ? chatRoom.user2.socketId : chatRoom.user1.socketId) : null
        });

        io.to(room).emit('systemMessage', {
          message: `A user reported this conversation. Moderators have been notified.`,
          type: 'report'
        });
      } catch (err) {
        logger.error(`Error in report event`, { error: err.message, socketId: socket.id });
      }
    });

    socket.on('disconnect', () => {
      try {
        const user = userSockets.get(socket.id);
        if (user) {
          logger.info(`User disconnected: ${user.name}`);
          userSockets.delete(socket.id);
        }

        // Remove from queue
        matchingService.removeFromQueue(socket.id);

        // Close active chat room
        const roomId = userToRoom.get(socket.id);
        if (roomId) {
          const room = activeChatRooms.get(roomId);
          if (room) {
            room.close();
            io.to(roomId).emit('systemMessage', {
              message: `Your partner has disconnected. This chat has ended.`,
              type: 'disconnect'
            });
            logger.info(`Chat room closed: ${roomId}`);
          }
          userToRoom.delete(socket.id);
        }
      } catch (err) {
        logger.error(`Error in disconnect`, { error: err.message, socketId: socket.id });
      }
    });

    socket.on('error', (error) => {
      logger.error(`Socket error from ${socket.id}`, { error: error.message });
    });
  });

  return { userSockets, activeChatRooms, userToRoom };
};
