export const introduction = [
  "I’m a Computer Science graduate from Iowa State who likes taking an idea all the way from a rough sketch to something people can use. I taught myself full-stack development by building and deploying my own applications. Making the decisions myself, from how to model the data to what someone sees on screen, is the part I enjoy most.",
  "That same curiosity drew me into AI. I like building the pipeline, trying it on a difficult example, and figuring out why it gave the answer it did.",
];

export const experience = [
  {
    "title": "AI/ML Engineer Intern",
    "meta": "Digitenium Inc. | Remote | Aug 2026–Present",
    "points": [
      "Reduced measured search latency from 17 seconds to 850 milliseconds by moving repeated model initialization and embedding preparation out of FastAPI requests. Merchant embeddings are prepared ahead of time and refreshed in the background.",
      "Moved recommendation ranking into an offline batch pipeline for 46K+ users. The service retrieves precomputed results from PostgreSQL and checks current eligibility before serving them.",
      "Built Python and FastAPI services for semantic search, keyword matching, filtering, and ranking. Integrated a third-party transaction workflow using persistent state and idempotent retries to protect against duplicate processing."
    ]
  },
  {
    "title": "Software Engineer I",
    "meta": "Cognizant Technology Solutions | Pune, India | Aug 2022–Jun 2024",
    "points": [
      "Built 12+ Java Spring Boot APIs for order, inventory, and product-availability workflows supporting 200K+ monthly transactions.",
      "Improved API response performance by 25% by examining MySQL execution plans, optimizing joins, adding composite indexes, and removing redundant database calls.",
      "Reduced inventory-related order failures by 18% through availability checks, transactional validation, rollback handling, and audit logging."
    ]
  },
  {
    "title": "Software Engineering Intern",
    "meta": "Cognizant Technology Solutions | Pune, India | Jan–Jun 2022",
    "points": [
      "Developed and tested Java and MySQL inventory components using JDBC, REST API tests, and SQL debugging. Input validation and reconciliation reduced discrepancies by 20% across 10K+ records."
    ]
  }
];
