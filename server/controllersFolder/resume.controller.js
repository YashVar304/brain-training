const ResumeModel = require("../modelsFolder/resumeSchema.model.js");
const mongoose = require("mongoose")
const { z } = require("zod");

 const personSchema = z.object({
  // Personal Data
  personalData: z.object({
    firstName: z.string().nullable().optional().describe("The first name of the person"),
    lastName: z.string().nullable().optional().describe("The last name of the person"),
    title: z.string().nullable().optional().describe("The title of the person"),
    email: z.string().nullable().optional().describe("The email address of the person"),
    phone: z.string().nullable().optional().describe("The phone number of the person"),
    location: z.string().nullable().optional().describe("The location of the person"),
    linkedin: z.string().nullable().optional().describe("The LinkedIn profile URL"),
    portfolio: z.string().nullable().optional().describe("The portfolio URL"),
    github: z.string().nullable().optional().describe("The GitHub profile URL"),
    summary: z.string().nullable().optional().describe("A brief summary of the person's profile"),
  }),

  // Education Data
  education: z.array(z.object({
    degree: z.string().nullable().optional().describe("The degree obtained"),
    fieldOfStudy: z.string().nullable().optional().describe("The field of study"),
    institutionName: z.string().nullable().optional().describe("The name of the institution"),
    startDate: z.string().nullable().optional().describe("The start date of the education"),
    endDate: z.string().nullable().optional().describe("The end date of the education"),
    currentlyHere: z.boolean().nullable().optional().describe("Whether the person is currently studying"),
    location: z.string().nullable().optional().describe("The location of the institution"),
    gpa: z.string().nullable().optional().describe("The GPA obtained"),
    relevantCoursework: z.array(z.string().nullable()).nullable().optional().describe("Relevant coursework taken"),
  })).nullable().optional().describe("An array of educational qualifications").optional(),

  // Work Experience Data
  experience: z.array(z.object({
    jobTitle: z.string().nullable().optional().describe("The job title held"),
    companyName: z.string().nullable().optional().describe("The name of the company"),
    startDate: z.string().nullable().optional().describe("The start date of the employment"),
    endDate: z.string().nullable().optional().describe("The end date of the employment"),
    currentlyHere: z.boolean().nullable().optional().describe("Whether the person is currently employed"),
    location: z.string().nullable().optional().describe("The location of the job"),
    jobDescription: z.string().nullable().optional().describe("A description of the job"),
    achievements: z.array(z.string().nullable()).nullable().optional().describe("An array of achievements parsed from jobDescription or bullet points"),
  })).nullable().optional().describe("An array of work experience entries").optional(),

  // Certifications Data
  certifications: z.array(z.object({
    certificationName: z.string().nullable().optional().describe("The name of the certification"),
    issuingOrganization: z.string().nullable().optional().describe("The organization that issued the certification"),
    issueDate: z.string().nullable().optional().describe("The date the certification was issued"),
    expiryDate: z.string().nullable().optional().describe("The expiration date of the certification"),
    noExpirationDate: z.boolean().nullable().optional().describe("Whether the certification has no expiration date"),
    credentialID: z.string().nullable().optional().describe("The credential ID"),
    credentialURL: z.string().nullable().optional().describe("The URL for the credential"),
    credDescription: z.string().nullable().optional().describe("Description of the certification"),
  })).nullable().optional().describe("An array of certifications").optional(),

  // Skills Data
  skills: z.object({
    core: z.array(z.object({
      skill: z.string().nullable().optional().describe("The core skill"),
      proficiency: z.string().nullable().optional().describe("The proficiency level"),
    })).nullable().optional().describe("Core skills").optional(),
    tools: z.array(z.object({
      skill: z.string().nullable().optional().describe("The tool skill"),
      proficiency: z.string().nullable().optional().describe("The proficiency level"),
    })).nullable().optional().describe("Tool skills").optional(),
    soft: z.array(z.object({
      skill: z.string().nullable().optional().describe("The soft skill"),
      proficiency: z.string().nullable().optional().describe("The proficiency level"),
    })).nullable().optional().describe("Soft skills").optional(),
  }).nullable().describe("An object containing different types of skills").optional(),

  // Project Data
  projects: z.array(z.object({
    projectName: z.string().nullable().optional().describe("The name of the project"),
    projectRole: z.string().nullable().optional().describe("The role in the project"),
    startDate: z.string().nullable().optional().describe("The start date of the project"),
    endDate: z.string().nullable().optional().describe("The end date of the project"),
    ongoingProject: z.boolean().nullable().optional().describe("Whether the project is ongoing"),
    projectURL: z.string().nullable().optional().describe("The URL for the project"),
    projectDescription: z.string().nullable().optional().describe("A description of the project"),
    techUsed: z.array(z.string().nullable()).nullable().optional().describe("Technologies used in the project"),
  })).nullable().optional().describe("An array of projects").optional(),
})

const getResumeById = async (req,res)=>{
    const {resumeId} =  req.params;
    try {
        const resume  = await ResumeModel.findById(resumeId)

        if(!resume) {
            return res.status(404).json({message:"Resume not found!", success:false})
        }
         res.status(200).json(resume)
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false})
    }
}

const getAllResumes = async (req, res) => {
    const userId  = req.user.id;
    try {
        if (!mongoose.isValidObjectId(userId)) {
            return res.status(400).json({ message: "Invalid user ID!", success: false });
        }
        const resumes = await ResumeModel.find({ actor: userId });
        if (resumes.length === 0) {
            return res.status(404).json({ message: "No Resume found!", success: false });
        }
        res.status(200).json(resumes);
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false });
    }
}


const updateResumeById = async (req,res)=>{
    const {resumeId} =  req.params;
    const payload = req.body;
    try {
        const resume  = await ResumeModel.findByIdAndUpdate(resumeId, payload, { new: true })

        if(!resume) {
            return res.status(500).json({message:"Error updating resume!", success:false})
        }
         res.status(200).json(resume)
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false})
    }
}

const createResume = async (req,res)=>{
    const payload = req.body;
    const validationResult = personSchema.safeParse(payload);

    if (!validationResult.success) {
        return res.status(400).json({ message: "Invalid data", errors: validationResult.error.errors, success: false });
    }

    try {
        const resume  = await ResumeModel.create({...payload, actor: req.user.id})
        if(!resume) {
            return res.status(500).json({message:"Error saving resume!", success:false})
        }
         res.status(200).json(resume)
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false})
    }
}

const deleteResumeById = async (req,res)=>{
    const {resumeId} =  req.params;
    try {
        const resume  = await ResumeModel.findByIdAndDelete(resumeId)
        if(!resume) {
            return res.status(500).json({message:"Error deleting resume!", success:false})
        }
        res.status(200).json(resume)
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false})
    }
}



module.exports = { getResumeById, updateResumeById, createResume, deleteResumeById, getAllResumes };