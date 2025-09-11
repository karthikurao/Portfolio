// src/lib/resume-data.ts
export interface ResumeData {
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    website: string;
  };
  summary: string;
  experience: {
    title: string;
    company: string;
    location: string;
    duration: string;
    description: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    location: string;
    duration: string;
    gpa?: string;
  }[];
  skills: {
    category: string;
    items: string[];
  }[];
  projects: {
    name: string;
    description: string;
    technologies: string[];
    link?: string;
  }[];
  certifications?: {
    name: string;
    issuer: string;
    date: string;
  }[];
}

export const resumeData: ResumeData = {
  personal: {
    name: "Karthik U Rao",
    title: "Full Stack Developer & Software Engineer",
    email: "karthikrao672@gmail.com",
    phone: "+91 88610 26163",
    location: "Bengaluru, IN",
    linkedin: "https://linkedin.com/in/karthik-u-rao",
    github: "https://github.com/karthikurao",
    website: "https://karthikrao.me"
  },
  summary: "Detail-oriented Full-stack Developer with a strong academic background (9.1 CGPA MCA) and hands-on experience in building scalable web, mobile, and AI-powered applications. Skilled in Java, Firebase, REST APIs, and modern front-end technologies. Successfully led project teams, developed Android apps, and implemented ML models for real-world problem-solving. Adept at collaborating in agile environments and passionate about delivering clean, efficient, and user-focused solutions.",
  experience: [
    {
      title: "Software Developer Intern",
      company: "Dayforce India",
      location: "Bengaluru, IN",
      duration: "Jul 2025 - Present",
      description: [
        "Developed and maintained backend services using ASP.NET Core, improving API performance through optimized database queries with Entity Framework",
        "Built and integrated Razor Pages/Blazor components with backend APIs, ensuring seamless front-end to back-end communication",
        "Collaborated in Agile sprints with cross-functional teams, delivering ASP.NET features within strict deadlines"
      ]
    },
    {
      title: "Software Engineer Intern",
      company: "Gonagoor Technology Solutions",
      location: "Bengaluru, IN",
      duration: "Nov 2024 - Jan 2025",
      description: [
        "Led a 4-member team in developing CareCrew, a volunteer networking Android app using Java 23, Firebase, and XML",
        "Developed full-stack features including Firebase Auth, real-time database, and RESTful APIs",
        "Integrated Google Maps API to cluster 100+ hotspots, improving performance by 50%",
        "Implemented chat functionality with Firebase Cloud Messaging and skill-based matching algorithms",
        "Improved app crash rate by 30% through automated testing and optimization"
      ]
    }
  ],
  education: [
    {
      degree: "Master of Computer Applications",
      institution: "Dayananda Sagar College Of Engineering",
      location: "Bengaluru, IN",
      duration: "Expected Sep 2025",
      gpa: "9.1/10.0"
    },
    {
      degree: "Bachelor of Computer Applications",
      institution: "DVS College of Arts, Science and Commerce",
      location: "Bengaluru, IN",
      duration: "Graduated Sep 2023",
      gpa: "8.6/10.0"
    }
  ],
  skills: [
    {
      category: "Programming Languages",
      items: ["ASP.NET Core", "Java", "PHP", "JavaScript", "SQL", "Python", "C#"]
    },
    {
      category: "Web Development", 
      items: ["HTML5", "CSS3", "Django", "JSP", "REST APIs", "React", "Razor Pages", "Blazor", "Entity Framework"]
    },
    {
      category: "Mobile & AI/ML",
      items: ["Android Development", "TensorFlow", "OpenCV", "Deep Learning", "Machine Learning", "Computer Vision", "NLP"]
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "Firebase", "MySQL", "Google Maps API", "Firebase Auth", "Real-time Database", "Cloud Messaging"]
    },
    {
      category: "Methodologies & Soft Skills",
      items: ["Agile/Scrum", "Team Leadership", "Project Management", "Code Reviews", "Automated Testing", "Public Speaking"]
    }
  ],
  projects: [
    {
      name: "E-commerce Web Application (NonBeverages)",
      description: "Built with PHP, JavaScript, MySQL; includes authentication, payments, admin dashboard. Handled 2K+ MAUs with secure session and REST API management. Boosted order volume by 35% through A/B testing.",
      technologies: ["PHP", "JavaScript", "MySQL", "REST APIs", "Payment Integration", "Session Management"],
      link: "https://github.com/karthikurao/nonbeverages-ecommerce"
    },
    {
      name: "Moodify: Emotion-Based Music App",
      description: "Built using TensorFlow, OpenCV, React Native; detects facial emotion and recommends music. Achieved 67% accuracy on FER2013 and integrated Spotify API. Optimized model inference to <200ms/frame.",
      technologies: ["TensorFlow", "OpenCV", "React Native", "Computer Vision", "Spotify API", "Machine Learning"],
      link: "https://github.com/karthikurao/moodify"
    },
    {
      name: "Deepfake Detection System",
      description: "Developed CNN+LSTM model using ResNeXt on 100K+ video frames. Achieved 85% accuracy and 0.92 AUC on FaceForensics++ / Celeb-DF datasets. Built Django-based web interface for real-time and batch analysis.",
      technologies: ["CNN", "LSTM", "ResNeXt", "Django", "Deep Learning", "Computer Vision", "Python"],
      link: "https://github.com/karthikurao/deepfake-detection"
    },
    {
      name: "CareCrew: Volunteer Network App",
      description: "Android app using Java and Firebase to match volunteers by skill and location. Integrated Auth, Real-time DB, Notifications, and Offline Caching. Reduced API calls by 60% through hotspot clustering.",
      technologies: ["Java", "Firebase", "Android", "Google Maps API", "Real-time Database", "Cloud Messaging"],
      link: "https://github.com/karthikurao/carecrew"
    },
    {
      name: "LinkShield AI: Malicious URL Detection Web App",
      description: "Developed a serverless web app to detect phishing/malicious URLs using BERT. Achieved 60%+ detection accuracy with sequential deep learning models. Built React-based frontend for real-time scanning and reporting.",
      technologies: ["BERT", "React", "Deep Learning", "NLP", "Serverless Architecture", "Cybersecurity"],
      link: "https://github.com/karthikurao/linkshield-ai"
    }
  ],
  certifications: [
    {
      name: "Google Data Analytics Professional Certificate",
      issuer: "Google via Coursera",
      date: "2023"
    },
    {
      name: "Google Cybersecurity Professional Certificate",
      issuer: "Google via Coursera",
      date: "2024"
    }
  ]
};
