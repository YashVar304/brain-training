const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    actor: { type: mongoose.Schema.Types.ObjectId, ref: 'userProfiles' },
    title:String,
    resumeTags:{type:[{type:String}]},
    // Personal Data
    personalData: {
      firstName: { type: String, default: null },
      lastName: { type: String, default: null },
      title: { type: String, default: null },
      email: { type: String, default: null },
      phone: { type: String, default: null },
      location: { type: String, default: null },
      linkedin: { type: String, default: null },
      portfolio: { type: String, default: null },
      github: { type: String, default: null },
      summary: { type: String, default: null },
    },

    // Education Data
    education: [
      {
        degree: { type: String, default: null },
        fieldOfStudy: { type: String, default: null },
        institutionName: { type: String, default: null },
        startDate: { type: String, default: null },
        endDate: { type: String, default: null },
        currentlyHere: { type: Boolean, default: null },
        location: { type: String, default: null },
        gpa: { type: String, default: null },
        relevantCoursework: [{ type: String, default: null }],
      },
    ],

    // Work Experience Data
    experience: [
      {
        jobTitle: { type: String, default: null },
        companyName: { type: String, default: null },
        startDate: { type: String, default: null },
        endDate: { type: String, default: null },
        currentlyHere: { type: Boolean, default: null },
        location: { type: String, default: null },
        jobDescription: { type: String, default: null },
        achievements: [{ type: String, default: null }],
      },
    ],

    // Certifications Data
    certifications: [
      {
        certificationName: { type: String, default: null },
        issuingOrganization: { type: String, default: null },
        issueDate: { type: String, default: null },
        expiryDate: { type: String, default: null },
        noExpirationDate: { type: Boolean, default: null },
        credentialID: { type: String, default: null },
        credentialURL: { type: String, default: null },
        credDescription: { type: String, default: null },
      },
    ],

    // Skills Data
    skills: {
      core: [
        {
          skill: { type: String, default: null },
          proficiency: { type: String, default: null },
        },
      ],
      tools: [
        {
          skill: { type: String, default: null },
          proficiency: { type: String, default: null },
        },
      ],
      soft: [
        {
          skill: { type: String, default: null },
          proficiency: { type: String, default: null },
        },
      ],
    },

    // Project Data
    projects: [
      {
        projectName: { type: String, default: null },
        projectRole: { type: String, default: null },
        startDate: { type: String, default: null },
        endDate: { type: String, default: null },
        ongoingProject: { type: Boolean, default: null },
        projectURL: { type: String, default: null },
        projectDescription: { type: String, default: null },
        techUsed: [{ type: String, default: null }],
      },
    ],
    selectedTemplate: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

resumeSchema.virtual('id').get(function () {
  return this._id;
});

const ResumeModel = mongoose.model('Resume', resumeSchema);
module.exports = ResumeModel;