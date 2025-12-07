/**
 * ChatRoom Model
 * Represents a matched chat session between two users
 */
class ChatRoom {
  constructor(user1, user2) {
    this.id = `${user1.socketId}#${user2.socketId}`;
    this.user1 = user1;
    this.user2 = user2;
    this.createdAt = new Date();
    this.messages = [];
    this.isActive = true;
    this.matchScore = 0;
  }

  addMessage(senderId, message, timestamp = new Date()) {
    this.messages.push({
      senderId,
      message: String(message).slice(0, 2000),
      timestamp,
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    });
  }

  close() {
    this.isActive = false;
    this.closedAt = new Date();
  }

  getDuration() {
    const endTime = this.closedAt || new Date();
    return (endTime - this.createdAt) / 1000; // in seconds
  }

  toJSON() {
    return {
      id: this.id,
      user1: this.user1.toJSON(),
      user2: this.user2.toJSON(),
      messageCount: this.messages.length,
      duration: this.getDuration(),
      createdAt: this.createdAt,
      isActive: this.isActive
    };
  }
}

module.exports = ChatRoom;
