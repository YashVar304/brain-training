const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const { ChatOpenAI } = require('@langchain/openai');
const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");
const { ChatPromptTemplate } = require("@langchain/core/prompts");
require('dotenv').config();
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

const feedbackSchema = z.object({
  score: z.number().describe("The total feedback score"),
  details: z.object({
    keyword_relevance: z.object({
        score: z.number().min(0).max(20).nullable().optional().describe("Score for keyword relevance"),
        suggestion: z.string().nullable().optional().describe("Suggestions for improving keyword relevance")
    }).nullable().optional().describe("Keyword relevance score and suggestions"),
    grammar_and_punctuation: z.object({
        score: z.number().min(0).max(20).nullable().optional().describe("Score for grammar and punctuation"),
        suggestion: z.string().nullable().optional().describe("Suggestions for improving grammar and punctuation")
    }).nullable().optional().describe("Grammar and punctuation score and suggestions"),
    formatting: z.object({
        score: z.number().min(0).max(20).nullable().optional().describe("Score for formatting"),
        suggestion: z.string().nullable().optional().describe("Suggestions for improving formatting")
    }).nullable().optional().describe("Formatting score and suggestions"),
    section_organization: z.object({
        score: z.number().min(0).max(10).nullable().optional().describe("Score for section organization"),
        suggestion: z.string().nullable().optional().describe("Suggestions for improving section organization")
    }).nullable().optional().describe("Section organization score and suggestions"),
  }).nullable().optional().describe("Detailed scores for various parameters"),
  feedback: z.array(z.object({
    sectionName: z.string().describe("The name of the section"),
    sectionScore: z.number().describe("The score for the specific section"),
    suggestions: z.array(z.string()).nullable().optional().describe("Feedback comments for the section"),
  })).describe("An array of feedback objects for each section"),
});

const llm = new ChatOpenAI({
    model: "gpt-4o-mini",
    temperature: 0
});

function calculateAverage(data) {
    let totalScore = 0;
    let count = 0;
  
    // Normalize "details" scores (out of 20) to a scale of 100
    if (data.details) {
      for (const key in data.details) {
        const detail = data.details[key];
        if (detail.score !== undefined) {
          totalScore += (detail.score / 20) * 100; // Normalize to 100
          count++;
        }
      }
    }
  
    // Include "feedback" scores (already out of 100)
    if (data.feedback) {
      data.feedback.forEach((section) => {
        if (section.sectionScore !== undefined) {
          totalScore += section.sectionScore;
          count++;
        }
      });
    }
  
    // Avoid division by zero
    if (count === 0) return 0;
  
    // Calculate average
    return totalScore / count;
}
  
