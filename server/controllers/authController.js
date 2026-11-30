import User from "../models/User.js";

// Firebase performs sign-up and sign-in. This endpoint syncs the verified profile to MongoDB.
export async function syncProfile(req, res) {
  try {
    const user = await User.findOneAndUpdate(
      { firebaseUid: req.user.uid },
      {
        firebaseUid: req.user.uid,
        email: req.user.email,
        displayName: req.user.name
      },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ message: "Profile synced", user });
  } catch (error) {
    res.status(500).json({ message: "Could not sync user profile." });
  }
}
