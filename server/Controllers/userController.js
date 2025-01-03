const User = require("../Models/userModel");



exports.createUser = async (req, res) => {
  try {
    const userData = req.body;
    const { email } = userData;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Check if the user already exists by email
    let user = await User.findOne({ email });

    if (user) {
      // User exists; update their data
      user = await User.findOneAndUpdate({ email }, userData, {
        new: true, // Return the updated document
        runValidators: true, // Validate the updated fields
      });

      return res.status(200).json({
        message: "User updated successfully",
        userId:user._id,
      });
    }

    // User does not exist; create a new one
    user = new User(userData);
    await user.save();

    res.status(201).json({
      message: "User created successfully",
      userId: user._id,
    });
  } catch (err) {
    console.error("Error creating or updating user:", err);
    res.status(500).json({
      message: "Error creating or updating user",
      error: err.message,
    });
  }
};



exports.getUserById = async (req, res) => {
  try {
    const userId = req.params.id;

    // Find the user by ID
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Send user data as a response
    res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({
      message: "Error fetching user",
      error: err.message,
    });
  }
};


