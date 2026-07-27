import Notification from "../models/Notification.js";

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(100);
    return res.json({ success: true, notifications });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Unable to load notifications" });
  }
};

export const markNotificationsRead = async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.params.notificationId !== "all") filter._id = req.params.notificationId;
    const result = await Notification.updateMany(filter, { $set: { isRead: true } });
    return res.json({ success: true, updated: result.modifiedCount });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Invalid notification request" });
  }
};
