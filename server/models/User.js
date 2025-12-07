/**
 * User Model
 * Represents a user in the chat system
 */
class User {
  constructor(socketId, userData) {
    this.socketId = socketId;
    this.name = String(userData.name || '').slice(0, 50);
    this.email = String(userData.email || '').slice(0, 100);
    this.age = userData.age ? parseInt(userData.age) : null;
    this.mood = String(userData.mood || 'neutral');
    this.reasonForChat = String(userData.reasonForChat || '').slice(0, 500);
    this.interests = String(userData.interests || '').slice(0, 200);
    this.context = String(userData.context || '').slice(0, 300);
    this.isListener = !!userData.isListener;
    this.listenerExperience = String(userData.listenerExperience || '').slice(0, 500);
    this.earnings = 0;
    this.createdAt = new Date();
    this.sessionDuration = 0;
    this.messagesCount = 0;
    this.lastActivity = new Date();
  }

  validate() {
    const errors = [];
    if (!this.name.trim()) errors.push('Name is required');
    if (!this.reasonForChat.trim()) errors.push('Reason for chat is required');
    if (!this.interests.trim()) errors.push('Interests are required');
    if (this.email && !this.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      errors.push('Invalid email format');
    }
    if (this.age && (this.age < 13 || this.age > 120)) {
      errors.push('Age must be between 13 and 120');
    }
    return { isValid: errors.length === 0, errors };
  }

  toJSON() {
    return {
      socketId: this.socketId,
      name: this.name,
      age: this.age,
      mood: this.mood,
      isListener: this.isListener,
      earnings: this.earnings,
      messagesCount: this.messagesCount,
      createdAt: this.createdAt
    };
  }
}

module.exports = User;
