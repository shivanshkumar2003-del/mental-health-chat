/**
 * Matching Service
 * Handles user matching based on interests
 */
const logger = require('../utils/logger');

class MatchingService {
  constructor() {
    this.waitingQueue = [];
  }

  calculateMatchScore(user1, user2) {
    const interests1 = this.parseInterests(user1.interests);
    const interests2 = this.parseInterests(user2.interests);
    
    const commonInterests = interests1.filter(i => interests2.includes(i)).length;
    const totalInterests = new Set([...interests1, ...interests2]).size;
    
    // Boost score if one is listener and other needs listening
    let score = commonInterests;
    if ((user1.isListener && !user2.isListener) || (!user1.isListener && user2.isListener)) {
      score += 2;
    }
    
    return { score, commonInterests, totalInterests };
  }

  parseInterests(interestStr) {
    if (!interestStr) return [];
    return interestStr
      .toLowerCase()
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
  }

  findBestMatch(newUser) {
    if (this.waitingQueue.length === 0) return null;

    let bestMatch = null;
    let maxScore = -1;
    let bestMatchIndex = -1;

    this.waitingQueue.forEach((user, index) => {
      const { score } = this.calculateMatchScore(newUser, user);
      if (score > maxScore) {
        maxScore = score;
        bestMatch = user;
        bestMatchIndex = index;
      }
    });

    if (bestMatch) {
      this.waitingQueue.splice(bestMatchIndex, 1);
      logger.info(`Match found: ${newUser.name} <-> ${bestMatch.name} (score: ${maxScore})`);
    }

    return bestMatch;
  }

  addToQueue(user) {
    this.waitingQueue.push(user);
    logger.info(`User ${user.name} added to queue. Queue size: ${this.waitingQueue.length}`);
  }

  removeFromQueue(socketId) {
    const index = this.waitingQueue.findIndex(u => u.socketId === socketId);
    if (index !== -1) {
      this.waitingQueue.splice(index, 1);
      logger.info(`User removed from queue. Queue size: ${this.waitingQueue.length}`);
    }
  }

  getQueueSize() {
    return this.waitingQueue.length;
  }

  clearQueue() {
    this.waitingQueue = [];
  }
}

module.exports = new MatchingService();
