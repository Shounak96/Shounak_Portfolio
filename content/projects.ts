export type CaseBlock =
  | { type: "paragraph"; text: string }
  | { type: "subsection"; title: string; paragraphs: readonly string[] }
  | { type: "table"; columns: readonly string[]; rows: readonly (readonly string[])[] }
  | { type: "walkthrough"; caption: string; steps: readonly string[] }
  | { type: "flux-map" };

export type CaseSection = {
  title: string;
  blocks: readonly CaseBlock[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  skills: readonly string[];
  github: string;
  lead?: string;
  sections: readonly CaseSection[];
};

export const projects: readonly Project[] = [
  {
    slug: "fluxguard",
    title: "FluxGuard",
    summary: "An AI-assisted investigation and recovery system for failed events in distributed data pipelines.",
    skills: ["Python","FastAPI","PostgreSQL","Redpanda","LangGraph","Pydantic"],
    github: "https://github.com/Shounak96/Fluxguard",
    sections: [
      {
        title: "Follow a failed event",
        blocks: [
          {
            type: "paragraph",
            text: "An order and its outbox record are written in one PostgreSQL transaction. A publisher forwards the event to Redpanda, and a consumer processes it. If processing fails, the system can quarantine the event and associate the failure with an incident. That gives an investigator a concrete starting point: what was received, what state exists, and which checks failed.",
          },
          {
            type: "flux-map",
          },
        ],
      },
      {
        title: "What the investigator can do",
        blocks: [
          {
            type: "paragraph",
            text: "The LangGraph investigator has six read-only diagnostic tools. Its output must satisfy a Pydantic contract and cite the evidence behind a hypothesis. During development, a live model response failed that contract even though the automated tests were passing. That failure made the distinction between a plausible diagnosis and a valid system response very tangible.",
          },
          {
            type: "paragraph",
            text: "Recovery follows a separate path with deterministic checks, rollback-only dry runs, and an audit trail.",
          },
        ],
      },
      {
        title: "What the 120 trials measured",
        blocks: [
          {
            type: "paragraph",
            text: "The integration benchmark covered 13 scenario variations across four families: eligible recovery, rejection, no-op behavior, and concurrent execution. A correct result sometimes meant refusing a recovery or leaving existing state alone. Across the 120 trials, there were zero observed invariant violations, duplicate business effects, or unexpected Kafka publications. The benchmark measured recovery behavior; it did not establish the model’s root-cause diagnosis accuracy.",
          },
        ],
      },
    ],
  },
  {
    slug: "autorag-evalops",
    title: "AutoRAG EvalOps",
    summary: "A platform for testing how retrieval and prompt changes affect the quality of answers in a RAG application.",
    skills: ["Python","FastAPI","PostgreSQL","pgvector","Gemini","GitHub Actions"],
    github: "https://github.com/Shounak96/autorag-evalops",
    sections: [
      {
        title: "Follow one question",
        blocks: [
          {
            type: "paragraph",
            text: "An uploaded document is split into chunks and embedded for retrieval. When a user asks a question, the system combines keyword and vector matches to select evidence. The generator returns an answer with citations. That gives the evaluator three things to inspect independently: the question, the retrieved passages, and the claims in the answer.",
          },
          {
            type: "walkthrough",
            caption: "Retrieval and evaluation",
            steps: ["Chunk and embed","Keyword + vector retrieval","Answer + citations","Grounding and citation evaluation","CI quality gate"],
          },
        ],
      },
      {
        title: "Diagnosing a regression",
        blocks: [
          {
            type: "paragraph",
            text: "If the relevant passage never reaches the generator, the retrieval stage is a useful place to investigate. If the passage is present but the answer makes an unsupported claim, the grounding and citation checks point to a different failure. Looking at those signals individually makes a failed evaluation more actionable than a single overall score.",
          },
        ],
      },
      {
        title: "From experiment to release check",
        blocks: [
          {
            type: "paragraph",
            text: "Reusable test cases and versioned prompts allow two configurations to be compared against a baseline. A GitHub Actions quality gate runs the evaluation against configured thresholds. The dashboard retains run history so a developer can examine which questions changed after a prompt or retrieval update.",
          },
        ],
      },
    ],
  },
  {
    slug: "kingland-document-intelligence",
    title: "Kingland — Multimodal Document Intelligence",
    summary: "A capstone project that reconstructs hierarchies from charts and business documents and converts them into structured records.",
    skills: ["Python","LLMs","OpenCV","XML parsing","JSON Schema"],
    github: "https://github.com/Shounak96/Multimodal-Document-Intelligence-and-Structured-Extraction-Project-Kingland",
    sections: [
      {
        title: "Why text extraction was insufficient",
        blocks: [
          {
            type: "paragraph",
            text: "A hierarchy chart can contain every label needed to describe an organization and still lose its meaning when converted to plain text. A line between two boxes can establish a reporting relationship. A page break can separate a parent from its children. Recovering those relationships was the central extraction problem.",
          },
        ],
      },
      {
        title: "Reconstructing the hierarchy",
        blocks: [
          {
            type: "paragraph",
            text: "The pipeline handled PDF, PowerPoint, and Excel inputs using image preprocessing and native XML parsing where appropriate. Token-aware chunking kept longer inputs manageable for the language model. Structured JSON gave the extracted entities and relationships a common representation for multi-page reconstruction and graph validation.",
          },
          {
            type: "walkthrough",
            caption: "Hierarchy reconstruction",
            steps: ["PDF, PowerPoint, Excel","Image preprocessing + XML parsing","Structured LLM extraction","Multi-page reconstruction","Graph validation"],
          },
        ],
      },
      {
        title: "Evaluation by document complexity",
        blocks: [
          {
            type: "table",
            columns: ["Evaluation set","Correct extractions","Set size"],
            rows: [["Simple charts","20","20"],["Complex documents","7","10"]],
          },
          {
            type: "paragraph",
            text: "A single combined percentage would hide the most informative result. Every simple chart in this evaluation was extracted correctly, while three of the ten complex documents were missed. The harder set shows where reconstruction still needed work.",
          },
        ],
      },
    ],
  },
  {
    slug: "recruitflow-ai",
    title: "RecruitFlow AI",
    summary: "A local-first application for drafting, reviewing, and sending personalized recruiter outreach through Gmail.",
    skills: ["Next.js","TypeScript","FastAPI","PostgreSQL","Gemini","Gmail API"],
    github: "https://github.com/Shounak96/RecruitFlow-AI",
    sections: [
      {
        title: "From profile to first draft",
        blocks: [
          {
            type: "paragraph",
            text: "A saved professional profile holds the facts the generator can use about education, experience, skills, and projects. The user chooses an outreach purpose and adds the recipient and job context. The application generates a subject and body that can be edited directly or refined through a follow-up instruction.",
          },
        ],
      },
      {
        title: "Review, send, and follow up",
        blocks: [
          {
            type: "paragraph",
            text: "A proposed revision can be inspected before it replaces the draft. Gmail OAuth connects the sending account, and an optional résumé PDF can be attached when the message is sent. Sent history and threaded follow-ups preserve the context of the conversation beyond the first email.",
          },
        ],
      },
      {
        title: "A deliberate data choice",
        blocks: [
          {
            type: "paragraph",
            text: "The structured profile supplies career facts to the generator. Uploaded résumés serve as attachments. Keeping those roles explicit lets the user control what informs the wording and which document a recipient receives.",
          },
        ],
      },
    ],
  },
  {
    slug: "semantic-cache-guardrails",
    title: "Semantic Cache Guardrails",
    summary: "An experiment measuring when a semantically similar query can safely reuse a cached answer.",
    skills: ["Python","Sentence Transformers","NumPy","pytest","benchmarking"],
    github: "https://github.com/Shounak96/ai-systems-lab/tree/main/experiments/001-semantic-cache",
    sections: [
      {
        title: "A cache hit that looks convincing",
        blocks: [
          {
            type: "paragraph",
            text: "In an early experiment, questions referring to February 2023 and February 2024 had an embedding similarity of 0.961. A threshold of 0.95 would allow reuse even though the requested year had changed. That example motivated checking details such as dates and negation before accepting a semantic hit.",
          },
        ],
      },
      {
        title: "Held-out comparison",
        blocks: [
          {
            type: "table",
            columns: ["Strategy","Correct hits","Incorrect hits"],
            rows: [["Semantic baseline","22","32"],["Guarded semantic cache","20","6"]],
          },
          {
            type: "paragraph",
            text: "At the threshold selected on development cases, the guard prevented 26 incorrect hits and gave up two correct ones across 182 held-out examples. Mean lookup time increased by 0.404 milliseconds in the local one-entry workload. The measurement covers cache lookup, not end-to-end model latency.",
          },
        ],
      },
    ],
  },
  {
    slug: "autosaddler-local-models",
    title: "AutoSaddler — Local Model Experiment",
    summary: "A CPU-only comparison of two small language models making changes to an AI agent’s harness.",
    skills: ["Python","Ollama","Qwen3","structured outputs","evaluation"],
    github: "https://github.com/Shounak96/ai-systems-lab/tree/main/experiments/002-agent-patch-quality",
    sections: [
      {
        title: "What counted as a useful change",
        blocks: [
          {
            type: "paragraph",
            text: "Both local models returned schema-valid output in all 15 scenarios. A readable patch was only the first checkpoint. The proposed change also had to be a valid mutation, pass the training checks, and improve behavior on examples withheld from selection.",
          },
        ],
      },
      {
        title: "Where the models diverged",
        blocks: [
          {
            type: "table",
            columns: ["Checkpoint","Qwen3 1.7B","Qwen3 4B"],
            rows: [["Schema-valid outputs","15/15","15/15"],["Valid mutations","10/15","12/15"],["Accepted on training checks","7/15","12/15"],["Improved held-out score","5/15","8/15"]],
          },
          {
            type: "paragraph",
            text: "The larger model produced more held-out improvements in this run and took 2.48 times as long per inference on average. With only 15 scenarios and overlapping confidence intervals, these results describe the observed tradeoff on this CPU setup.",
          },
        ],
      },
    ],
  },
  {
    slug: "fintrack",
    title: "FinTrack",
    summary: "A personal finance application for tracking transactions, account balances, and monthly budgets.",
    skills: ["Next.js","TypeScript","Prisma","PostgreSQL","Clerk"],
    github: "https://github.com/Shounak96/FinTrack",
    sections: [
      {
        title: "Follow one expense",
        blocks: [
          {
            type: "paragraph",
            text: "Recording a transaction changes what the user sees in the account balance, monthly spending total, and budget dashboard. Following one expense across those views is a useful way to understand the application: entry happens once, while several screens present different summaries of the same financial records.",
          },
        ],
      },
      {
        title: "Application architecture",
        blocks: [
          {
            type: "paragraph",
            text: "Next.js provides the application interface and server actions. Clerk handles authentication, and Prisma connects account, transaction, and budget operations to PostgreSQL. Inngest handles background work. Optional receipt scanning extracts transaction details to reduce manual entry.",
          },
        ],
      },
    ],
  },
  {
    slug: "yougrow",
    title: "YouGrow",
    summary: "A creator studio that generates video ideas and tracks content patterns across YouTube channels.",
    skills: ["Next.js","TypeScript","Gemini","Prisma","SQLite","background jobs"],
    github: "https://github.com/Shounak96/YouGrow",
    sections: [
      {
        title: "The life of an idea",
        blocks: [
          {
            type: "paragraph",
            text: "A creator selects a channel and queues a generation job. A background worker sends the channel context to Gemini and stores a topic, hook, title, and thumbnail text. Persisting the result makes an idea available later, alongside the channel and job that produced it.",
          },
        ],
      },
      {
        title: "What the dashboard measures",
        blocks: [
          {
            type: "paragraph",
            text: "The dashboard uses the creator’s own activity to show ideas over time, job outcomes, recurring topics, and hook patterns. Seven-day and thirty-day views let the creator inspect recent activity or take a wider look across channels. These are measures of the studio workflow, distinct from audience engagement on YouTube.",
          },
        ],
      },
    ],
  },
  {
    slug: "multimodal-engagement-prediction",
    title: "Multimodal Engagement Prediction",
    summary: "A comparison of image-and-text modeling approaches for predicting social-media engagement.",
    skills: ["Python","PyTorch","Transformers","CatBoost","scikit-learn"],
    github: "https://github.com/Shounak96/Multimodal-large-language-model-engagement-prediction",
    lead: "Can an image and its caption tell us how much engagement a post will receive? I explored that question on PixelRec by building three approaches: a fine-tuned multimodal classifier, a feature-based CatBoost classifier, and a regression model that predicted popularity on a continuous scale.",
    sections: [
      {
        title: "Dataset and prediction target",
        blocks: [
          {
            type: "paragraph",
            text: "Each PixelRec example pairs an image with text metadata such as its title, tags, and description. The dataset also records engagement signals including likes, comments, shares, favorites, and views. Those observed signals helped define what the models were trying to predict.",
          },
          {
            type: "paragraph",
            text: "In the first experiments, I grouped engagement into categories ranging from Very Low to Very High. That made the task easy to describe, but introduced a problem at the boundaries: two posts with almost identical engagement could receive different labels. I also tested a continuous popularity target to see what changed when the model could preserve those smaller differences.",
          },
        ],
      },
      {
        title: "Three approaches",
        blocks: [
          {
            type: "subsection",
            title: "ViT and BERT classification",
            paragraphs: ["A Vision Transformer encoded the image, and BERT encoded the text. I explored three ways to combine their outputs: concatenating the representations, using cross-attention to let one modality draw on the other, and using a gate to control how much each contributed. The fused representation was used to predict an engagement class."],
          },
          {
            type: "subsection",
            title: "CLIP features and CatBoost",
            paragraphs: ["For the second approach, I extracted fixed CLIP embeddings and combined them with engineered features for a CatBoost classifier. This gave me a comparison with the end-to-end transformer setup: how far could a tree-based classifier get using representations prepared ahead of training?"],
          },
          {
            type: "subsection",
            title: "SigLIP and DeBERTa regression",
            paragraphs: ["I then changed the target to a continuous popularity score. SigLIP supplied the image representation and DeBERTa encoded the text. Cross-modal attention and gated fusion combined the two before regression. A CLIP and DeBERTa variant provided a comparison using the same type of target."],
          },
        ],
      },
      {
        title: "Results",
        blocks: [
          {
            type: "table",
            columns: ["Approach","Task","Reported metric"],
            rows: [["CatBoost classifier","Engagement classification","43.18% test accuracy"],["SigLIP + DeBERTa","Popularity regression","Best R² of 0.2033"],["CLIP + DeBERTa","Popularity regression","Best R² of 0.1284"]],
          },
          {
            type: "paragraph",
            text: "SigLIP and DeBERTa produced the higher R² of the two regression variants. The best score was still modest, which matters for a problem where posts with similar content can receive very different responses. Classification accuracy and regression R² answer different questions and should be read separately.",
          },
        ],
      },
      {
        title: "What I learned",
        blocks: [
          {
            type: "paragraph",
            text: "The most consequential choice in this project was how to define engagement. Changing an encoder affected the result, but changing the target affected what counted as an error in the first place. A post just across a category boundary could be a complete classification miss and still be a close numerical prediction.",
          },
        ],
      },
      {
        title: "Tech stack",
        blocks: [
          {
            type: "paragraph",
            text: "Python, PyTorch, Transformers, ViT, BERT, CLIP, SigLIP, DeBERTa, CatBoost, scikit-learn, NumPy, pandas.",
          },
        ],
      },
    ],
  },
  {
    slug: "virtual-snake-game",
    title: "Virtual Snake Game",
    summary: "A webcam-controlled Snake game that translates fingertip swipes into directional input.",
    skills: ["Python","OpenCV","CVZone","NumPy","computer vision"],
    github: "https://github.com/Shounak96/SnakeGame",
    sections: [
      {
        title: "Turning a swipe into a move",
        blocks: [
          {
            type: "paragraph",
            text: "OpenCV captures webcam frames, and CVZone tracks the index fingertip. The input layer compares fingertip positions across frames and checks which axis has the larger movement. A threshold filters small involuntary movements before the game accepts a direction.",
          },
        ],
      },
      {
        title: "Why the first control scheme changed",
        blocks: [
          {
            type: "paragraph",
            text: "An early version made the snake follow the fingertip directly. That made a hand easy to track but the game difficult to steer. Switching to four discrete swipe directions gave players predictable turns. Mirroring the frame aligned the controls with the player’s movement, and direction locking prevented immediate reversals.",
          },
          {
            type: "paragraph",
            text: "The game loop handles food, obstacles, collisions, and scoring.",
          },
          {
            type: "paragraph",
            text: "A player can steer using hand movements, pause and restart the game, and track a high score. The repository includes a gameplay recording.",
          },
        ],
      },
    ],
  },
  {
    slug: "checkers-ai",
    title: "Checkers AI",
    summary: "A Java checkers application that lets a player compete against different search strategies.",
    skills: ["Java","alpha-beta pruning","Monte Carlo Tree Search","game AI"],
    github: "https://github.com/Shounak96/Checkers-AI",
    sections: [
      {
        title: "Three ways to choose a move",
        blocks: [
          {
            type: "paragraph",
            text: "The alpha-beta agent searches possible replies and prunes branches that cannot change the current decision. The Monte Carlo Tree Search agent uses simulations and balances exploring less-visited moves with revisiting promising ones. A hybrid agent combines the two strategies.",
          },
        ],
      },
      {
        title: "Comparing decisions on the same board",
        blocks: [
          {
            type: "paragraph",
            text: "The Java implementation separates board state and legal moves from the search agents and graphical interface. That lets a player observe different strategies inside the same game. Search depth and simulation choices matter because each move must be selected within a practical amount of computation.",
          },
        ],
      },
    ],
  },
  {
    slug: "eight-puzzle-solver",
    title: "Eight-Puzzle Solver",
    summary: "A Java implementation of heuristic search for the classic sliding-tile puzzle.",
    skills: ["Java","heuristic search","state-space modeling","object-oriented design"],
    github: "https://github.com/Shounak96/eight-puzzle-solver",
    sections: [
      {
        title: "Representing the search",
        blocks: [
          {
            type: "paragraph",
            text: "A state is a 3×3 arrangement of eight numbered tiles and one empty space. Moving a tile adjacent to the empty space creates a neighboring state. The Java solver uses a heuristic to prioritize which arrangements to explore on the way to the goal.",
          },
        ],
      },
      {
        title: "Checking a solution",
        blocks: [
          {
            type: "paragraph",
            text: "The output can be inspected one move at a time. Start from the original arrangement, verify that each moved tile is adjacent to the empty space, and replay the sequence. The final board can then be compared directly with the goal arrangement.",
          },
        ],
      },
    ],
  },
  {
    slug: "c-subset-compiler",
    title: "C-Subset Compiler",
    summary: "A multi-phase compiler that translates a C-like language into JVM assembly.",
    skills: ["Python","lexical analysis","parsing","type checking","JVM","Krakatau"],
    github: "https://github.com/Shounak96/C-Compiler",
    sections: [
      {
        title: "From C-like source to JVM assembly",
        blocks: [
          {
            type: "paragraph",
            text: "The lexer recognizes keywords, identifiers, literals, and operators. A recursive-descent parser turns those tokens into expressions, declarations, functions, and control structures. Semantic checks enforce rules for types, scope, function calls, and structure access before the backend emits Krakatau assembly for the JVM.",
          },
        ],
      },
      {
        title: "Where the stages meet",
        blocks: [
          {
            type: "paragraph",
            text: "A conditional illustrates why the phases need to agree. The parser identifies the condition and its branches, the type checker validates the expression, and code generation translates the branch structure into jumps. A central driver coordinates the stages so the same program can be followed from source to assembly.",
          },
        ],
      },
    ],
  },
];
