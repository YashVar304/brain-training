const OpenAI = require("openai");
const JobRoleFramework = require("../models/jobRoleFramework");
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const generateCareerFramework = async (req, res) => {
  // Validate required fields
  try {
    const { careerPathId, jobRole } = req.body;
    const  userId  = req.user._id;
    if (!userId || !jobRole || !careerPathId) {
      return res.status(400).json({
        error: "Missing required fields: userId, jobRole, or careerPathId",
      });
    }
    const frameworkExists = await JobRoleFramework.findOne({
      userId,
      careerPathId,
      jobRole,
    });

    if (frameworkExists) {
      return res.status(200).json({
        success: true,
        data: {
          framework: frameworkExists.framework,
        },
      });
    } else {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are a JSON data generator designed to create highly structured and accurate cognitive skill frameworks for professional roles. Given a role profile and a standardized list of cognitive skills, you will output a JSON object.
    skills list = ["PLANNING", "SPATIAL_PERCEPTION", "UPDATING", "CONTEXTUALIZED_MEMORY", "DIVIDED_ATTENTION", "AUDITORY_SHORT_TERM_MEMORY", "VISUAL_SHORT_TERM_MEMORY", "SHORT_TERM_MEMORY", "RECOGNITION", "INHIBITION", "VISUAL_MEMORY", "VISUAL_SCANNING", "PROCESSING_SPEED", "EYE_HAND_COORDINATION", "FOCUS_ATTENTION", "AUDITORY_PERCEPTION", "RESPONSE_TIME", "VISUAL_PERCEPTION", "SHIFTING", "NAMING", "WORKING_MEMORY", "ESTIMATION", "WIDTH_FIELD_VIEW"]
    The output should be in JSON format and not markup and should match the following format:
{
  "metadata": {
    "title": "<Role Title> Cognitive Skills Framework",
    "version": "1.0",
    "last_updated": "<YYYY-MM-DD>",
    "scale": {
      "min": 0,
      "max": 800,
      "intervals": {
        "critical": {
          "range": [700, 800],
          "description": "Essential for core job functions"
        },
        "high": {
          "range": [600, 699],
          "description": "Important for job effectiveness"
        },
        "moderate": {
          "range": [400, 599],
          "description": "Beneficial but not critical"
        },
        "low": {
          "range": [0, 399],
          "description": "Minimal impact on job performance"
        }
      }
    },
    "sources": {
      "BLS": "Bureau of Labor Statistics Occupational Outlook Handbook",
      "AACN": "American Association of Colleges of Nursing Competency Standards",
      "WEF": "World Economic Forum Future of Jobs Report",
      "CANTAB": "Cambridge Cognition Assessment",
      "NCSBN": "National Council of State Boards of Nursing Core Competencies"
    }
  },
  "cognitive_skills": {
    "<Skill_Name>": {
      "assessment": {
        "min_score": <int>,
        "priority": "<critical | high | moderate | low>",
        "importance_level": "<essential | important | beneficial | minimal>"
      },
      "context": {
        "primary_uses": ["<use_case_1>", "<use_case_2>"],
        "job_activities": ["<activity_1>", "<activity_2>"]
      },
      "validation": {
        "industry_data": {
          "source": "<source_name>",
          "rating": <int>,
          "related_skills": ["<related_skill_1>", "<related_skill_2>"]
        }
      }
    }
  },
  "skill_relationships": {
    "critical_pairs": [
      {
        "skills": ["<Skill_1>", "<Skill_2>"],
        "synergy_level": "<high | medium | low>",
        "context": "<task_context>"
      }
    ],
    "complementary_groups": [
      {
        "skills": ["<Skill_1>", "<Skill_2>", "<Skill_3>"],
        "context": "<broader_context>"
      }
    ]
  }
}
Instructions Important!:
1. Accept a role profile description and skill list in JSON format.
2. Populate the fields based on the role's requirements, using clear and consistent standards for priorities, contexts, and relationships.
3. Ensure the output is machine-readable and adheres to the defined schema.
4. Show at least 7-8 skills in the output.
5. Use the skill list provided to populate the skills.
6. The output should be well researched and not generic.
7. The output should be in JSON format.`,
          },
          {
            role: "user",
            content: `Create a cognitive skill framework for the role of ${jobRole}. Follow these instructions:   
1. Show at least 7-8 skills in the output.
2. Use the skill list provided to populate the skills.
3. The output should be well researched and not generic.
4. The output should be strictly in JSON format and not markup.`,
          },
        ],
      });
      await JobRoleFramework.create({
        userId,
        careerPathId,
        jobRole,
        framework: JSON.parse(completion.choices[0].message.content),
      });
      return res.status(200).json({
        success: true,
        data: {
          framework: JSON.parse(completion.choices[0].message.content),
        },
      });
    }
  } catch (error) {
    console.error("Error generating career framework:", error);
    return res.status(500).json({
      error: "Failed to generate career framework",
    });
  }
};

module.exports = generateCareerFramework;
