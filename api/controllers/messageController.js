const Message = require("../models/MessageModel");
const User = require("../models/UserModel");
const Notification = require("../models/NotificationModel");
const { emitToUser, emitToConversation, isUserOnline } = require("../services/socketService");

// Helper function to generate conversationId from two user IDs
const generateConversationId = (userId1, userId2) => {
  const ids = [userId1.toString(), userId2.toString()].sort();
  return `${ids[0]}_${ids[1]}`;
};

// @desc    Send a message
// @route   POST /api/messages
// @access  Private
exports.sendMessage = async (req, res) => {
  try {
    const { recipient, content } = req.body;

    // Validate required fields
    if (!recipient || !content) {
      return res.status(400).json({
        success: false,
        message: "Recipient and content are required",
      });
    }

    // Validate content is not empty
    if (!content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message content cannot be empty",
      });
    }

    // Check if recipient exists
    const recipientUser = await User.findById(recipient);
    if (!recipientUser) {
      return res.status(404).json({
        success: false,
        message: "Recipient not found",
      });
    }

    // Check if sender and recipient are different
    if (req.user._id.toString() === recipient.toString()) {
      return res.status(400).json({
        success: false,
        message: "Cannot send message to yourself",
      });
    }

    // Generate conversationId
    const conversationId = generateConversationId(req.user._id, recipient);

    // Create message
    const message = await Message.create({
      conversationId,
      sender: req.user._id,
      recipient,
      content: content.trim(),
    });

    // Populate sender and recipient details
    await message.populate("sender", "name role email");
    await message.populate("recipient", "name role email");

    // Create notification for recipient (Requirement 9.2)
    await Notification.create({
      user: recipient,
      type: "message",
      title: "New Message",
      message: `You have a new message from ${req.user.name}`,
      link: `/messages/${conversationId}`,
      metadata: {
        senderId: req.user._id,
        senderName: req.user.name,
        messageId: message._id,
        conversationId,
      },
    });

    // Emit real-time notification if recipient is online
    const recipientOnline = isUserOnline(recipient);
    if (recipientOnline) {
      emitToUser(recipient, 'message:notification', {
        conversationId,
        sender: {
          _id: req.user._id,
          name: req.user.name,
          role: req.user.role
        },
        content: content.trim().substring(0, 50) + (content.trim().length > 50 ? '...' : ''),
        messageId: message._id,
        createdAt: message.createdAt
      });
    }

    res.status(201).json({
      success: true,
      data: message,
    });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Get all conversations for a user
// @route   GET /api/messages/conversations
// @access  Private
exports.getConversations = async (req, res) => {
  try {
    // Get all messages where user is sender or recipient
    const messages = await Message.find({
      $or: [{ sender: req.user._id }, { recipient: req.user._id }],
    })
      .sort("-createdAt")
      .populate("sender", "name role email photo")
      .populate("recipient", "name role email photo");

    // Group messages by conversationId
    const conversationsMap = {};

    messages.forEach((message) => {
      const conversationId = message.conversationId;

      // Determine the other user in the conversation
      const otherUser =
        message.sender._id.toString() === req.user._id.toString()
          ? message.recipient
          : message.sender;

      if (!conversationsMap[conversationId]) {
        // First message in this conversation
        conversationsMap[conversationId] = {
          conversationId,
          otherUser: {
            _id: otherUser._id,
            name: otherUser.name,
            role: otherUser.role,
            email: otherUser.email,
            photo: otherUser.photo,
          },
          lastMessage: {
            _id: message._id,
            content: message.content,
            createdAt: message.createdAt,
            isRead: message.isRead,
            senderId: message.sender._id,
          },
          unreadCount: 0,
        };

        // Count unread messages where current user is recipient
        if (
          message.recipient._id.toString() === req.user._id.toString() &&
          !message.isRead
        ) {
          conversationsMap[conversationId].unreadCount = 1;
        }
      } else {
        // Additional messages in this conversation - only count unread
        if (
          message.recipient._id.toString() === req.user._id.toString() &&
          !message.isRead
        ) {
          conversationsMap[conversationId].unreadCount += 1;
        }
      }
    });

    // Convert map to array
    const conversations = Object.values(conversationsMap);

    res.json({
      success: true,
      count: conversations.length,
      data: conversations,
    });
  } catch (error) {
    console.error("Error getting conversations:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Get messages in a conversation
// @route   GET /api/messages/:conversationId
// @access  Private
exports.getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    // Validate conversationId format (should be userId1_userId2)
    const userIds = conversationId.split("_");
    if (userIds.length !== 2) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID format",
      });
    }

    // Verify that current user is part of this conversation
    if (
      !userIds.includes(req.user._id.toString())
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to view this conversation",
      });
    }

    // Get all messages in this conversation
    const messages = await Message.find({ conversationId })
      .sort("createdAt")
      .populate("sender", "name role email photo")
      .populate("recipient", "name role email photo");

    res.json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    console.error("Error getting messages:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Mark a message as read
// @route   PUT /api/messages/:id/read
// @access  Private
exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the message
    const message = await Message.findById(id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    // Verify that current user is the recipient
    if (message.recipient.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to mark this message as read",
      });
    }

    // Update message if not already read
    if (!message.isRead) {
      message.isRead = true;
      message.readAt = new Date();
      await message.save();

      // Emit read receipt to sender if online
      const senderOnline = isUserOnline(message.sender);
      if (senderOnline) {
        emitToUser(message.sender, 'message:read:receipt', {
          messageId: message._id,
          conversationId: message.conversationId,
          readAt: message.readAt,
          readBy: req.user._id
        });
      }
    }

    res.json({
      success: true,
      message: "Message marked as read",
      data: message,
    });
  } catch (error) {
    console.error("Error marking message as read:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