const processResumeWithLangChain = async (content) => {
      // Split text into chunks
      const splitter = new RecursiveCharacterTextSplitter({
          chunkSize: 10,
          chunkOverlap: 1,
        });
        
        const output = await splitter.createDocuments([content]);
        
        const promptTemplate = ChatPromptTemplate.fromMessages([
          [
              "system",
              `You are an expert extraction algorithm. 
              Your task is to extract relevant information from the provided text based on the following schema. 
              Ensure that you adhere to the data types and descriptions specified for each field. 
              If a field is not present in the text, return null for that field and make sure to convert any date into YYYY-MM format and if MM or month is no present then set YYYY-01. 
              The schema is as follows:
              
              1. **Personal Data**
              - firstName: string (nullable, optional) - The first name of the person
              - lastName: string (nullable, optional) - The last name of the person
              - title: string (nullable, optional) - The title of the person
              - email: string (nullable, optional) - The email address of the person
              - phone: string (nullable, optional) - The phone number of the person
              - location: string (nullable, optional) - The location of the person
              - linkedin: string (nullable, optional) - The LinkedIn profile URL
              - portfolio: string (nullable, optional) - The portfolio URL
              - github: string (nullable, optional) - The GitHub profile URL
              - summary: string (nullable, optional) - A brief summary of the person's profile
  
              2. **Education Data**
              - education: array of objects (nullable, optional) - An array of educational qualifications
                  - degree: string (nullable, optional) - The degree obtained
                  - fieldOfStudy: string (nullable, optional) - The field of study
                  - institutionName: string (nullable, optional) - The name of the institution
                  - startDate: string (nullable, optional) - The start date of the education
                  - endDate: string (nullable, optional) - The end date of the education
                  - currentlyHere: boolean (nullable, optional) - Whether the person is currently studying or no endDate is provided
                  - location: string (nullable, optional) - The location of the institution
                  - gpa: string (nullable, optional) - The GPA obtained
                  - relevantCoursework: array of strings (nullable, optional) - Relevant coursework taken
  
              3. **Work Experience Data**
              - experience: array of objects (nullable, optional) - An array of work experience entries
                  - jobTitle: string (nullable, optional) - The job title held
                  - companyName: string (nullable, optional) - The name of the company
                  - startDate: string (nullable, optional) - The start date of the employment
                  - endDate: string (nullable, optional) - The end date of the employment
                  - currentlyHere: boolean (nullable, optional) - Whether the person is currently employed or no endDate is provided
                  - location: string (nullable, optional) - The location of the job
                  - jobDescription: string (nullable, optional) - A description of the job
                  - achievements: array of strings (nullable, optional) - An array of achievements parsed from job description or any bullet points described in experience section for that job
  
              4. **Certifications Data**
              - certifications: array of objects (nullable, optional) - An array of certifications
                  - certificationName: string (nullable, optional) - The name of the certification
                  - issuingOrganization: string (nullable, optional) - The organization that issued the certification
                  - issueDate: string (nullable, optional) - The date the certification was issued
                  - expiryDate: string (nullable, optional) - The expiration date of the certification
                  - noExpirationDate: boolean (nullable, optional) - Whether the certification has no expiration date or no expiryDate is provided
                  - credentialID: string (nullable, optional) - The credential ID
                  - credentialURL: string (nullable, optional) - The URL for the credential
                  - credDescription: string (nullable, optional) - Description of the certification
  
              5. **Skills Data**
              - skills: object (nullable, optional) - An object containing different types of skills categorised as core for core skills, tool as tools used and soft as in soft skills
                  - core: array of objects (nullable, optional) - Core skills
                  - tools: array of objects (nullable, optional) - Tool skills
                  - soft: array of objects (nullable, optional) - Soft skills
  
  
              6. **Project Data**
              - projects: array of objects (nullable, optional) - An array of projects
                  - projectName: string (nullable, optional) - The name of the project
                  - projectRole: string (nullable, optional) - The role in the project
                  - startDate: string (nullable, optional) - The start date of the project
                  - endDate: string (nullable, optional) - The end date of the project
                  - ongoingProject: boolean (nullable, optional) - Whether the project is ongoing or no endDate is provided
                  - projectURL: string (nullable, optional) - The URL for the project
                  - projectDescription: string (nullable, optional) - A description of the project
                  - techUsed: array of strings (nullable, optional) - Technologies used in the project
  
              Please extract the information from the text provided in the 'human' message and return it in the specified format.`
          ],
          ["human", "{text}"],
        ]);
  
        const structured_llm = llm.withStructuredOutput(personSchema);
        const prompt = await promptTemplate.invoke({
          text: output,
        });
        const res = await structured_llm.invoke(prompt);
        return res;
};
  
const evaluateResumeWithAI = async (parsedDataJSON) => {
    const parsedData = JSON.stringify(parsedDataJSON)
      const splitter = new RecursiveCharacterTextSplitter({
          chunkSize: 10,
          chunkOverlap: 1,
        });
        const output = await splitter.createDocuments([parsedData]);
        
        // const promptTemplate = ChatPromptTemplate.fromMessages([
        //   [
        //       "system",
        //       `You are a career coach providing feedback on resumes. Analyze the following resume data and provide feedback to improve it.
        //        Include feedback categorized into sections such as Education, Work Experience, Skills, Projects, and Certifications. Check for grammatical 
        //        Provide the response as JSON in the following schema:
  
        //       - TotalScore: The total feedback score based on ats and other resume parsers
        //       - feedback: An array of feedback objects for each section where each object contains sectionName, sectionScore and an array of comments, this array of comments points out things to improve in that resume
  
        //       Please extract the information from the text provided in the 'human' message and return it in the specified format.`
        //   ],
        //   ["human", "{text}"],
        // ]);
        const promptTemplate = ChatPromptTemplate.fromMessages([
          [
              "system",
              `You are an expert career coach and ATS evaluator. Analyze the following parsed resume data and perform the following tasks:
              ### Task 1: score
              Provide a detailed score (between 0 and 100) based on the following parameters:
              1. **Keyword Relevance**: How well the keywords in the resume match the target job or industry.
              2. **Grammar and Punctuation**: Check for grammatical errors, punctuation, and spelling mistakes.
              3. **Formatting**: Assess clarity, consistency, and professional formatting (e.g., bullet points, font styles, spacing).
              4. **Achievements**: Evaluate the presence of quantifiable achievements (e.g., percentages, numbers, results).
              5. **Section Organization**: Check whether sections like Education, Work Experience, Skills, and Projects are well-structured and complete.
              6. **Relevance**: Ensure the resume content is tailored to the target job or industry.
  
              ### Task 2: Categorized Feedback
              Give actionable feedback in a categorized format and include score for each section. Use the following sections:
              - **Personal Information**: Ensure that contact details, LinkedIn profile, Portfolio link, Professional Summary(summary), Professional title(title), ignore email errors and other personal information are clear and professional.
              - **Education**: Suggestions to enhance or clarify this section.
              - **Experience**: Advice to improve how achievements, responsibilities, or quantifiable results are presented.
              - **Skills**: Suggestions for adding or refining technical and soft skills.
              - **Projects**: Feedback on clarity, relevance, and tools/technologies mentioned.
              - **Certifications**: Advice on additional certifications or presentation improvements.
              - **General**: General feedback on formatting, grammar, and overall structure.
  
              ### Response Format
              Provide the response in this structure:
              - feedback: An array of feedback objects for each section where each object contains sectionName, sectionScore 0-100 and an array of suggestions, this array of comments points out things to improve in that resume
              - details: An object containing scores and suggestions based on the following keyword_relevance, grammar_and_punctuation, formatting, section_organization,
              - score: The total average of all the scores from feedback sectionScores 0-100
  
              ### Parsed Resume Data
             Please extract the information from the text provided in the 'human' message and return it in the specified format.`
          ],
          ["human", "{text}"],
        ]);
  
        const structured_llm = llm.withStructuredOutput(feedbackSchema);
        const prompt = await promptTemplate.invoke({
          text: output,
        });
        const res = await structured_llm.invoke(prompt);
        console.log(res)
        return res;
};

