const academy = "https://www.vlslawacademy.com";

export const site = {
  name: "VLS Law Academy",
  title: "Tamil Nadu Civil Judge Coaching | VLS Law Academy, Chennai",
  description: "Explore VLS Civil Judge coaching for Prelims, Mains and Viva Voce. Learn through questions, weekly tests and module-end mocks. Enquire about online and Chennai batches.",
  address: "No. 1910, 2nd Floor, H Block, 5th Street, 12th Main Road, Anna Nagar West, Chennai, Tamil Nadu 600040.",
  phones: [
    { label: "+91 95002 07811", href: "tel:+919500207811" },
    { label: "+91 95000 25216", href: "tel:+919500025216" },
  ],
  navigation: [
    { label: "Programme", href: "#programme" },
    { label: "How You’ll Learn", href: "#how-youll-learn" },
    { label: "Mentors", href: "#mentors" },
    { label: "FAQs", href: "#faqs" },
  ],
  footer: [
    { label: "Home", href: academy },
    { label: "Courses", href: academy + "/courses" },
    { label: "Contact", href: academy + "/contact" },
  ],
  social: [
    { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/@VLSLAWACADEMY" },
    { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/vlslawacademy/" },
  ] as const,
  terms: academy + "/terms-and-conditions",
  privacy: academy + "/privacy-policy",
  copyright: "© 2026 VLS Law Academy. All rights reserved.",
  cta: "Get batch details",
};

export const hero = {
  eyebrow: "Tamil Nadu Judicial Services",
  title: "Civil Judge coaching",
  titleContinuation: "for Prelims, Mains and Viva Voce",
  description: "A question can show you exactly where your understanding of the law needs work. At VLS Law Academy, you study through questions, test what you’ve learnt each week and discuss the reasoning behind your answers.",
  secondary: "Explore the three stages",
};

export const enquiry = {
  title: "Request course details",
  description: "Tell us which stage you’re preparing for. Our team can help with the timetable, fees and class options.",
  success: "Thank you. The VLS team has received your Civil Judge enquiry and will contact you on the number provided.",
};

export const programme = {
  title: "What will you need to do at each stage?",
  stages: [
    {
      name: "Prelims", hours: 120,
      description: "Read a question, recognise the principle it tests and decide which answer follows. Use this stage to build your command of the syllabus and identify topics that need a second reading.",
    },
    {
      name: "Mains", hours: 100,
      description: "Put your legal reasoning into writing. Focus on the issue the question raises, the provision that applies and how to explain your conclusion on the facts given.",
    },
    {
      name: "Viva Voce", hours: 30,
      description: "Put that reasoning into your own words. Focus on listening closely, answering the question directly and explaining how you reached your view.",
    },
  ],
};

export const teaching = {
  title: "Learn Through Questions",
  introduction: "Have you ever recognised a provision but hesitated between two answers? That moment is the starting point for the VLS approach. Our NTQ method, “Learn Through Questions”, uses the question itself to guide your reading.",
  question: "A problem describes a suit filed in one court. Which fact would you check first to decide whether that court can hear it?",
  steps: [
    {
      title: "Step 1 — Identify the issue",
      description: "Before looking for a section, decide what the question turns on. Here, the starting point is jurisdiction.",
    },
    {
      title: "Step 2 — Read with a purpose",
      description: "Look for the facts that matter. Where did the cause of action arise? What relief does the claimant seek? Use those details to decide which provision to examine.",
    },
    {
      title: "Step 3 — Explain your answer",
      description: "Connect the relevant fact to the rule. If a change in the facts could change your answer, identify it. That gives you a specific point to revisit in revision.",
    },
  ],
};

export const revision = {
  title: "Know what to revise before you move on",
  topics: [
    {
      title: "Study materials",
      description: "Use the course materials alongside each topic. Return to the relevant concept when a practice question exposes a gap.",
    },
    {
      title: "Weekly tests and discussion",
      description: "Attempt the questions first, then review them in discussion. Work out whether you missed a fact, recalled a rule incorrectly or applied it to the wrong issue.",
    },
    {
      title: "Module-end mock tests",
      description: "At the end of a module, attempt a mock covering what you’ve studied. Use your answers to decide which topics deserve another pass.",
    },
  ],
};

export const mentors = {
  title: "Meet the academy’s judicial services mentors",
  people: [
    {
      name: "Mr. P. Vanangamudi", portrait: "/images/mentors/vanangamudi.webp",
      bio: "Former Vice-Chancellor, Tamil Nadu Dr. Ambedkar Law University. Between 1997 and 2016, he trained more than 7,000 aspirants for the Tamil Nadu Judicial Services examination.",
    },
    {
      name: "Dr. Sivakumar", portrait: "/images/mentors/sivakumar-aligned.webp",
      bio: "An advocate in Chennai, Dr. Sivakumar has trained more than 250 Tamil Nadu Judicial Services aspirants. His teaching experience also includes law and public administration for civil services candidates.",
    },
  ],
};

export const faqs = [
  {
    question: "Can I attend if I live outside Chennai?",
    answer: "VLS offers online and classroom options. Select “Online” in the enquiry form to ask for the timetable. For classroom coaching, the academy is in Anna Nagar West, Chennai.",
  },
  {
    question: "Are study materials and practice tests included?",
    answer: "Yes. The programme includes study materials, weekly tests followed by discussion, and a mock test at the end of each module.",
  },
  {
    question: "I’m already preparing for Mains. Which option should I select?",
    answer: "Choose “Mains” in the enquiry form. The academy lists 100 hours of Mains preparation, and the team can confirm the enrolment options for your stage.",
  },
  {
    question: "What are the fees and when does the next batch start?",
    answer: "Request a callback for the current fee, start date and class timings. Mention your preferred stage and class format so the team can give you the relevant details.",
  },
];

export const closing = {
  title: "Which stage are you preparing for?",
  description: "Whether you’re planning your first week of Prelims study or getting ready for the Viva Voce, speak to VLS about the batch that fits your preparation.",
};

export const admission = {
  eyebrow: "ADMISSION ENQUIRY",
  titlePrefix: "Take the Next Step in Your",
  titleHighlight: "Civil Judge Preparation",
  description: "Get details about Tamil Nadu Civil Judge coaching, upcoming batches, fees and class options at VLS Law Academy.",
  highlights: [
    "Prelims, Mains & Viva Voce",
    "Academic Guidance",
    "Online & Chennai Classes",
  ],
};
