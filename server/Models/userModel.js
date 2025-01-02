const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: function (v) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: (props) => `${props.value} is not a valid email address!`,
      },
    },
    phone: {
      type: String,
      trim: true,
      validate: {
        validator: function (v) {
          return /^\+?[1-9]\d{1,14}$/.test(v); // E.164 phone number format
        },
        message: (props) => `${props.value} is not a valid phone number!`,
      },
    },
    location: {
      type: String,
      trim: true,
    },
    linkedin: {
      type: String,
      trim: true,
      validate: {
        validator: function (v) {
          return /^https?:\/\/(www\.)?linkedin\.com\/.*$/.test(v);
        },
        message: (props) => `${props.value} is not a valid LinkedIn URL!`,
      },
    },
    portfolio: {
      type: String,
      trim: true,
      validate: {
        validator: function (v) {
          return /^https?:\/\/.+$/.test(v);
        },
        message: (props) => `${props.value} is not a valid URL!`,
      },
    },
    github: {
      type: String,
      trim: true,
      validate: {
        validator: function (v) {
          return /^https?:\/\/(www\.)?github\.com\/.*$/.test(v);
        },
        message: (props) => `${props.value} is not a valid GitHub URL!`,
      },
    },
    summary: {
      type: String,
      trim: true,
    },
    education: [
      {
        id: {
          type: Number,
          required: true,
        },
        degree: {
          type: String,
          trim: true,
        },
        fieldOfStudy: {
          type: String,
          trim: true,
        },
        institutionName: {
          type: String,
          trim: true,
        },
        startDate: {
          type: Date,
        },
        endDate: {
          type: Date,
        },
        currentlyHere: {
          type: Boolean,
          default: false,
        },
        location: {
          type: String,
          trim: true,
        },
        gpa: {
          type: String,
          trim: true,
        },
        courseInput: {
          type: String,
          trim: true,
        },
        relevantCoursework: {
          type: [String], // Array of strings for relevant coursework
          default: [],
        },
      },
    ],
    workExperience: [
      {
        id: {
          type: Number,
          required: true,
        },
        jobTitle: {
          type: String,
          trim: true,
        },
        companyName: {
          type: String,
          trim: true,
        },
        startDate: {
          type: Date,
        },
        endDate: {
          type: Date,
        },
        currentlyHere: {
          type: Boolean,
          default: false,
        },
        location: {
          type: String,
          trim: true,
        },
        jobDescription: {
          type: String,
          trim: true,
        },
        achievementInput: {
          type: String,
          trim: true,
        },
        achievements: {
          type: [String], // Array of strings for achievements
          default: [],
        },
      },
    ],
  },
  {
    timestamps: true, // Adds `createdAt` and `updatedAt` fields
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
