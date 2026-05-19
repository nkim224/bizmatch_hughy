export interface Question {
  id: string;
  text: string;
  type: "single" | "multi" | "text" | "slider" | "rank";
  options?: string[];
  nextMap?: Record<string, string>;
  conditional?: string;
}

export interface QuizAnswers {
  [questionId: string]: string | string[];
}

export const START_QUESTION = "q1";

export const questions: Record<string, Question> = {
  q1: {
    id: "q1",
    text: "Where do you want to start?",
    type: "single",
    options: ["Pick a popular category", "Build from scratch"],
    nextMap: {
      "Pick a popular category": "q2a",
      "Build from scratch": "q2b",
    },
  },
  q2a: {
    id: "q2a",
    text: "Which category fits you best?",
    type: "single",
    options: ["Dropshipping", "Clothing brand", "Reselling", "Web/App services", "Local services"],
  },
  q2b: {
    id: "q2b",
    text: "What are you most interested in?",
    type: "single",
    options: ["Product", "Service", "Digital/App"],
    nextMap: {
      "Product": "q2b-1",
      "Service": "q2b-2",
      "Digital/App": "q2b-3",
    },
  },
  "q2b-1": {
    id: "q2b-1",
    text: "Physical good, reselling/upcycling, or digital download?",
    type: "single",
    options: ["Physical good", "Reselling/Upcycling", "Digital download"],
    nextMap: {
      "Physical good": "q3",
      "Reselling/Upcycling": "q3",
      "Digital download": "q3",
    },
  },
  "q2b-2": {
    id: "q2b-2",
    text: "Local, remote, or both?",
    type: "single",
    options: ["Local", "Remote", "Both"],
    nextMap: {
      "Local": "q3",
      "Remote": "q3",
      "Both": "q3",
    },
  },
  "q2b-3": {
    id: "q2b-3",
    text: "SaaS, content, tools, or marketplace?",
    type: "single",
    options: ["SaaS", "Content", "Tools", "Marketplace"],
    nextMap: {
      "SaaS": "q3",
      "Content": "q3",
      "Tools": "q3",
      "Marketplace": "q3",
    },
  },
  q3: {
    id: "q3",
    text: "How much can you start with?",
    type: "single",
    options: ["Under $500", "$500-$2k", "$2k-$5k", "$5k-$10k", "$10k+"],
  },
  q4: {
    id: "q4",
    text: "Hours per week you can commit.",
    type: "single",
    options: ["Under 10 hrs", "10-20 hrs", "20-30 hrs", "30-40 hrs", "Full-time"],
  },
  q5: {
    id: "q5",
    text: "Are you building alone or with others?",
    type: "single",
    options: ["Solo", "With a team"],
  },
  q6: {
    id: "q6",
    text: "How do you prefer to work?",
    type: "single",
    options: ["Online", "In-person", "Both"],
  },
  q7: {
    id: "q7",
    text: "What is your biggest strength?",
    type: "single",
    options: ["Sales", "Creative/Design", "Tech", "Operations", "People/Networking"],
  },
  q8: {
    id: "q8",
    text: "How important is low startup risk to you?",
    type: "slider",
    // nextMap: { "1": "q9", "2": "q9", "3": "q9", "4": "q9", "5": "q9" } // handled by getNextQuestion
  },
  q9: {
    id: "q9",
    text: "Do you already have an audience or network?",
    type: "single",
    options: ["Yes, a large one", "Small but growing", "Starting from zero"],
  },
  q10: {
    id: "q10",
    text: "What matters most to you right now?",
    type: "single",
    options: ["Income ASAP", "Long-term brand", "Flexibility", "Impact"],
  },
  q11: {
    id: "q11",
    text: "What industries or hobbies excite you?",
    type: "text",
  },
  q12: {
    id: "q12",
    text: "Anything you would absolutely not want to do?",
    type: "text",
  },
  q13: {
    id: "q13",
    text: "Tell us your biggest skill out of these. Sales / Creative / Tech / Operations.",
    type: "single",
    options: ["Sales", "Creative", "Tech", "Operations"],
  },
  q14: {
    id: "q14",
    text: "Pick the type of business model you prefer. Local / Online / Hybrid.",
    type: "single",
    options: ["Local", "Online", "Hybrid"],
  },
};

