
export function analyzeStatement(statement) {
  const text = statement.toLowerCase();

  const categories = [
    {
      name: "User authentication",
      keywords: ["login", "sign up", "signup", "register", "account"]
    },
    {
      name: "Booking and scheduling",
      keywords: ["booking", "appointment", "reservation", "schedule"]
    },
    {
      name: "Payments",
      keywords: ["payment", "pay", "checkout", "transaction"]
    },
    {
      name: "Notifications",
      keywords: ["notification", "email", "sms", "alert"]
    },
    {
      name: "Dashboard",
      keywords: ["dashboard", "admin panel", "manage"]
    },
    {
      name: "Search",
      keywords: ["search", "filter", "find"]
    },
    {
      name: "User management",
      keywords: ["user", "customer", "profile"]
    },
    {
      name: "Reports",
      keywords: ["report", "analytics", "statistics"]
    }
  ];

  const requirements = categories
    .filter(category =>
      category.keywords.some(word => text.includes(word))
    )
    .map(category => category.name);

  const questions = [];

  if (!text.includes("user") && !text.includes("customer")) {
    questions.push("Who will use this system?");
  }

  if (
    !text.includes("admin") &&
    !text.includes("dashboard")
  ) {
    questions.push("Will an administrator need to manage the system?");
  }

  if (!text.includes("payment") && !text.includes("pay")) {
    questions.push("Does the project require online payments?");
  }

  if (
    !text.includes("mobile") &&
    !text.includes("responsive")
  ) {
    questions.push("Should the application support mobile devices?");
  }

  if (!text.includes("notification") && !text.includes("email")) {
    questions.push("Are notifications or email updates required?");
  }

  if (
    !text.includes("security") &&
    !text.includes("secure")
  ) {
    questions.push("Are there any specific security requirements?");
  }

  const ambiguousWords = [
    "everything",
    "easy",
    "simple",
    "fast",
    "modern",
    "user-friendly",
    "manage"
  ];

  const ambiguities = ambiguousWords.filter(word =>
    text.includes(word)
  );

  const wordCount = statement.trim().split(/\s+/).length;

  return {
    overview: statement,
    requirements,
    questions,
    ambiguities,
    wordCount,
    hasEnoughDetail: wordCount >= 20,
    suggestions: [
      "Define the target users.",
      "Specify the main features.",
      "Clarify the expected user workflow.",
      "Mention technical or security constraints."
    ]
  };
}