const parseResumeAndEvaluate =  async (req, res) => {
    try {
        const filePath = req.file.path;

        if (!fs.existsSync(filePath)) {
            return res.status(400).json({ success: false, message: 'File not found', error: 'The uploaded file does not exist.' });
        }

        // Check file extension
        const fileExtension = path.extname(req.file.originalname).toLowerCase();
        let fileContent;

        if (fileExtension === '.pdf') {
            const dataBuffer = fs.readFileSync(filePath);
            const pdfData = await pdfParse(dataBuffer);
            fileContent = pdfData.text;
        } else {
            return res.status(400).json({ success: false, message: 'Invalid file type', error: 'Only PDF and text files are supported.' });
        }

        const parsedData = await processResumeWithLangChain(fileContent);
        const evaluation = await evaluateResumeWithAI(parsedData); 
        fs.unlinkSync(filePath);
        const averageScore = calculateAverage({
          details:evaluation.details,
          feedback:evaluation.feedback
        })

        res.json({ success: true, data: parsedData, evaluation: {...evaluation, totolScore:averageScore} }); 
    } catch (error) {
        console.error('Error processing resume:', error);
        res.status(500).json({ success: false, message: 'Failed to process resume', error: error.message });
    }
}

const parseResume =  async (req, res) => {
    try {
        const filePath = req.file.path;

        if (!fs.existsSync(filePath)) {
            return res.status(400).json({ success: false, message: 'File not found', error: 'The uploaded file does not exist.' });
        }

        // Check file extension
        const fileExtension = path.extname(req.file.originalname).toLowerCase();
        let fileContent;

        if (fileExtension === '.pdf') {
            const dataBuffer = fs.readFileSync(filePath);
            const pdfData = await pdfParse(dataBuffer);
            fileContent = pdfData.text;
        } else {
            return res.status(400).json({ success: false, message: 'Invalid file type', error: 'Only PDF and text files are supported.' });
        }

        const parsedData = await processResumeWithLangChain(fileContent);

        fs.unlinkSync(filePath);
        res.json({ success: true, data: parsedData }); 
    } catch (error) {
        console.error('Error processing resume:', error);
        res.status(500).json({ success: false, message: 'Failed to process resume', error: error.message });
    }
}

const evaluateResume =  async (req, res) => {
    const {resumeData} = req.body;
    try {
        const evaluation = await evaluateResumeWithAI(resumeData); 
        const averageScore = calculateAverage({
          details:evaluation.details,
          feedback:evaluation.feedback
        })

        res.json({ success: true, evaluation: {...evaluation, totolScore:averageScore} }); 
    } catch (error) {
        console.error('Error processing resume:', error);
        res.status(500).json({ success: false, message: 'Failed to process resume', error: error.message });
    }
}


module.exports = { parseResume, evaluateResume, parseResumeAndEvaluate, personSchema };