export function getNextQuestion(currentId: string, answer: string, answers: QuizAnswers): string | null {
  const question = questions[currentId];
  if (!question) return null;

  if (question.nextMap) {
    // If nextMap is defined, use it
    const next = question.nextMap[answer];
    if (next) return next;
    // If not found, fallback to first value if all same
    const values = Object.values(question.nextMap);
    if (values.length > 0 && new Set(values).size === 1) {
      return values[0];
    }
    return null;
  }

  // Hardcoded fallback for linear flow
  const linearFlow: Record<string, string | null> = {
    q1: answer === "Pick a popular category" ? "q2a" : "q2b",
    q2a: "q3",
    q2b: answer === "Product" ? "q2b-1" : answer === "Service" ? "q2b-2" : "q2b-3",
    "q2b-1": "q3",
    "q2b-2": "q3",
    "q2b-3": "q3",
    q3: "q4",
    q4: "q5",
    q5: "q6",
    q6: "q7",
    q7: "q8",
    q8: "q9",
    q9: "q10",
    q10: "q11",
    q11: "q12",
    q12: "q13",
    q13: "q14",
    q14: null,
  };
  return linearFlow[currentId] ?? null;
}

export function getAllQuestionIds(): string[] {
  // We return a flat list of all question IDs in the order they might be encountered.
  // Since the flow is conditional, we just return all keys in the order defined.
  return Object.keys(questions);
}

export function getTotalQuestions(answers: QuizAnswers): number {
  // We'll compute the length of the path by following the flow from start until null.
  let count = 0;
  let currentId: string | null = START_QUESTION;
  const visited = new Set<string>();
  while (currentId && !visited.has(currentId)) {
    visited.add(currentId);
    count++;
    const answer = answers[currentId];
    if (answer === undefined) break; // cannot proceed without answer
    const next = getNextQuestion(currentId, answer as string, answers);
    currentId = next;
  }
  return count;
}

export interface BusinessIdea {
  title: string;
  description: string;
  whyFits: string[];
}

export function generateMockIdeas(answers: QuizAnswers): BusinessIdea[] {
  const category = answers["q1"] as string;
  const type = answers["q2b"] as string || answers["q2a"] as string;
  const budget = answers["q3"] as string;
  const hours = answers["q4"] as string;
  const risk = answers["q8"] as string; // slider 1-5
  const strength = answers["q7"] as string;
  const audience = answers["q9"] as string;
  const passion = answers["q11"] as string || "";
  const dealbreakers = answers["q12"] as string || "";

  // Helper to create a sentence max 9 words
  const makeSentence = (words: string): string => {
    const split = words.split(" ");
    if (split.length <= 9) return words;
    return split.slice(0, 9).join(" ") + "...";
  };

  const ideas: BusinessIdea[] = [];

  // Idea 1: Based on category and strength
  if (category === "Pick a popular category") {
    if (type === "Clothing brand" && strength === "Creative/Design") {
      ideas.push({
        title: "Eco-Friendly Streetwear Line",
        description: makeSentence("Create sustainable streetwear using recycled materials and organic cotton."),
        whyFits: [
          makeSentence(`Matches your ${strength.toLowerCase()} strength in fashion design.`),
          makeSentence(`Fits ${hours.toLowerCase()} weekly commitment with outsourced production.`),
          makeSentence(`Aligns with ${budget.toLowerCase()} budget using print-on-demand services.`),
        ],
      });
    } else if (type === "Reselling" && strength === "Sales") {
      ideas.push({
        title: "Vintage Electronics Refurbisher",
        description: makeSentence("Source used electronics, refurbish them, and sell on eBay and Facebook Marketplace."),
        whyFits: [
          makeSentence(`Leverages your ${strength.toLowerCase()} skills for profitable flips.`),
          makeSentence(`Ideal for ${hours.toLowerCase()} weekly with weekend sourcing.`),
          makeSentence(`Starts under ${budget.toLowerCase()} with minimal tools needed.`),
        ],
      });
    } else {
      ideas.push({
        title: `Online ${type} Consultancy`,
        description: makeSentence(`Offer specialized consulting services in ${type.toLowerCase()} for small businesses.`),
        whyFits: [
          makeSentence(`Uses your ${strength.toLowerCase()} expertise to advise clients.`),
          makeSentence(`Flexible ${hours.toLowerCase()} schedule with remote work.`),
          makeSentence(`Low-cost startup under ${budget.toLowerCase()} using digital tools.`),
        ],
      });
    }
  } else {
    // Build from scratch path
    if (type === "Product" && strength === "Tech") {
      ideas.push({
        title: "Smart Home Device for Pet Care",
        description: makeSentence("Develop IoT device that monitors pet health and activity via mobile app."),
        whyFits: [
          makeSentence(`Combines your ${strength.toLowerCase()} background with product innovation.`),
          makeSentence(`Scales with ${hours.toLowerCase()} weekly through phased development.`),
          makeSentence(`Fits ${budget.toLowerCase()} budget using prototype iterations.`),
        ],
      });
    } else if (type === "Service" && strength === "People/Networking") {
      ideas.push({
        title: "Local Business Networking Events",
        description: makeSentence("Host monthly networking events for small business owners in your city."),
        whyFits: [
          makeSentence(`Utilizes your ${strength.toLowerCase()} to build valuable connections.`),
          makeSentence(`Fits ${hours.toLowerCase()} weekly with evening/weekend events.`),
          makeSentence(`Starts under ${budget.toLowerCase()} using free venues and sponsorships.`),
        ],
      });
    } else if (type === "Digital/App" && strength === "Creative/Design") {
      ideas.push({
        title: "Niche Mobile App for Hobbyists",
        description: makeSentence("Create mobile app serving enthusiasts in your passion area with tools and community."),
        whyFits: [
          makeSentence(`Leverages your ${strength.toLowerCase()} skills for engaging UI/UX design.`),
          makeSentence(`Adapts to ${hours.toLowerCase()} weekly with agile development sprints.`),
          makeSentence(`Built on ${budget.toLowerCase()} budget using no-code/low-code platforms.`),
        ],
      });
    } else {
      ideas.push({
        title: `Freelance ${type} Specialist`,
        description: makeSentence(`Provide specialized ${type.toLowerCase()} services to clients via freelance platforms.`),
        whyFits: [
          makeSentence(`Capitalizes on your ${strength.toLowerCase()} expertise in ${type.toLowerCase()}.`),
          makeSentence(`Offers ${hours.toLowerCase()} flexibility with remote work options.`),
          makeSentence(`Requires minimal startup under ${budget.toLowerCase()} using existing tools.`),
        ],
      });
    }
  }

  // Idea 2: Based on passion and audience
  if (passion) {
    ideas.push({
      title: `${passion.trim()} Subscription Box`,
      description: makeSentence(`Curate monthly boxes of unique items related to ${passion.toLowerCase()} for enthusiasts.`),
      whyFits: [
        makeSentence(`Turns your passion for ${passion.toLowerCase()} into a recurring revenue business.`),
        makeSentence(`Scales with ${hours.toLowerCase()} weekly using fulfillment services.`),
        makeSentence(`Starts under ${budget.toLowerCase()} with dropshipping suppliers.`),
      ],
    });
  } else {
    ideas.push({
      title: "AI-Powered Local Service Matcher",
      description: makeSentence("Build app connecting customers with local service providers using AI recommendations."),
      whyFits: [
        makeSentence(`Uses tech to solve local service discovery problems efficiently.`),
        makeSentence(`Fits ${hours.toLowerCase()} weekly with remote development and local partnerships.`),
        makeSentence(`Launches under ${budget.toLowerCase()} using open-source AI tools and cloud hosting.`),
      ],
    });
  }

  // Idea 3: Based on risk and budget
  const riskLevel = parseInt(risk) || 3;
  if (riskLevel <= 2) {
    ideas.push({
      title: "Print-on-Demand Merchandise Store",
      description: makeSentence("Sell custom-designed apparel and accessories without inventory using POD services."),
      whyFits: [
        makeSentence(`Minimizes risk with no upfront inventory under ${budget.toLowerCase()} budget.`),
        makeSentence(`Fits ${hours.toLowerCase()} weekly with automated order fulfillment.`),
        makeSentence(`Leverages creative strengths for unique designs in trending niches.`),
      ],
    });
  } else if (riskLevel >= 4) {
    ideas.push({
      title: "Real Estate Photography & Videography",
      description: makeSentence("Provide high-quality visual content for property listings and virtual tours."),
      whyFits: [
        makeSentence(`Utilizes technical skills for professional equipment and editing software.`),
        makeSentence(`Scales with ${hours.toLowerCase()} weekly through booking systems and editing outsourcing.`),
        makeSentence(`Requires moderate investment under ${budget.toLowerCase()} for gear and licensing.`),
      ],
    });
  } else {
    ideas.push({
      title: "B2B Lead Generation Service",
      description: makeSentence("Help businesses find qualified leads through targeted outreach and data enrichment."),
      whyFits: [
        makeSentence(`Applies sales and operations strengths to deliver consistent lead quality.`),
        makeSentence(`Adapts to ${hours.toLowerCase()} weekly with automation tools and virtual assistants.`),
        makeSentence(`Starts under ${budget.toLowerCase()} using LinkedIn Sales Navigator and email tools.`),
      ],
    });
  }

  // Ensure we have exactly 3 ideas
  while (ideas.length < 3) {
    ideas.push({
      title: "Digital Marketing Agency for Local Businesses",
      description: makeSentence("Provide SEO, social media, and advertising services to improve local business visibility."),
      whyFits: [
        makeSentence(`Combines marketing strengths with local business knowledge for effective campaigns.`),
        makeSentence(`Fits ${hours.toLowerCase()} weekly with remote client management and reporting.`),
        makeSentence(`Launches under ${budget.toLowerCase()} using free analytics tools and ad credits.`),
      ],
    });
  }

  return ideas.slice(0, 3);
}