// ─── goalData.js ─────────────────────────────────────────────────────────────
// All goal-driven data based on roadmap.sh career paths
// Each question is tagged with a skill so assessment scores map per-skill

// ── GOALS ────────────────────────────────────────────────────────────────────
export const GOAL_CATEGORIES = [
  {
    label: "Role-Based Paths",
    icon: "🧭",
    description: "End-to-end career roadmaps for specific engineering roles",
    goals: ["frontend-dev", "backend-dev", "fullstack-dev", "devops-engineer", "data-scientist"],
  },
  {
    label: "Specialization Tracks",
    icon: "⚡",
    description: "Deep-dive tracks for high-demand technical specializations",
    goals: ["ai-ml-engineer", "android-dev", "ios-dev", "cybersecurity", "cloud-architect"],
  },
];

export const GOALS = [
  // Role-Based
  { id: "frontend-dev",    label: "Frontend Developer",      icon: "🎨", color: "sky",     desc: "Master HTML, CSS, JavaScript & React to build modern UIs" },
  { id: "backend-dev",     label: "Backend Developer",       icon: "🔧", color: "orange",  desc: "APIs, databases, server-side logic with Node.js or Python" },
  { id: "fullstack-dev",   label: "Full-Stack Developer",    icon: "💻", color: "violet",  desc: "End-to-end web apps: frontend + backend + deployment" },
  { id: "devops-engineer", label: "DevOps / SRE Engineer",   icon: "⚙️", color: "slate",   desc: "CI/CD, containers, cloud infrastructure & reliability" },
  { id: "data-scientist",  label: "AI & Data Scientist",     icon: "📊", color: "emerald", desc: "Python, ML, statistics & data pipelines for AI systems" },
  // Specialization Tracks
  { id: "ai-ml-engineer",  label: "AI / ML Engineer",        icon: "🤖", color: "purple",  desc: "Deep learning, LLMs, MLOps & production AI systems" },
  { id: "android-dev",     label: "Android Developer",       icon: "📱", color: "green",   desc: "Kotlin, Jetpack Compose & Android SDK for mobile apps" },
  { id: "ios-dev",         label: "iOS Developer",           icon: "🍎", color: "rose",    desc: "Swift, SwiftUI & Xcode for iPhone & iPad applications" },
  { id: "cybersecurity",   label: "Cybersecurity Engineer",  icon: "🔐", color: "red",     desc: "Network security, penetration testing & threat analysis" },
  { id: "cloud-architect", label: "Cloud Architect",         icon: "☁️",  color: "blue",    desc: "AWS/GCP/Azure architecture, cost optimization & IaC" },
];

// ── SKILLS PER GOAL ──────────────────────────────────────────────────────────
// Each skill maps to 2 questions in GOAL_QUESTIONS (2 q × 5 skills = 10 questions)
export const GOAL_SKILLS = {
  "frontend-dev":    ["HTML & CSS",         "JavaScript",       "React / Vue / Angular", "Web Performance",         "Accessibility & SEO"],
  "backend-dev":     ["Node.js / Python",   "REST & GraphQL",   "Databases & ORM",       "Authentication & Security","System Design"],
  "fullstack-dev":   ["HTML & CSS",         "JavaScript & TS",  "React & Node.js",       "Databases & APIs",        "DevOps & Deployment"],
  "devops-engineer": ["Linux & Shell",      "Docker & K8s",     "CI/CD Pipelines",       "Cloud Platforms",         "Monitoring & IaC"],
  "data-scientist":  ["Python",             "Statistics & Math","Machine Learning",      "SQL & Data Wrangling",    "Data Visualization"],
  "ai-ml-engineer":  ["Deep Learning",      "Python & PyTorch", "NLP & LLMs",            "MLOps & Deployment",      "Math & Probability"],
  "android-dev":     ["Kotlin",             "Android SDK",      "Jetpack Compose",       "Networking & APIs",       "Architecture Patterns"],
  "ios-dev":         ["Swift",              "UIKit / SwiftUI",  "Xcode & Instruments",   "Networking & APIs",       "App Architecture"],
  "cybersecurity":   ["Networking Basics",  "Linux & CLI",      "Cryptography",          "Penetration Testing",     "Threat Intelligence"],
  "cloud-architect": ["AWS / GCP / Azure",  "Networking & VPC", "IaC & Terraform",       "Containers & K8s",        "Security & Compliance"],
};

// ── QUESTIONS ─────────────────────────────────────────────────────────────────
// Each question has a `skill` field matching GOAL_SKILLS entries.
// 2 questions per skill × 5 skills = 10 per goal
export const GOAL_QUESTIONS = {

  "frontend-dev": [
    { id:1,  skill:"HTML & CSS",          question:"Which CSS property creates space between the element border and its surrounding elements?", options:["padding","margin","gap","border-spacing"], answer:1 },
    { id:2,  skill:"HTML & CSS",          question:"What does 'display: flex' do to an element's children?", options:["Stacks them vertically","Lays them out in a flexbox row by default","Makes them all full-width","Hides overflow"], answer:1 },
    { id:3,  skill:"JavaScript",          question:"What will 'typeof null' return in JavaScript?", options:["'null'","'undefined'","'object'","'boolean'"], answer:2 },
    { id:4,  skill:"JavaScript",          question:"Which method creates a new array with elements that pass a test?", options:["forEach","map","filter","reduce"], answer:2 },
    { id:5,  skill:"React / Vue / Angular",question:"In React, what hook runs code after a component renders?", options:["useState","useRef","useCallback","useEffect"], answer:3 },
    { id:6,  skill:"React / Vue / Angular",question:"What is the purpose of a key prop in a React list?", options:["Styling list items","Helping React identify changed items","Providing accessibility","Triggering re-renders"], answer:1 },
    { id:7,  skill:"Web Performance",     question:"Which technique defers loading of off-screen images?", options:["Minification","Lazy loading","Tree shaking","Code splitting"], answer:1 },
    { id:8,  skill:"Web Performance",     question:"What does a Core Web Vitals score measure?", options:["Server response time","User experience metrics like load, interactivity & stability","JavaScript bundle size","CSS specificity"], answer:1 },
    { id:9,  skill:"Accessibility & SEO", question:"What HTML attribute improves accessibility for images?", options:["src","href","alt","title"], answer:2 },
    { id:10, skill:"Accessibility & SEO", question:"Which HTML element is most semantic for the main navigation menu?", options:["<div>","<section>","<nav>","<aside>"], answer:2 },
  ],

  "backend-dev": [
    { id:1,  skill:"Node.js / Python",       question:"What does 'async/await' do in JavaScript?", options:["Handles CSS animations","Writes synchronous-looking async code","Manages React state","Compiles TypeScript"], answer:1 },
    { id:2,  skill:"Node.js / Python",       question:"In Python, what does a list comprehension do?", options:["Creates a class","Builds a new list by iterating and applying an expression","Imports a module","Defines a function"], answer:1 },
    { id:3,  skill:"REST & GraphQL",         question:"Which HTTP status code means a resource was successfully created?", options:["200","201","204","400"], answer:1 },
    { id:4,  skill:"REST & GraphQL",         question:"In GraphQL, what is a resolver?", options:["A type definition","A function that returns data for a field","A schema validator","A query optimizer"], answer:1 },
    { id:5,  skill:"Databases & ORM",        question:"What SQL clause filters rows after GROUP BY?", options:["WHERE","FILTER","HAVING","ORDER BY"], answer:2 },
    { id:6,  skill:"Databases & ORM",        question:"What is an ORM?", options:["A caching strategy","A tool mapping objects to database tables","A type of REST endpoint","A database backup tool"], answer:1 },
    { id:7,  skill:"Authentication & Security",question:"What does JWT stand for?", options:["Java Web Token","JSON Web Token","JavaScript Web Type","JSON Wrapper Type"], answer:1 },
    { id:8,  skill:"Authentication & Security",question:"What is a SQL injection attack?", options:["Overloading a server with requests","Inserting malicious SQL into a query input","Stealing cookies via JavaScript","Brute-forcing passwords"], answer:1 },
    { id:9,  skill:"System Design",          question:"What is the purpose of a load balancer?", options:["Encrypt traffic","Distribute requests across multiple servers","Cache database queries","Monitor uptime"], answer:1 },
    { id:10, skill:"System Design",          question:"What does CAP theorem state?", options:["Code must be consistent, available, and performant","A distributed system can guarantee only 2 of: Consistency, Availability, Partition tolerance","All distributed systems must use SQL","APIs must be RESTful"], answer:1 },
  ],

  "fullstack-dev": [
    { id:1,  skill:"HTML & CSS",          question:"What does 'position: absolute' do in CSS?", options:["Fixes element to viewport","Removes element from normal flow, positioned relative to nearest positioned ancestor","Makes element span full width","Adds z-index"], answer:1 },
    { id:2,  skill:"HTML & CSS",          question:"Which CSS unit is relative to the root font size?", options:["em","px","rem","vh"], answer:2 },
    { id:3,  skill:"JavaScript & TS",     question:"What is the difference between '==' and '===' in JavaScript?", options:["No difference","'===' checks value and type; '==' only checks value after coercion","'==' is stricter","'===' works only for numbers"], answer:1 },
    { id:4,  skill:"JavaScript & TS",     question:"In TypeScript, what does the 'interface' keyword do?", options:["Creates a class","Defines a contract/shape for an object","Imports a type","Declares a variable"], answer:1 },
    { id:5,  skill:"React & Node.js",     question:"What is the virtual DOM in React?", options:["A server-side cache","A lightweight copy of the real DOM for efficient diffing","A CSS preprocessor","A testing tool"], answer:1 },
    { id:6,  skill:"React & Node.js",     question:"Which Node.js module handles file system operations?", options:["http","path","fs","os"], answer:2 },
    { id:7,  skill:"Databases & APIs",    question:"What does a foreign key in a relational database do?", options:["Encrypts a column","References the primary key of another table","Speeds up queries","Stores JSON data"], answer:1 },
    { id:8,  skill:"Databases & APIs",    question:"What is the purpose of database indexing?", options:["Backing up data","Speeding up query lookups","Enforcing data types","Creating relationships"], answer:1 },
    { id:9,  skill:"DevOps & Deployment", question:"What does a Dockerfile define?", options:["A CI/CD pipeline","Instructions to build a container image","A Kubernetes deployment","A cloud function"], answer:1 },
    { id:10, skill:"DevOps & Deployment", question:"What does 'git rebase' do?", options:["Creates a new branch","Moves commits on top of another branch","Deletes remote branches","Pushes to production"], answer:1 },
  ],

  "devops-engineer": [
    { id:1,  skill:"Linux & Shell",     question:"Which Linux command shows running processes?", options:["ls","grep","ps aux","netstat"], answer:2 },
    { id:2,  skill:"Linux & Shell",     question:"What does 'chmod 755 file.sh' do?", options:["Deletes the file","Sets read/write/execute for owner, read/execute for others","Encrypts the file","Changes file ownership"], answer:1 },
    { id:3,  skill:"Docker & K8s",      question:"Which command lists all running Docker containers?", options:["docker list","docker ps","docker show","docker inspect"], answer:1 },
    { id:4,  skill:"Docker & K8s",      question:"What does 'kubectl get pods' do?", options:["Creates pods","Lists running pods in current namespace","Deletes all pods","Restarts the cluster"], answer:1 },
    { id:5,  skill:"CI/CD Pipelines",   question:"What is the primary purpose of a CI/CD pipeline?", options:["Design UIs","Automate build, test, and deploy workflows","Manage DNS","Monitor costs"], answer:1 },
    { id:6,  skill:"CI/CD Pipelines",   question:"What does 'infrastructure as code' mean?", options:["Writing app code on servers","Managing infra via machine-readable config files","A CI/CD strategy","A monitoring approach"], answer:1 },
    { id:7,  skill:"Cloud Platforms",   question:"Which AWS service stores Docker container images?", options:["EC2","S3","ECR","ECS"], answer:2 },
    { id:8,  skill:"Cloud Platforms",   question:"What is auto-scaling in cloud infrastructure?", options:["Automatically backing up data","Adjusting compute resources based on demand","Encrypting cloud storage","Routing traffic globally"], answer:1 },
    { id:9,  skill:"Monitoring & IaC",  question:"Which tool is the standard for Infrastructure as Code on AWS?", options:["Ansible","Jenkins","Terraform","Nagios"], answer:2 },
    { id:10, skill:"Monitoring & IaC",  question:"What does Prometheus primarily do?", options:["Manages container orchestration","Collects and stores time-series metrics","Provides a CI/CD pipeline","Manages cloud costs"], answer:1 },
  ],

  "data-scientist": [
    { id:1,  skill:"Python",                 question:"Which Python library is used for numerical array operations?", options:["Pandas","NumPy","Matplotlib","Scikit-learn"], answer:1 },
    { id:2,  skill:"Python",                 question:"What does df.groupby('col').mean() do in pandas?", options:["Filters rows","Groups rows by col and computes the mean of each group","Sorts by col","Fills missing values"], answer:1 },
    { id:3,  skill:"Statistics & Math",      question:"What does a p-value < 0.05 indicate in hypothesis testing?", options:["Null hypothesis is true","Result is statistically significant","Sample is too small","Data has outliers"], answer:1 },
    { id:4,  skill:"Statistics & Math",      question:"What is standard deviation a measure of?", options:["Central tendency","Spread of data around the mean","Correlation between variables","Sample size adequacy"], answer:1 },
    { id:5,  skill:"Machine Learning",       question:"Which algorithm is a supervised learning method?", options:["K-Means","PCA","Random Forest","DBSCAN"], answer:2 },
    { id:6,  skill:"Machine Learning",       question:"What is overfitting?", options:["Model is too simple","Model fits training data well but generalizes poorly","Model trains too slowly","Model has missing features"], answer:1 },
    { id:7,  skill:"SQL & Data Wrangling",   question:"Which SQL clause filters results after GROUP BY?", options:["WHERE","HAVING","ORDER BY","LIMIT"], answer:1 },
    { id:8,  skill:"SQL & Data Wrangling",   question:"What is a window function in SQL?", options:["A type of JOIN","A function that operates across a set of rows related to current row","A stored procedure","A trigger"], answer:1 },
    { id:9,  skill:"Data Visualization",     question:"Which chart best shows distribution of a continuous variable?", options:["Bar chart","Pie chart","Histogram","Line chart"], answer:2 },
    { id:10, skill:"Data Visualization",     question:"What does a correlation heatmap show?", options:["Missing values","Relationships between pairs of variables","Time series trends","Cluster boundaries"], answer:1 },
  ],

  "ai-ml-engineer": [
    { id:1,  skill:"Deep Learning",      question:"What does a convolutional layer in a CNN primarily detect?", options:["Text sequences","Local spatial patterns/features in images","Global relationships in data","Time series patterns"], answer:1 },
    { id:2,  skill:"Deep Learning",      question:"What is backpropagation?", options:["Forward pass through the network","Algorithm to compute gradients by propagating error backward","A type of activation function","Dropout regularization"], answer:1 },
    { id:3,  skill:"Python & PyTorch",   question:"In PyTorch, what does tensor.backward() do?", options:["Moves tensor to GPU","Computes gradients for all tensors in the computational graph","Resets all weights","Saves the model"], answer:1 },
    { id:4,  skill:"Python & PyTorch",   question:"What does torch.nn.Module represent?", options:["A dataset loader","The base class for all neural network models","A loss function","An optimizer"], answer:1 },
    { id:5,  skill:"NLP & LLMs",         question:"What is tokenization in NLP?", options:["Encrypting text","Splitting text into tokens (words/subwords) for processing","Translating languages","Classifying sentiment"], answer:1 },
    { id:6,  skill:"NLP & LLMs",         question:"What is a transformer's attention mechanism used for?", options:["Reducing model size","Weighting the importance of different input positions relative to each other","Batch normalization","Image augmentation"], answer:1 },
    { id:7,  skill:"MLOps & Deployment", question:"What is model drift?", options:["A training bug","Degradation in model performance due to changing input data distributions over time","GPU memory overflow","A hyperparameter tuning method"], answer:1 },
    { id:8,  skill:"MLOps & Deployment", question:"What does a feature store provide in an ML system?", options:["A model registry","Centralized storage and serving of features for training and inference","A CI/CD pipeline","A data warehouse"], answer:1 },
    { id:9,  skill:"Math & Probability", question:"What does the softmax function output?", options:["Binary 0 or 1 values","A probability distribution summing to 1","Raw logits","Normalized gradients"], answer:1 },
    { id:10, skill:"Math & Probability", question:"What is the purpose of L2 regularization?", options:["Speed up training","Penalize large weights to reduce overfitting","Increase model capacity","Normalize input data"], answer:1 },
  ],

  "android-dev": [
    { id:1,  skill:"Kotlin",                  question:"What is a Kotlin data class?", options:["A UI component","A class that auto-generates equals, hashCode, copy, and toString","A coroutine scope","A repository pattern"], answer:1 },
    { id:2,  skill:"Kotlin",                  question:"What does Kotlin's 'suspend' keyword indicate?", options:["The function is deprecated","The function can be paused and resumed — used in coroutines","The function is private","The function returns null"], answer:1 },
    { id:3,  skill:"Android SDK",             question:"What is an Activity in Android?", options:["A background service","A single screen with a user interface","A data repository","A broadcast receiver"], answer:1 },
    { id:4,  skill:"Android SDK",             question:"What is the purpose of AndroidManifest.xml?", options:["Define UI layouts","Declare app components, permissions, and metadata","Configure build scripts","Store app preferences"], answer:1 },
    { id:5,  skill:"Jetpack Compose",         question:"What is a Composable function in Jetpack Compose?", options:["A Kotlin coroutine","A function that describes UI and can be recomposed","A ViewModel factory","A LiveData observer"], answer:1 },
    { id:6,  skill:"Jetpack Compose",         question:"What does 'remember' do in Jetpack Compose?", options:["Saves to SharedPreferences","Retains state across recompositions","Creates a new coroutine","Persists data to a database"], answer:1 },
    { id:7,  skill:"Networking & APIs",       question:"Which Android library is most popular for HTTP networking?", options:["Volley","Retrofit","OkHttp directly","AsyncTask"], answer:1 },
    { id:8,  skill:"Networking & APIs",       question:"What is the role of a Repository in Android architecture?", options:["Renders UI","Abstracts data sources (network/DB) for the ViewModel","Handles navigation","Manages permissions"], answer:1 },
    { id:9,  skill:"Architecture Patterns",   question:"What does MVVM stand for in Android development?", options:["Module-View-ViewModel","Model-View-ViewModel","Multiple View Mapping","Model Validation ViewModel"], answer:1 },
    { id:10, skill:"Architecture Patterns",   question:"What is the purpose of a ViewModel in MVVM?", options:["Handle network requests directly","Hold UI-related data that survives configuration changes","Manage the database schema","Define navigation routes"], answer:1 },
  ],

  "ios-dev": [
    { id:1,  skill:"Swift",                 question:"What is an optional in Swift?", options:["A required parameter","A type that can hold a value or nil","A closure type","A protocol requirement"], answer:1 },
    { id:2,  skill:"Swift",                 question:"What does the 'guard let' statement do in Swift?", options:["Creates a loop","Unwraps an optional, exiting scope if nil","Defines a protocol","Declares a lazy variable"], answer:1 },
    { id:3,  skill:"UIKit / SwiftUI",       question:"What is a View in SwiftUI?", options:["A UIViewController subclass","A protocol that describes a piece of UI","A data model","A networking class"], answer:1 },
    { id:4,  skill:"UIKit / SwiftUI",       question:"What does @State do in SwiftUI?", options:["Persists data to CoreData","Creates a source of truth that triggers view updates when changed","Injects a dependency","Observes a remote API"], answer:1 },
    { id:5,  skill:"Xcode & Instruments",   question:"What is Instruments used for in iOS development?", options:["Writing Swift code","Profiling app performance, memory, and energy usage","Managing provisioning profiles","Designing UI layouts"], answer:1 },
    { id:6,  skill:"Xcode & Instruments",   question:"What is a provisioning profile in iOS?", options:["A UI theme","A file that authorizes an app to run on specific devices","A dependency manager","A database configuration"], answer:1 },
    { id:7,  skill:"Networking & APIs",     question:"Which iOS framework is used for networking?", options:["CoreData","URLSession","AVFoundation","CoreLocation"], answer:1 },
    { id:8,  skill:"Networking & APIs",     question:"What does Codable protocol do in Swift?", options:["Encrypts data","Enables easy encoding/decoding of Swift types to/from JSON","Manages threading","Observes value changes"], answer:1 },
    { id:9,  skill:"App Architecture",      question:"What pattern does the Combine framework implement?", options:["MVC","Reactive/declarative programming with publishers and subscribers","MVVM only","Dependency injection"], answer:1 },
    { id:10, skill:"App Architecture",      question:"What is the Coordinator pattern used for in iOS?", options:["Managing data persistence","Handling navigation flow outside view controllers","Networking abstraction","Dependency injection"], answer:1 },
  ],

  "cybersecurity": [
    { id:1,  skill:"Networking Basics",    question:"What does the OSI model define?", options:["A programming language","A layered framework for network communication","A firewall configuration","An encryption standard"], answer:1 },
    { id:2,  skill:"Networking Basics",    question:"What is a Man-in-the-Middle (MitM) attack?", options:["Brute-forcing a password","An attacker secretly relays/alters communication between two parties","Injecting code into a database","Flooding a server with requests"], answer:1 },
    { id:3,  skill:"Linux & CLI",          question:"Which Linux command shows open network ports?", options:["ls -la","netstat -tulnp","chmod 755","grep -r"], answer:1 },
    { id:4,  skill:"Linux & CLI",          question:"What does 'sudo' do in Linux?", options:["Shows disk usage","Runs a command with superuser/root privileges","Lists network interfaces","Searches file contents"], answer:1 },
    { id:5,  skill:"Cryptography",         question:"What is symmetric encryption?", options:["Uses different keys for encryption and decryption","Uses the same key for both encryption and decryption","Uses a public key only","Does not use keys"], answer:1 },
    { id:6,  skill:"Cryptography",         question:"What is a digital certificate used for?", options:["Compressing files","Verifying the identity of a server/entity using a CA","Encrypting local storage","Managing firewall rules"], answer:1 },
    { id:7,  skill:"Penetration Testing",  question:"What is the first phase of a penetration test?", options:["Exploitation","Reporting","Reconnaissance/Information gathering","Privilege escalation"], answer:2 },
    { id:8,  skill:"Penetration Testing",  question:"What does SQL injection exploit?", options:["Weak passwords","Improperly sanitized input in SQL queries","Buffer overflow in memory","Cross-site scripting"], answer:1 },
    { id:9,  skill:"Threat Intelligence",  question:"What is a zero-day vulnerability?", options:["A patched vulnerability","An unknown flaw with no available fix yet","A social engineering attack","A brute-force technique"], answer:1 },
    { id:10, skill:"Threat Intelligence",  question:"What does SIEM stand for?", options:["Security Infrastructure & Event Monitoring","Security Information and Event Management","System Integrity Evaluation Module","Secure Internet Endpoint Management"], answer:1 },
  ],

  "cloud-architect": [
    { id:1,  skill:"AWS / GCP / Azure",   question:"What is Amazon S3 primarily used for?", options:["Running virtual machines","Object/file storage","Container orchestration","DNS management"], answer:1 },
    { id:2,  skill:"AWS / GCP / Azure",   question:"What is a serverless function (e.g., AWS Lambda)?", options:["A virtual machine you manage","Code that runs in response to events without managing servers","A container runtime","A database service"], answer:1 },
    { id:3,  skill:"Networking & VPC",    question:"What is a VPC in AWS?", options:["A virtual machine type","An isolated virtual network for your AWS resources","A storage service","A DNS resolver"], answer:1 },
    { id:4,  skill:"Networking & VPC",    question:"What does a security group in AWS control?", options:["IAM permissions","Inbound and outbound traffic to resources","DNS records","Auto-scaling triggers"], answer:1 },
    { id:5,  skill:"IaC & Terraform",     question:"What does 'terraform apply' do?", options:["Validates configuration syntax","Creates or updates real infrastructure based on your config","Destroys all resources","Shows a diff without applying"], answer:1 },
    { id:6,  skill:"IaC & Terraform",     question:"What is a Terraform state file?", options:["A log of build errors","A record of what infrastructure Terraform currently manages","A deployment script","A CI/CD pipeline config"], answer:1 },
    { id:7,  skill:"Containers & K8s",    question:"What is a Kubernetes deployment used for?", options:["Storing secrets","Declaring a desired state for running a set of pod replicas","Managing persistent volumes","Configuring network policies"], answer:1 },
    { id:8,  skill:"Containers & K8s",    question:"What does a Kubernetes Service do?", options:["Runs container builds","Exposes pods as a network endpoint with a stable DNS name","Stores environment variables","Manages RBAC"], answer:1 },
    { id:9,  skill:"Security & Compliance",question:"What is IAM in cloud platforms?", options:["A monitoring tool","Identity and Access Management — controls who can do what","A container registry","A serverless platform"], answer:1 },
    { id:10, skill:"Security & Compliance",question:"What is the shared responsibility model in cloud security?", options:["The cloud provider handles all security","Security responsibilities are divided between the cloud provider and the customer","The customer handles all security","Only applicable to SaaS products"], answer:1 },
  ],
};

// ── LEVEL THRESHOLDS ─────────────────────────────────────────────────────────
export const LEVEL_THRESHOLDS = [
  { label: "Basic",        min: 0, max: 4,  color: "rose",    description: "You're at the starting line — great time to build fundamentals. Your path focuses on core concepts and guided projects." },
  { label: "Intermediate", min: 5, max: 7,  color: "amber",   description: "Solid foundation! You understand the basics and are ready for applied, project-based and hands-on learning." },
  { label: "Skilled",      min: 8, max: 10, color: "emerald", description: "Strong knowledge across the board. Your path fast-tracks to advanced specialization and real-world projects." },
];

export function getLevel(score) {
  return LEVEL_THRESHOLDS.find((l) => score >= l.min && score <= l.max) || LEVEL_THRESHOLDS[0];
}

// ── PER-SKILL SCORE FROM ASSESSMENT ─────────────────────────────────────────
// Given the answers map and goal, compute per-skill percentage based on 
// which questions the user got right (each skill has 2 questions → 0, 50, or 100%)
export function computeSkillScores(goal, answers) {
  const questions = GOAL_QUESTIONS[goal] || [];
  const skills = GOAL_SKILLS[goal] || [];
  const skillMap = {};
  skills.forEach((s) => { skillMap[s] = { correct: 0, total: 0 }; });
  questions.forEach((q) => {
    if (skillMap[q.skill] !== undefined) {
      skillMap[q.skill].total += 1;
      if (answers[q.id] === q.answer) skillMap[q.skill].correct += 1;
    }
  });
  // Return percentage per skill
  const result = {};
  skills.forEach((s) => {
    const { correct, total } = skillMap[s];
    result[s] = total > 0 ? Math.round((correct / total) * 100) : 0;
  });
  return result;
}

// ── COURSE RECOMMENDATIONS ───────────────────────────────────────────────────
export const GOAL_COURSES = {

  "frontend-dev": {
    Basic: [
      { id:1, title:"Responsive Web Design Certification", provider:"freeCodeCamp", duration:"300 hrs", difficulty:"Beginner", tags:["HTML","CSS","Flexbox"], rating:4.8, students:"2M", match:99, reason:"Your assessment shows HTML & CSS gaps. This is the most thorough free resource to close them." },
      { id:2, title:"The Complete JavaScript Course", provider:"Udemy (Jonas Schmedtmann)", duration:"69 hrs", difficulty:"Beginner", tags:["JavaScript","ES6","DOM"], rating:4.9, students:"900K", match:96, reason:"JS is your second biggest gap from the test. Best-in-class beginner-to-pro JS course." },
      { id:3, title:"React — The Complete Guide", provider:"Udemy (Maximilian Schwarzmüller)", duration:"48 hrs", difficulty:"Beginner", tags:["React","Hooks","Components"], rating:4.8, students:"700K", match:93, reason:"React is the #1 in-demand frontend skill. Builds directly on your JS foundation." },
      { id:4, title:"Web Accessibility (a11y) Fundamentals", provider:"Google / Udacity", duration:"Free", difficulty:"Beginner", tags:["Accessibility","ARIA","WCAG"], rating:4.7, students:"300K", match:89, reason:"Accessibility scored low on your test. This is required knowledge for professional frontend work." },
      { id:5, title:"CSS for JavaScript Developers", provider:"Josh W. Comeau", duration:"Self-paced", difficulty:"Beginner", tags:["CSS","Animations","Layout"], rating:4.9, students:"80K", match:86, reason:"Deep CSS mastery from someone who explains it through a JS developer's mental model." },
      { id:6, title:"Git & GitHub Full Course", provider:"freeCodeCamp", duration:"6 hrs", difficulty:"Beginner", tags:["Git","GitHub","Version Control"], rating:4.7, students:"700K", match:82, reason:"Version control is a prerequisite for every professional frontend role." },
    ],
    Intermediate: [
      { id:1, title:"JavaScript: The Hard Parts", provider:"Frontend Masters", duration:"9 hrs", difficulty:"Intermediate", tags:["Closures","Async","Prototypes"], rating:4.9, students:"150K", match:98, reason:"Your test flagged JS depth gaps. This course explains the engine-level concepts interviews test." },
      { id:2, title:"Full-Stack Open (React + Node)", provider:"University of Helsinki", duration:"Self-paced", difficulty:"Intermediate", tags:["React","Node.js","Testing"], rating:4.9, students:"200K", match:95, reason:"The best free full-stack curriculum. Bridges your frontend skills toward full-stack." },
      { id:3, title:"Web Performance Fundamentals", provider:"Frontend Masters", duration:"8 hrs", difficulty:"Intermediate", tags:["Core Web Vitals","Optimization","Lighthouse"], rating:4.7, students:"40K", match:92, reason:"Performance was a gap on your assessment. Core Web Vitals are now a Google ranking factor." },
      { id:4, title:"TypeScript: The Complete Guide", provider:"Udemy (Stephen Grider)", duration:"27 hrs", difficulty:"Intermediate", tags:["TypeScript","Types","Generics"], rating:4.8, students:"200K", match:88, reason:"TypeScript is now required in 70%+ of React job listings. Address this gap now." },
      { id:5, title:"Advanced React Patterns", provider:"Frontend Masters", duration:"12 hrs", difficulty:"Intermediate", tags:["Patterns","Performance","State"], rating:4.8, students:"40K", match:85, reason:"Bridges you to senior-level React architecture from your intermediate base." },
      { id:6, title:"Testing JavaScript (Kent C. Dodds)", provider:"TestingJavaScript.com", duration:"15 hrs", difficulty:"Intermediate", tags:["Jest","RTL","Cypress"], rating:4.9, students:"30K", match:82, reason:"Testing skills are expected at mid-level and above. One of the most impactful gaps to close." },
    ],
    Skilled: [
      { id:1, title:"System Design for Frontend Engineers", provider:"Frontend Masters", duration:"10 hrs", difficulty:"Advanced", tags:["Architecture","Scale","Design Systems"], rating:4.9, students:"50K", match:99, reason:"System design is the primary differentiator for senior frontend roles." },
      { id:2, title:"AWS Certified Developer — Associate", provider:"Udemy (Stephane Maarek)", duration:"30 hrs", difficulty:"Advanced", tags:["AWS","Lambda","CloudFront"], rating:4.8, students:"250K", match:96, reason:"Cloud deployment is increasingly expected of senior frontend engineers." },
      { id:3, title:"Build a Design System from Scratch", provider:"Frontend Masters", duration:"6 hrs", difficulty:"Advanced", tags:["Design Systems","Storybook","Tokens"], rating:4.7, students:"20K", match:92, reason:"Design systems are a senior skill that accelerates entire engineering teams." },
      { id:4, title:"Micro-Frontends Architecture", provider:"Udemy", duration:"12 hrs", difficulty:"Advanced", tags:["Micro-frontends","Module Federation","Architecture"], rating:4.6, students:"15K", match:88, reason:"Micro-frontend architecture is the modern approach for large-scale frontend teams." },
      { id:5, title:"Performance Engineering — Advanced", provider:"Frontend Masters", duration:"10 hrs", difficulty:"Advanced", tags:["V8 Engine","Memory","Profiling"], rating:4.8, students:"18K", match:84, reason:"Engine-level performance knowledge separates good engineers from great ones." },
      { id:6, title:"Open Source Contribution to React Ecosystem", provider:"GitHub (Self-guided)", duration:"Ongoing", difficulty:"Advanced", tags:["Open Source","Community","Code Review"], rating:4.9, students:"N/A", match:81, reason:"Contributing to popular open-source projects is the strongest signal of senior-level skill." },
    ],
  },

  "backend-dev": {
    Basic: [
      { id:1, title:"Node.js & Express — Zero to Hero", provider:"Udemy", duration:"18 hrs", difficulty:"Beginner", tags:["Node.js","Express","REST"], rating:4.7, students:"400K", match:99, reason:"Node.js fundamentals are your critical gap from the assessment. Start here." },
      { id:2, title:"CS50's Web Programming", provider:"edX (Harvard)", duration:"12 weeks", difficulty:"Beginner", tags:["Python","JavaScript","SQL"], rating:4.9, students:"400K", match:96, reason:"Free Harvard course that builds solid CS + web fundamentals simultaneously." },
      { id:3, title:"SQL and PostgreSQL — Complete Guide", provider:"Udemy", duration:"22 hrs", difficulty:"Beginner", tags:["PostgreSQL","SQL","Databases"], rating:4.8, students:"80K", match:93, reason:"Databases & ORM scored low on your test. SQL is the most essential backend skill." },
      { id:4, title:"HTTP & REST API Design", provider:"Pluralsight", duration:"5 hrs", difficulty:"Beginner", tags:["REST","HTTP","API Design"], rating:4.6, students:"120K", match:89, reason:"REST API design principles are tested in every backend interview." },
      { id:5, title:"Git & GitHub for Developers", provider:"Udemy", duration:"5 hrs", difficulty:"Beginner", tags:["Git","GitHub","Branching"], rating:4.7, students:"300K", match:85, reason:"Version control is the foundation of professional backend development." },
      { id:6, title:"Python for Everybody", provider:"Coursera (U. Michigan)", duration:"20 hrs", difficulty:"Beginner", tags:["Python","Basics","Scripting"], rating:4.8, students:"1.2M", match:82, reason:"Python is the second most popular backend language. Adds versatility to Node.js skills." },
    ],
    Intermediate: [
      { id:1, title:"Node.js: The Complete Guide", provider:"Udemy (Maximilian Schwarzmüller)", duration:"40 hrs", difficulty:"Intermediate", tags:["Node.js","REST","GraphQL","Auth"], rating:4.8, students:"300K", match:98, reason:"Your test shows REST & auth gaps. Most comprehensive Node.js course covering your weak areas." },
      { id:2, title:"Databases & SQL — Complete Course", provider:"Udemy (Jose Portilla)", duration:"22 hrs", difficulty:"Intermediate", tags:["SQL","PostgreSQL","Indexes","Transactions"], rating:4.8, students:"150K", match:95, reason:"Advanced SQL patterns like transactions and indexing are your next step per assessment." },
      { id:3, title:"FastAPI — Modern Python APIs", provider:"Udemy", duration:"12 hrs", difficulty:"Intermediate", tags:["FastAPI","Python","OpenAPI"], rating:4.8, students:"80K", match:91, reason:"FastAPI is the fastest-growing Python backend framework. High demand in job listings." },
      { id:4, title:"System Design Interview Prep", provider:"Educative.io", duration:"40 hrs", difficulty:"Intermediate", tags:["Scalability","Distributed Systems","CAP"], rating:4.8, students:"200K", match:88, reason:"System design was flagged in your assessment. Required for mid-to-senior backend roles." },
      { id:5, title:"JWT, OAuth & API Security", provider:"Udemy", duration:"8 hrs", difficulty:"Intermediate", tags:["JWT","OAuth2","Security"], rating:4.7, students:"90K", match:84, reason:"Auth & security gaps from your test. Critical knowledge for any production backend." },
      { id:6, title:"Redis — Complete Caching Guide", provider:"Udemy", duration:"10 hrs", difficulty:"Intermediate", tags:["Redis","Caching","Pub/Sub"], rating:4.7, students:"60K", match:80, reason:"Redis caching skills are expected for backend performance optimization at mid-level." },
    ],
    Skilled: [
      { id:1, title:"Designing Data-Intensive Applications", provider:"O'Reilly (Book)", duration:"Self-paced", difficulty:"Advanced", tags:["Distributed Systems","Kafka","Consistency"], rating:4.9, students:"100K", match:99, reason:"The most important backend architecture book. Required reading for senior engineers." },
      { id:2, title:"Microservices Architecture", provider:"Udemy (Stephen Grider)", duration:"54 hrs", difficulty:"Advanced", tags:["Microservices","Docker","K8s","Event Sourcing"], rating:4.8, students:"120K", match:96, reason:"Microservices architecture is the standard for large-scale backend systems." },
      { id:3, title:"Apache Kafka for Developers", provider:"Udemy (Stephane Maarek)", duration:"15 hrs", difficulty:"Advanced", tags:["Kafka","Event Streaming","Pub/Sub"], rating:4.8, students:"150K", match:93, reason:"Event-driven architecture with Kafka is a core skill gap for senior backend engineers." },
      { id:4, title:"PostgreSQL Performance Tuning", provider:"Udemy", duration:"10 hrs", difficulty:"Advanced", tags:["PostgreSQL","Query Plans","Indexing"], rating:4.7, students:"30K", match:89, reason:"Database performance tuning is what separates mid from senior backend engineers." },
      { id:5, title:"AWS Solutions Architect — Associate", provider:"Udemy (Stephane Maarek)", duration:"27 hrs", difficulty:"Advanced", tags:["AWS","Cloud","Architecture"], rating:4.9, students:"600K", match:85, reason:"Cloud architecture skills are now expected of senior backend developers." },
      { id:6, title:"gRPC with Node.js & Protocol Buffers", provider:"Udemy", duration:"8 hrs", difficulty:"Advanced", tags:["gRPC","Protobuf","Microservices"], rating:4.6, students:"20K", match:81, reason:"gRPC is replacing REST in high-performance microservice communication." },
    ],
  },

  "fullstack-dev": {
    Basic: [
      { id:1, title:"The Odin Project — Full Stack Path", provider:"The Odin Project (Free)", duration:"Self-paced", difficulty:"Beginner", tags:["HTML","CSS","JavaScript","Node.js"], rating:4.9, students:"500K", match:99, reason:"The most comprehensive free full-stack curriculum. Covers every gap in your assessment." },
      { id:2, title:"CS50's Web Programming", provider:"edX (Harvard)", duration:"12 weeks", difficulty:"Beginner", tags:["Python","JavaScript","SQL"], rating:4.9, students:"400K", match:96, reason:"Harvard's free course that builds real full-stack CS fundamentals." },
      { id:3, title:"React — The Complete Guide", provider:"Udemy (Maximilian Schwarzmüller)", duration:"48 hrs", difficulty:"Beginner", tags:["React","Hooks","State"], rating:4.8, students:"700K", match:93, reason:"React & Node.js is your biggest gap from the test. React is the #1 frontend skill." },
      { id:4, title:"Node.js & Express Crash Course", provider:"Traversy Media (YouTube)", duration:"8 hrs", difficulty:"Beginner", tags:["Node.js","Express","REST"], rating:4.7, students:"600K", match:89, reason:"Covers the backend side of your full-stack gap quickly and practically." },
      { id:5, title:"PostgreSQL & SQL Essentials", provider:"freeCodeCamp", duration:"5 hrs", difficulty:"Beginner", tags:["SQL","PostgreSQL","CRUD"], rating:4.7, students:"400K", match:85, reason:"Databases & APIs flagged in assessment. SQL is the foundational database skill." },
      { id:6, title:"Git for Everyone", provider:"Udemy", duration:"5 hrs", difficulty:"Beginner", tags:["Git","GitHub","Merge","Rebase"], rating:4.7, students:"350K", match:81, reason:"DevOps & deployment starts with mastering version control." },
    ],
    Intermediate: [
      { id:1, title:"Full-Stack Open 2024", provider:"University of Helsinki", duration:"Self-paced", difficulty:"Intermediate", tags:["React","Node.js","GraphQL","TypeScript"], rating:4.9, students:"200K", match:98, reason:"Your test shows JS/TS and full-stack gaps. Helsinki's course is free and industry-quality." },
      { id:2, title:"Next.js 14 — The Complete Guide", provider:"Udemy", duration:"25 hrs", difficulty:"Intermediate", tags:["Next.js","SSR","App Router"], rating:4.8, students:"150K", match:95, reason:"Next.js is now standard for React full-stack apps. Fills your deployment gap." },
      { id:3, title:"TypeScript: The Complete Guide", provider:"Udemy (Stephen Grider)", duration:"27 hrs", difficulty:"Intermediate", tags:["TypeScript","Interfaces","Generics"], rating:4.8, students:"200K", match:91, reason:"TypeScript required in 70%+ of full-stack job listings. Key skill gap from your assessment." },
      { id:4, title:"PostgreSQL — Complete Guide", provider:"Udemy", duration:"22 hrs", difficulty:"Intermediate", tags:["PostgreSQL","Joins","Indexes"], rating:4.8, students:"80K", match:87, reason:"Advanced database skills for full-stack engineers going beyond basic CRUD." },
      { id:5, title:"Docker for Full-Stack Developers", provider:"Udemy", duration:"12 hrs", difficulty:"Intermediate", tags:["Docker","Compose","Deployment"], rating:4.7, students:"100K", match:83, reason:"Docker was flagged in your DevOps & deployment gap. Now standard for full-stack teams." },
      { id:6, title:"CI/CD with GitHub Actions", provider:"Udemy", duration:"8 hrs", difficulty:"Intermediate", tags:["GitHub Actions","CI/CD","Deployment"], rating:4.7, students:"70K", match:79, reason:"Automated deployment is expected of modern full-stack developers." },
    ],
    Skilled: [
      { id:1, title:"System Design Interview — An Insider's Guide", provider:"Educative.io", duration:"40 hrs", difficulty:"Advanced", tags:["System Design","Scalability","Architecture"], rating:4.9, students:"200K", match:99, reason:"System design is the single most important skill for senior full-stack roles." },
      { id:2, title:"AWS Developer Associate Certification", provider:"Udemy (Stephane Maarek)", duration:"30 hrs", difficulty:"Advanced", tags:["AWS","Lambda","DynamoDB"], rating:4.8, students:"250K", match:96, reason:"Cloud deployment skills are now expected of senior full-stack engineers." },
      { id:3, title:"Microservices with Node.js and React", provider:"Udemy (Stephen Grider)", duration:"54 hrs", difficulty:"Advanced", tags:["Microservices","K8s","Event Bus"], rating:4.8, students:"120K", match:92, reason:"Microservices architecture is the standard for large-scale full-stack systems." },
      { id:4, title:"Testing Full-Stack Applications", provider:"Udemy", duration:"18 hrs", difficulty:"Advanced", tags:["E2E Testing","Cypress","Playwright"], rating:4.7, students:"40K", match:88, reason:"End-to-end testing is required knowledge for senior full-stack engineers." },
      { id:5, title:"Database Design & Performance Tuning", provider:"Udemy", duration:"15 hrs", difficulty:"Advanced", tags:["Schema Design","Indexing","Sharding"], rating:4.7, students:"35K", match:84, reason:"Advanced database architecture separates senior from mid-level full-stack engineers." },
      { id:6, title:"Open Source Full-Stack Contribution", provider:"GitHub (Self-guided)", duration:"Ongoing", difficulty:"Advanced", tags:["Open Source","Collaboration","Architecture"], rating:4.9, students:"N/A", match:80, reason:"Senior engineers are expected to contribute to and understand large codebases." },
    ],
  },

  "devops-engineer": {
    Basic: [
      { id:1, title:"Linux Command Line Basics", provider:"Udacity (Free)", duration:"16 hrs", difficulty:"Beginner", tags:["Linux","Bash","Shell"], rating:4.7, students:"400K", match:99, reason:"Linux is the foundation of all DevOps work. Your assessment confirms this starting point." },
      { id:2, title:"Docker for Beginners — Hands-On DevOps", provider:"Udemy", duration:"10 hrs", difficulty:"Beginner", tags:["Docker","Containers","Images"], rating:4.8, students:"300K", match:96, reason:"Docker is the most in-demand DevOps skill. Beginner-friendly and hands-on." },
      { id:3, title:"Git & GitHub Full Course", provider:"freeCodeCamp", duration:"6 hrs", difficulty:"Beginner", tags:["Git","Branching","GitHub"], rating:4.7, students:"700K", match:92, reason:"Version control mastery is a prerequisite before tackling CI/CD pipelines." },
      { id:4, title:"Jenkins — Beginner to Pro", provider:"Udemy", duration:"12 hrs", difficulty:"Beginner", tags:["Jenkins","CI/CD","Automation"], rating:4.6, students:"150K", match:88, reason:"Jenkins is the most widely used CI/CD tool in enterprises." },
      { id:5, title:"AWS Cloud Practitioner Essentials", provider:"AWS Training (Free)", duration:"6 hrs", difficulty:"Beginner", tags:["AWS","EC2","S3","IAM"], rating:4.8, students:"1M", match:84, reason:"Cloud fundamentals are essential for any DevOps role. Free official AWS course." },
      { id:6, title:"Networking Fundamentals for DevOps", provider:"Pluralsight", duration:"8 hrs", difficulty:"Beginner", tags:["TCP/IP","DNS","HTTP","Firewalls"], rating:4.5, students:"80K", match:80, reason:"Networking knowledge underpins everything from load balancers to K8s networking." },
    ],
    Intermediate: [
      { id:1, title:"Docker & Kubernetes: The Practical Guide", provider:"Udemy (Maximilian Schwarzmüller)", duration:"24 hrs", difficulty:"Intermediate", tags:["Docker","Kubernetes","Helm"], rating:4.8, students:"180K", match:98, reason:"Your test shows container orchestration gaps. The most complete Docker + K8s course." },
      { id:2, title:"HashiCorp Terraform Associate Prep", provider:"Udemy", duration:"18 hrs", difficulty:"Intermediate", tags:["Terraform","IaC","AWS"], rating:4.8, students:"120K", match:95, reason:"Terraform is the standard IaC tool. Certification validates a critical DevOps skill." },
      { id:3, title:"GitHub Actions — CI/CD Complete Pipeline", provider:"Udemy", duration:"10 hrs", difficulty:"Intermediate", tags:["GitHub Actions","CI/CD","YAML"], rating:4.7, students:"90K", match:91, reason:"GitHub Actions is the most-adopted CI/CD tool for modern teams." },
      { id:4, title:"AWS Solutions Architect Associate", provider:"Udemy (Stephane Maarek)", duration:"27 hrs", difficulty:"Intermediate", tags:["AWS","VPC","IAM","Architecture"], rating:4.9, students:"600K", match:87, reason:"The AWS SAA is the most valuable cloud certification for DevOps engineers." },
      { id:5, title:"Prometheus & Grafana Monitoring Stack", provider:"Udemy", duration:"12 hrs", difficulty:"Intermediate", tags:["Prometheus","Grafana","Alerting"], rating:4.7, students:"55K", match:83, reason:"Monitoring & IaC was flagged in your test. Prometheus + Grafana is the industry standard." },
      { id:6, title:"Ansible for DevOps — Hands-On", provider:"Udemy", duration:"8 hrs", difficulty:"Intermediate", tags:["Ansible","Configuration","Automation"], rating:4.7, students:"100K", match:79, reason:"Configuration management complements IaC and is expected at mid-level DevOps." },
    ],
    Skilled: [
      { id:1, title:"Certified Kubernetes Administrator (CKA)", provider:"Linux Foundation / Udemy", duration:"30 hrs", difficulty:"Advanced", tags:["Kubernetes","Cluster Admin","CKAD"], rating:4.9, students:"200K", match:99, reason:"CKA is the gold standard Kubernetes certification. Your strong foundation is ready." },
      { id:2, title:"AWS DevOps Engineer Professional", provider:"AWS / Udemy", duration:"25 hrs", difficulty:"Advanced", tags:["CodePipeline","CloudFormation","DevOps Pro"], rating:4.8, students:"80K", match:96, reason:"The AWS DevOps Pro is the most sought-after credential for senior DevOps engineers." },
      { id:3, title:"SRE Fundamentals (Google)", provider:"Coursera (Google)", duration:"3 months", difficulty:"Advanced", tags:["SRE","SLOs","Error Budgets","Reliability"], rating:4.8, students:"60K", match:93, reason:"SRE is the senior evolution of DevOps. Google's own course is definitive." },
      { id:4, title:"Service Mesh with Istio", provider:"Udemy", duration:"10 hrs", difficulty:"Advanced", tags:["Istio","Service Mesh","mTLS"], rating:4.6, students:"25K", match:89, reason:"Service mesh is an advanced skill for engineers managing large Kubernetes clusters." },
      { id:5, title:"FinOps: Cloud Cost Optimization", provider:"Linux Foundation", duration:"8 hrs", difficulty:"Advanced", tags:["FinOps","Cost","Optimization"], rating:4.7, students:"15K", match:85, reason:"Cloud cost management is now a senior DevOps responsibility at most organizations." },
      { id:6, title:"Platform Engineering with Backstage", provider:"Udemy", duration:"12 hrs", difficulty:"Advanced", tags:["Backstage","IDP","Platform Eng"], rating:4.6, students:"10K", match:81, reason:"Platform engineering is the emerging specialization beyond traditional DevOps." },
    ],
  },

  "data-scientist": {
    Basic: [
      { id:1, title:"Python for Everybody", provider:"Coursera (U. Michigan)", duration:"20 hrs", difficulty:"Beginner", tags:["Python","Variables","Functions"], rating:4.8, students:"1.2M", match:99, reason:"Python scored lowest on your assessment. This is the most beginner-friendly entry point." },
      { id:2, title:"Statistics & Probability — Khan Academy", provider:"Khan Academy", duration:"Self-paced", difficulty:"Beginner", tags:["Stats","Probability","Distributions"], rating:4.7, students:"800K", match:96, reason:"Statistics & Math was flagged in your test. Khan Academy is the clearest free resource." },
      { id:3, title:"Intro to SQL", provider:"Mode Analytics (Free)", duration:"6 hrs", difficulty:"Beginner", tags:["SQL","SELECT","JOINs"], rating:4.6, students:"400K", match:92, reason:"SQL & data wrangling is a core skill gap. This free course gets you productive fast." },
      { id:4, title:"Data Analysis with Python", provider:"freeCodeCamp", duration:"12 hrs", difficulty:"Beginner", tags:["Pandas","NumPy","Analysis"], rating:4.7, students:"500K", match:88, reason:"Builds on Python basics with data-specific libraries you'll use daily." },
      { id:5, title:"Google Data Analytics Certificate", provider:"Coursera (Google)", duration:"6 months", difficulty:"Beginner", tags:["Tableau","SQL","Data Analysis"], rating:4.8, students:"900K", match:84, reason:"Industry-recognized credential covering the end-to-end data analytics workflow." },
      { id:6, title:"Data Visualization with Matplotlib & Seaborn", provider:"Udemy", duration:"8 hrs", difficulty:"Beginner", tags:["Matplotlib","Seaborn","Plots"], rating:4.5, students:"120K", match:80, reason:"Data visualization scored low. Visualization is a core deliverable skill for data scientists." },
    ],
    Intermediate: [
      { id:1, title:"Machine Learning Specialization", provider:"Coursera (DeepLearning.AI)", duration:"3 months", difficulty:"Intermediate", tags:["Supervised ML","Neural Nets","Scikit-learn"], rating:4.9, students:"450K", match:98, reason:"You have the foundations — this is the definitive next step into machine learning." },
      { id:2, title:"Statistics for Data Science (MIT)", provider:"edX (MIT)", duration:"16 weeks", difficulty:"Intermediate", tags:["Inference","Probability","Regression"], rating:4.8, students:"120K", match:95, reason:"Strengthens the statistical reasoning your assessment flagged as a gap." },
      { id:3, title:"SQL for Data Science", provider:"Coursera (UC Davis)", duration:"18 hrs", difficulty:"Intermediate", tags:["Window Functions","CTEs","Query Optimization"], rating:4.7, students:"200K", match:91, reason:"Intermediate SQL — window functions and CTEs are regularly tested in data science interviews." },
      { id:4, title:"Tableau Desktop Specialist", provider:"Udemy", duration:"14 hrs", difficulty:"Intermediate", tags:["Tableau","Dashboards","BI"], rating:4.6, students:"85K", match:87, reason:"Tableau is the top enterprise data viz tool. Gets you to industry-standard visualization." },
      { id:5, title:"Kaggle — 30 Days of ML", provider:"Kaggle (Free)", duration:"30 days", difficulty:"Intermediate", tags:["ML","Competition","EDA"], rating:4.9, students:"300K", match:83, reason:"Hands-on competition experience separates candidates in data science interviews." },
      { id:6, title:"Python for Data Science Bootcamp", provider:"Udemy", duration:"25 hrs", difficulty:"Intermediate", tags:["Pandas","NumPy","Scikit-learn"], rating:4.8, students:"180K", match:79, reason:"Bridges theory to hands-on ML work with the libraries data scientists use daily." },
    ],
    Skilled: [
      { id:1, title:"Deep Learning Specialization", provider:"Coursera (DeepLearning.AI)", duration:"5 months", difficulty:"Advanced", tags:["CNNs","RNNs","Transformers","DL"], rating:4.9, students:"380K", match:99, reason:"Your strong ML foundation is ready for deep learning specialization. Industry benchmark." },
      { id:2, title:"MLOps Specialization", provider:"Coursera (DeepLearning.AI)", duration:"4 months", difficulty:"Advanced", tags:["MLOps","Model Deployment","Pipelines"], rating:4.8, students:"90K", match:96, reason:"Production ML skills are rare and highly valued — directly boosts your market value." },
      { id:3, title:"NLP Specialization", provider:"Coursera (DeepLearning.AI)", duration:"4 months", difficulty:"Advanced", tags:["NLP","BERT","Transformers","LLMs"], rating:4.9, students:"200K", match:93, reason:"NLP and LLM skills are the hottest area in data science right now." },
      { id:4, title:"Feature Engineering for Machine Learning", provider:"Udemy", duration:"10 hrs", difficulty:"Advanced", tags:["Features","Preprocessing","Encoding"], rating:4.7, students:"45K", match:89, reason:"Feature engineering is a high-impact skill gap — it wins Kaggle competitions." },
      { id:5, title:"Apache Spark & PySpark for Big Data", provider:"Udemy", duration:"18 hrs", difficulty:"Advanced", tags:["Spark","PySpark","Big Data"], rating:4.6, students:"70K", match:85, reason:"Enterprise data science requires big data tools. Spark is the industry standard." },
      { id:6, title:"Designing ML Systems (Book)", provider:"O'Reilly", duration:"Self-paced", difficulty:"Advanced", tags:["ML Systems","Architecture","Production"], rating:4.9, students:"30K", match:81, reason:"Systems thinking for ML is what senior data scientists are expected to have." },
    ],
  },

  "ai-ml-engineer": {
    Basic: [
      { id:1, title:"Python for Everybody", provider:"Coursera (U. Michigan)", duration:"20 hrs", difficulty:"Beginner", tags:["Python","Programming","Basics"], rating:4.8, students:"1.2M", match:99, reason:"Python is the primary language for AI/ML. Your assessment shows this is the right starting point." },
      { id:2, title:"Mathematics for Machine Learning", provider:"Coursera (Imperial College)", duration:"4 months", difficulty:"Beginner", tags:["Linear Algebra","Calculus","Statistics"], rating:4.8, students:"400K", match:96, reason:"Math & probability scored low on your test. This covers the exact math AI/ML requires." },
      { id:3, title:"Deep Learning Fundamentals", provider:"fast.ai (Free)", duration:"Self-paced", difficulty:"Beginner", tags:["Deep Learning","PyTorch","CNNs"], rating:4.9, students:"300K", match:93, reason:"fast.ai's practical-first approach is the best entry point to deep learning for beginners." },
      { id:4, title:"Natural Language Processing with Python", provider:"NLTK Book (Free)", duration:"Self-paced", difficulty:"Beginner", tags:["NLP","Tokenization","NLTK"], rating:4.6, students:"200K", match:89, reason:"NLP & LLMs is a key skill area. Start with foundational NLP concepts before transformers." },
      { id:5, title:"Intro to Machine Learning", provider:"Kaggle (Free)", duration:"5 hrs", difficulty:"Beginner", tags:["ML","Decision Trees","Random Forest"], rating:4.7, students:"500K", match:84, reason:"Hands-on intro to ML fundamentals from Kaggle — interactive and free." },
      { id:6, title:"PyTorch for Deep Learning — Zero to Mastery", provider:"Udemy (Daniel Bourke)", duration:"44 hrs", difficulty:"Beginner", tags:["PyTorch","Tensors","Neural Nets"], rating:4.8, students:"100K", match:80, reason:"Python & PyTorch is a core skill gap from your test. Best beginner PyTorch course." },
    ],
    Intermediate: [
      { id:1, title:"Deep Learning Specialization", provider:"Coursera (DeepLearning.AI)", duration:"5 months", difficulty:"Intermediate", tags:["CNNs","RNNs","Optimization","Backprop"], rating:4.9, students:"380K", match:98, reason:"Your test shows deep learning gaps. This is the industry gold standard course." },
      { id:2, title:"NLP Specialization", provider:"Coursera (DeepLearning.AI)", duration:"4 months", difficulty:"Intermediate", tags:["Transformers","Attention","BERT"], rating:4.9, students:"200K", match:95, reason:"NLP & LLMs is a key specialization. This covers transformers and modern NLP architecture." },
      { id:3, title:"PyTorch — Deep Learning with Python", provider:"Udemy", duration:"24 hrs", difficulty:"Intermediate", tags:["PyTorch","Custom Datasets","Transfer Learning"], rating:4.8, students:"80K", match:91, reason:"Python & PyTorch scored as a gap. Bridges your foundations to production-grade DL code." },
      { id:4, title:"MLflow — MLOps for Machine Learning", provider:"Udemy", duration:"10 hrs", difficulty:"Intermediate", tags:["MLflow","Experiment Tracking","Registry"], rating:4.7, students:"30K", match:87, reason:"MLOps & deployment gaps flagged on your test. MLflow is the standard experiment tracking tool." },
      { id:5, title:"Hugging Face NLP Course", provider:"Hugging Face (Free)", duration:"Self-paced", difficulty:"Intermediate", tags:["Transformers","BERT","GPT","Fine-tuning"], rating:4.9, students:"150K", match:83, reason:"The official Hugging Face course on transformers — the most in-demand AI skill right now." },
      { id:6, title:"Probability and Statistics for ML", provider:"Coursera (Duke)", duration:"3 months", difficulty:"Intermediate", tags:["Bayesian","Distributions","Inference"], rating:4.7, students:"80K", match:79, reason:"Math & probability is the foundation under all ML algorithms." },
    ],
    Skilled: [
      { id:1, title:"LLM Engineering — Building LLM Apps", provider:"Udemy / DeepLearning.AI", duration:"20 hrs", difficulty:"Advanced", tags:["LLMs","RAG","LangChain","Agents"], rating:4.9, students:"80K", match:99, reason:"LLM engineering is the hottest skill in AI right now. Your foundation is ready for this." },
      { id:2, title:"MLOps Specialization", provider:"Coursera (DeepLearning.AI)", duration:"4 months", difficulty:"Advanced", tags:["MLOps","CI/CD","Monitoring","Deployment"], rating:4.8, students:"90K", match:96, reason:"Production AI skills are rare and highly valued in senior ML engineer roles." },
      { id:3, title:"Reinforcement Learning Specialization", provider:"Coursera (U. Alberta)", duration:"4 months", difficulty:"Advanced", tags:["RL","Q-Learning","Policy Gradient"], rating:4.7, students:"40K", match:92, reason:"RL is the next frontier beyond supervised/unsupervised ML for senior AI engineers." },
      { id:4, title:"Full Stack Deep Learning", provider:"FSDL (Free)", duration:"Self-paced", difficulty:"Advanced", tags:["System Design","Data","Deployment","Infra"], rating:4.9, students:"50K", match:88, reason:"The best course for end-to-end production ML system design." },
      { id:5, title:"Computer Vision with Deep Learning", provider:"fast.ai", duration:"40 hrs", difficulty:"Advanced", tags:["CV","CNNs","Detection","Segmentation"], rating:4.8, students:"60K", match:84, reason:"Computer vision specialization is a high-value niche for senior AI engineers." },
      { id:6, title:"Stanford CS224N — NLP with Deep Learning", provider:"Stanford (Free, YouTube)", duration:"Self-paced", difficulty:"Advanced", tags:["NLP","Transformers","Research"], rating:4.9, students:"100K", match:80, reason:"Stanford's graduate-level NLP course. The research-level understanding senior AI roles require." },
    ],
  },

  "android-dev": {
    Basic: [
      { id:1, title:"Android Basics with Compose", provider:"Google (Free)", duration:"Self-paced", difficulty:"Beginner", tags:["Kotlin","Compose","Android"], rating:4.9, students:"500K", match:99, reason:"Google's official beginner course. Covers your Kotlin and Compose gaps from the assessment." },
      { id:2, title:"Kotlin Bootcamp for Programmers", provider:"Udacity / Google", duration:"15 hrs", difficulty:"Beginner", tags:["Kotlin","Functions","Classes"], rating:4.8, students:"300K", match:96, reason:"Kotlin scored as a foundational gap. This official Google-backed course fixes that." },
      { id:3, title:"Android Development for Beginners", provider:"Udemy", duration:"30 hrs", difficulty:"Beginner", tags:["Android SDK","Activities","Intents"], rating:4.7, students:"400K", match:92, reason:"Android SDK concepts (Activity lifecycle, Manifest) are key gaps from your assessment." },
      { id:4, title:"Jetpack Compose — Build Android Apps", provider:"Udemy", duration:"18 hrs", difficulty:"Beginner", tags:["Compose","State","Layouts"], rating:4.8, students:"150K", match:88, reason:"Jetpack Compose is now the standard Android UI framework. Your test flagged this gap." },
      { id:5, title:"Retrofit & REST APIs for Android", provider:"YouTube / ProgrammingWithMosh", duration:"4 hrs", difficulty:"Beginner", tags:["Retrofit","APIs","JSON"], rating:4.7, students:"200K", match:83, reason:"Networking & APIs is a gap area. Retrofit is the standard Android HTTP library." },
      { id:6, title:"Android Architecture Patterns — MVVM", provider:"YouTube / CodeWithChris", duration:"5 hrs", difficulty:"Beginner", tags:["MVVM","ViewModel","LiveData"], rating:4.6, students:"150K", match:79, reason:"Architecture patterns are expected from day one in any Android developer role." },
    ],
    Intermediate: [
      { id:1, title:"Android Developer Masterclass", provider:"Udemy (Denis Panjuta)", duration:"62 hrs", difficulty:"Intermediate", tags:["Kotlin","Compose","Room","Retrofit"], rating:4.7, students:"120K", match:98, reason:"Most comprehensive Android course covering all your test gap areas in one place." },
      { id:2, title:"Jetpack Compose Animations & UX", provider:"Udemy", duration:"10 hrs", difficulty:"Intermediate", tags:["Animations","Navigation","UX"], rating:4.7, students:"40K", match:94, reason:"Jetpack Compose mastery is the next step per your assessment. Focus on advanced Compose." },
      { id:3, title:"Android Architecture Components — MVVM + Hilt", provider:"Udemy", duration:"14 hrs", difficulty:"Intermediate", tags:["Hilt","DI","ViewModel","Room"], rating:4.8, students:"60K", match:91, reason:"Architecture Patterns gap from test. Hilt for dependency injection is now the standard." },
      { id:4, title:"Kotlin Coroutines & Flow — Complete Guide", provider:"Udemy", duration:"12 hrs", difficulty:"Intermediate", tags:["Coroutines","Flow","Async"], rating:4.8, students:"50K", match:87, reason:"Coroutines are the modern way to handle async in Android. A critical skill gap to close." },
      { id:5, title:"Firebase for Android", provider:"Google / Udemy", duration:"10 hrs", difficulty:"Intermediate", tags:["Firebase","Auth","Firestore","Crashlytics"], rating:4.7, students:"80K", match:83, reason:"Firebase integration is expected in almost every Android developer role." },
      { id:6, title:"Android Testing — Unit & Instrumented", provider:"Udemy", duration:"8 hrs", difficulty:"Intermediate", tags:["JUnit","Mockk","Espresso"], rating:4.6, students:"25K", match:79, reason:"Testing is required for mid-to-senior Android developers." },
    ],
    Skilled: [
      { id:1, title:"Android Multi-Module Architecture", provider:"Udemy", duration:"15 hrs", difficulty:"Advanced", tags:["Modularization","Clean Arch","Scalability"], rating:4.7, students:"20K", match:99, reason:"Multi-module architecture is the standard for large Android apps at senior level." },
      { id:2, title:"Kotlin Multiplatform Mobile (KMM)", provider:"JetBrains (Free)", duration:"Self-paced", difficulty:"Advanced", tags:["KMM","iOS","Shared Code"], rating:4.8, students:"30K", match:96, reason:"KMM lets you share logic between Android and iOS — a highly differentiated senior skill." },
      { id:3, title:"Android Performance Profiling", provider:"Google / Udacity", duration:"8 hrs", difficulty:"Advanced", tags:["Profiler","Rendering","Memory"], rating:4.7, students:"15K", match:92, reason:"Performance optimization is what separates senior Android developers in interviews." },
      { id:4, title:"Publish to Play Store — App Launch", provider:"Udemy", duration:"5 hrs", difficulty:"Advanced", tags:["Play Store","Release","Signing"], rating:4.6, students:"100K", match:87, reason:"End-to-end app publishing and release management is required for senior roles." },
      { id:5, title:"Android Security Best Practices", provider:"Google (Free)", duration:"8 hrs", difficulty:"Advanced", tags:["Security","Encryption","Keystore"], rating:4.8, students:"40K", match:83, reason:"Android security is a senior-level requirement in banking, healthcare and enterprise apps." },
      { id:6, title:"Wear OS & Automotive Android", provider:"Google (Free)", duration:"Self-paced", difficulty:"Advanced", tags:["Wear OS","Automotive","Embedded"], rating:4.5, students:"10K", match:79, reason:"Emerging Android platforms offer specialization with low competition and high demand." },
    ],
  },

  "ios-dev": {
    Basic: [
      { id:1, title:"iOS & SwiftUI — Complete iOS App Development", provider:"Udemy (Angela Yu)", duration:"58 hrs", difficulty:"Beginner", tags:["Swift","SwiftUI","Xcode"], rating:4.8, students:"600K", match:99, reason:"The most beginner-friendly iOS course. Covers every gap flagged in your assessment." },
      { id:2, title:"100 Days of SwiftUI", provider:"Paul Hudson (Hacking with Swift)", duration:"Self-paced", difficulty:"Beginner", tags:["SwiftUI","Projects","Swift"], rating:4.9, students:"300K", match:96, reason:"Swift & SwiftUI gaps from your test. 100 daily lessons, completely free and project-based." },
      { id:3, title:"Swift Programming — Complete Guide", provider:"Udemy", duration:"24 hrs", difficulty:"Beginner", tags:["Swift","Optionals","Closures"], rating:4.7, students:"200K", match:92, reason:"Swift fundamentals (optionals, guard let) were flagged. This goes deep on the language." },
      { id:4, title:"iOS Networking with URLSession", provider:"Stanford CS193P (YouTube)", duration:"Free", difficulty:"Beginner", tags:["URLSession","Codable","APIs"], rating:4.9, students:"150K", match:88, reason:"Networking & APIs is a key gap area. Stanford's free lectures are world-class." },
      { id:5, title:"Xcode Essentials for Beginners", provider:"Apple Developer (Free)", duration:"Self-paced", difficulty:"Beginner", tags:["Xcode","Debugging","Simulator"], rating:4.7, students:"200K", match:83, reason:"Xcode & Instruments was flagged. Apple's own tutorial is the best starting point." },
      { id:6, title:"iOS Architecture: MVC to MVVM", provider:"YouTube / Sean Allen", duration:"6 hrs", difficulty:"Beginner", tags:["MVC","MVVM","Architecture"], rating:4.7, students:"100K", match:79, reason:"App architecture is expected from day one in iOS developer interviews." },
    ],
    Intermediate: [
      { id:1, title:"iOS 17 & Swift — Complete Developer Course", provider:"Udemy (Angela Yu)", duration:"60 hrs", difficulty:"Intermediate", tags:["SwiftUI","UIKit","Core Data"], rating:4.8, students:"300K", match:98, reason:"Your test shows gaps across Swift, UIKit & architecture. This covers all of them." },
      { id:2, title:"Combine Framework — Reactive Programming", provider:"Udemy", duration:"12 hrs", difficulty:"Intermediate", tags:["Combine","Publishers","Subscribers"], rating:4.7, students:"30K", match:94, reason:"App architecture gap includes Combine patterns. Combine is now standard in modern iOS apps." },
      { id:3, title:"Core Data & SwiftData Mastery", provider:"Udemy", duration:"10 hrs", difficulty:"Intermediate", tags:["CoreData","SwiftData","Persistence"], rating:4.7, students:"40K", match:90, reason:"Data persistence is a key part of iOS architecture that your assessment flagged." },
      { id:4, title:"iOS Networking — Advanced URLSession & Async/Await", provider:"Udemy", duration:"8 hrs", difficulty:"Intermediate", tags:["Async/Await","URLSession","Error Handling"], rating:4.7, students:"20K", match:86, reason:"Modern iOS networking with async/await is now the standard pattern." },
      { id:5, title:"TestFlight & App Store Submission", provider:"Udemy", duration:"5 hrs", difficulty:"Intermediate", tags:["TestFlight","App Store","Provisioning"], rating:4.6, students:"80K", match:82, reason:"Xcode & Instruments gap includes deployment. Understanding TestFlight is essential." },
      { id:6, title:"iOS Unit & UI Testing", provider:"Udemy", duration:"8 hrs", difficulty:"Intermediate", tags:["XCTest","TDD","UI Testing"], rating:4.6, students:"20K", match:78, reason:"Testing skills are required for mid-to-senior iOS developer positions." },
    ],
    Skilled: [
      { id:1, title:"Advanced iOS Architecture — VIPER & TCA", provider:"Udemy", duration:"15 hrs", difficulty:"Advanced", tags:["VIPER","TCA","Modular"], rating:4.7, students:"15K", match:99, reason:"Advanced architecture patterns are the primary differentiator for senior iOS roles." },
      { id:2, title:"Instruments & Performance Profiling", provider:"Apple WWDC Videos (Free)", duration:"Self-paced", difficulty:"Advanced", tags:["Instruments","Memory","Rendering"], rating:4.9, students:"50K", match:96, reason:"Performance profiling separates senior iOS engineers in technical interviews." },
      { id:3, title:"Swift Concurrency — Actors & Structured Concurrency", provider:"Hacking with Swift", duration:"Self-paced", difficulty:"Advanced", tags:["Actors","async/await","Concurrency"], rating:4.8, students:"30K", match:92, reason:"Swift Concurrency is the modern replacement for GCD and is now required knowledge." },
      { id:4, title:"iOS Security: Keychain, Biometrics & App Transport", provider:"Udemy", duration:"6 hrs", difficulty:"Advanced", tags:["Keychain","Face ID","ATS"], rating:4.7, students:"10K", match:88, reason:"iOS security is a senior-level requirement in financial and healthcare apps." },
      { id:5, title:"Creating Frameworks & Swift Packages", provider:"Apple Developer (Free)", duration:"Self-paced", difficulty:"Advanced", tags:["SPM","Frameworks","Modularity"], rating:4.7, students:"20K", match:84, reason:"Framework and package creation is expected of senior iOS engineers building at scale." },
      { id:6, title:"visionOS Development with RealityKit", provider:"Apple WWDC (Free)", duration:"Self-paced", difficulty:"Advanced", tags:["visionOS","RealityKit","Spatial"], rating:4.8, students:"15K", match:80, reason:"Spatial computing is the most exciting new iOS platform with virtually no competition yet." },
    ],
  },

  "cybersecurity": {
    Basic: [
      { id:1, title:"Google Cybersecurity Certificate", provider:"Coursera (Google)", duration:"6 months", difficulty:"Beginner", tags:["Security","Linux","Networks","SIEM"], rating:4.8, students:"400K", match:99, reason:"Google's official cert covers your assessment gaps across networking, Linux and threat intelligence." },
      { id:2, title:"The Complete Ethical Hacking Course", provider:"Udemy (Joseph Delgadillo)", duration:"15 hrs", difficulty:"Beginner", tags:["Hacking","Kali Linux","Recon"], rating:4.7, students:"300K", match:96, reason:"Penetration testing was flagged. This beginner-friendly course starts from zero." },
      { id:3, title:"Linux Command Line Basics", provider:"Udacity (Free)", duration:"16 hrs", difficulty:"Beginner", tags:["Linux","Bash","CLI"], rating:4.7, students:"400K", match:92, reason:"Linux & CLI scored as a foundation gap. All security work runs on Linux." },
      { id:4, title:"Networking Fundamentals for Security", provider:"Pluralsight", duration:"8 hrs", difficulty:"Beginner", tags:["TCP/IP","DNS","Firewalls","OSI"], rating:4.5, students:"150K", match:88, reason:"Networking Basics is your first gap area from the assessment. Everything security runs on networks." },
      { id:5, title:"Cryptography I", provider:"Coursera (Stanford)", duration:"7 weeks", difficulty:"Beginner", tags:["Encryption","AES","RSA","Hashing"], rating:4.8, students:"200K", match:83, reason:"Cryptography scored as a gap. Stanford's free course is the definitive resource." },
      { id:6, title:"TryHackMe — Pre-Security Path", provider:"TryHackMe (Free)", duration:"Self-paced", difficulty:"Beginner", tags:["Labs","CTF","Hands-on"], rating:4.9, students:"600K", match:79, reason:"Hands-on interactive labs are the best way to learn security concepts from scratch." },
    ],
    Intermediate: [
      { id:1, title:"CompTIA Security+ Study Guide", provider:"Udemy (Jason Dion)", duration:"21 hrs", difficulty:"Intermediate", tags:["Security+","Certification","Threats"], rating:4.8, students:"250K", match:98, reason:"Security+ is the #1 entry-level security certification and directly validates your gaps from the test." },
      { id:2, title:"Practical Ethical Hacking", provider:"TCM Security", duration:"25 hrs", difficulty:"Intermediate", tags:["Pen Testing","OSINT","Exploitation"], rating:4.9, students:"200K", match:95, reason:"Penetration testing gap from your test. Industry-respected practical course from a CISO." },
      { id:3, title:"Malware Analysis & Threat Intelligence", provider:"Udemy", duration:"12 hrs", difficulty:"Intermediate", tags:["Malware","Reverse Engineering","Threat Intel"], rating:4.7, students:"40K", match:91, reason:"Threat intelligence was flagged in your assessment. High-value skill for SOC roles." },
      { id:4, title:"Web Application Penetration Testing", provider:"TCM Security", duration:"10 hrs", difficulty:"Intermediate", tags:["OWASP","Burp Suite","XSS","SQLi"], rating:4.8, students:"80K", match:87, reason:"OWASP Top 10 and Burp Suite are essential for application security roles." },
      { id:5, title:"Network Security & Cryptography", provider:"Coursera (UC San Diego)", duration:"3 months", difficulty:"Intermediate", tags:["Crypto","TLS","Firewalls","VPN"], rating:4.7, students:"100K", match:83, reason:"Builds on your cryptography fundamentals toward practical network security application." },
      { id:6, title:"SIEM with Splunk — Complete Guide", provider:"Udemy", duration:"10 hrs", difficulty:"Intermediate", tags:["Splunk","SIEM","Log Analysis"], rating:4.6, students:"60K", match:79, reason:"SIEM tools like Splunk are used in every enterprise SOC. High demand in job listings." },
    ],
    Skilled: [
      { id:1, title:"Offensive Security OSCP Prep", provider:"TCM Security / Offensive Security", duration:"Self-paced", difficulty:"Advanced", tags:["OSCP","Exploitation","Privilege Escalation"], rating:4.9, students:"50K", match:99, reason:"The OSCP is the most respected penetration testing certification. Your skills are ready." },
      { id:2, title:"Red Team Operations", provider:"TCM Security", duration:"20 hrs", difficulty:"Advanced", tags:["Red Team","C2","Post-Exploitation"], rating:4.8, students:"30K", match:96, reason:"Red team skills are the highest-value specialization in offensive security." },
      { id:3, title:"Cloud Security on AWS", provider:"Udemy / AWS", duration:"15 hrs", difficulty:"Advanced", tags:["AWS Security","IAM","GuardDuty"], rating:4.7, students:"50K", match:92, reason:"Cloud security is the fastest-growing security specialization. All enterprises run on cloud." },
      { id:4, title:"Reverse Engineering & Malware Analysis", provider:"Udemy", duration:"14 hrs", difficulty:"Advanced", tags:["IDA Pro","Assembly","RE"], rating:4.7, students:"20K", match:88, reason:"Malware analysis at the binary level is a rare, high-value skill for senior security engineers." },
      { id:5, title:"Bug Bounty Hunting — Advanced Techniques", provider:"TCM Security / HackerOne", duration:"Self-paced", difficulty:"Advanced", tags:["Bug Bounty","SSRF","IDOR","Advanced XSS"], rating:4.8, students:"40K", match:84, reason:"Bug bounty hunting combines all advanced techniques while providing real-world practice and income." },
      { id:6, title:"Zero Trust Architecture Design", provider:"Pluralsight / NIST", duration:"10 hrs", difficulty:"Advanced", tags:["Zero Trust","Architecture","NIST"], rating:4.7, students:"15K", match:80, reason:"Zero Trust is the modern enterprise security architecture model. Senior-level design skill." },
    ],
  },

  "cloud-architect": {
    Basic: [
      { id:1, title:"AWS Cloud Practitioner Essentials", provider:"AWS Training (Free)", duration:"6 hrs", difficulty:"Beginner", tags:["AWS","EC2","S3","IAM"], rating:4.8, students:"1M", match:99, reason:"AWS / GCP / Azure scored as your main gap. Start with the free official AWS foundation course." },
      { id:2, title:"Terraform for Beginners", provider:"Udemy", duration:"10 hrs", difficulty:"Beginner", tags:["Terraform","IaC","AWS"], rating:4.7, students:"200K", match:96, reason:"IaC & Terraform is a core gap from your assessment. This beginner course gets you hands-on fast." },
      { id:3, title:"Networking Fundamentals for Cloud", provider:"Pluralsight", duration:"8 hrs", difficulty:"Beginner", tags:["VPC","Subnets","DNS","Load Balancers"], rating:4.5, students:"100K", match:92, reason:"Networking & VPC scored as a gap. Cloud architecture is mostly networking at scale." },
      { id:4, title:"Docker for Beginners", provider:"Udemy", duration:"10 hrs", difficulty:"Beginner", tags:["Docker","Images","Compose"], rating:4.8, students:"300K", match:88, reason:"Containers & K8s is a gap area. Docker is the foundation before Kubernetes." },
      { id:5, title:"Linux Command Line Basics", provider:"Udacity (Free)", duration:"16 hrs", difficulty:"Beginner", tags:["Linux","Bash","SSH"], rating:4.7, students:"400K", match:83, reason:"All cloud operations run on Linux. This fills the CLI gap flagged in your test." },
      { id:6, title:"Cloud Security Fundamentals (AWS)", provider:"AWS Training (Free)", duration:"4 hrs", difficulty:"Beginner", tags:["IAM","Security Groups","Encryption"], rating:4.7, students:"400K", match:79, reason:"Security & compliance was flagged. Understanding cloud security from the start prevents costly mistakes." },
    ],
    Intermediate: [
      { id:1, title:"AWS Solutions Architect Associate", provider:"Udemy (Stephane Maarek)", duration:"27 hrs", difficulty:"Intermediate", tags:["AWS","VPC","RDS","ECS"], rating:4.9, students:"600K", match:98, reason:"The AWS SAA is the most valuable cloud certification. Your test gaps map directly to this syllabus." },
      { id:2, title:"Terraform — From Beginner to Expert", provider:"Udemy", duration:"18 hrs", difficulty:"Intermediate", tags:["Terraform","Modules","State","Workspaces"], rating:4.8, students:"120K", match:95, reason:"IaC & Terraform is your main gap from the assessment. This is the most comprehensive Terraform course." },
      { id:3, title:"Docker & Kubernetes — The Practical Guide", provider:"Udemy (Maximilian Schwarzmüller)", duration:"24 hrs", difficulty:"Intermediate", tags:["Docker","Kubernetes","Helm"], rating:4.8, students:"180K", match:91, reason:"Containers & K8s gap confirmed by your test. Most complete Docker + K8s course available." },
      { id:4, title:"AWS Security Specialty Prep", provider:"Udemy (Stephane Maarek)", duration:"20 hrs", difficulty:"Intermediate", tags:["Security Hub","GuardDuty","WAF","KMS"], rating:4.8, students:"80K", match:87, reason:"Security & compliance was flagged. AWS Security specialty covers the key enterprise requirements." },
      { id:5, title:"Google Cloud Professional Cloud Architect", provider:"Coursera (Google)", duration:"3 months", difficulty:"Intermediate", tags:["GCP","BigQuery","GKE","Architecture"], rating:4.7, students:"100K", match:83, reason:"Multi-cloud knowledge (GCP alongside AWS) significantly increases your market value." },
      { id:6, title:"Azure Administrator Associate (AZ-104)", provider:"Udemy (Scott Duffy)", duration:"20 hrs", difficulty:"Intermediate", tags:["Azure","VMs","Networking","IAM"], rating:4.7, students:"90K", match:79, reason:"Azure is the #2 cloud platform. Multi-cloud architects command higher salaries." },
    ],
    Skilled: [
      { id:1, title:"AWS Solutions Architect Professional", provider:"Udemy (Stephane Maarek)", duration:"30 hrs", difficulty:"Advanced", tags:["AWS Pro","Migration","Cost Optimization"], rating:4.9, students:"200K", match:99, reason:"The AWS SAP is the most prestigious cloud architecture certification. Your skills are ready." },
      { id:2, title:"Kubernetes Administrator (CKA)", provider:"Linux Foundation / Udemy", duration:"30 hrs", difficulty:"Advanced", tags:["K8s","CKA","Cluster Admin","RBAC"], rating:4.9, students:"200K", match:96, reason:"CKA certifies advanced K8s cluster management — a core senior cloud architect skill." },
      { id:3, title:"FinOps: Cloud Financial Management", provider:"Linux Foundation", duration:"8 hrs", difficulty:"Advanced", tags:["FinOps","Cost","Optimization"], rating:4.7, students:"15K", match:92, reason:"Cloud cost optimization is now a primary responsibility of senior cloud architects." },
      { id:4, title:"Multi-Cloud Architecture Design", provider:"Udemy", duration:"15 hrs", difficulty:"Advanced", tags:["Multi-Cloud","AWS","GCP","Azure"], rating:4.6, students:"20K", match:88, reason:"Multi-cloud architects are in high demand and command premium compensation." },
      { id:5, title:"Cloud-Native Application Architecture", provider:"O'Reilly (Book + Safari)", duration:"Self-paced", difficulty:"Advanced", tags:["Cloud-Native","12-Factor","Microservices"], rating:4.8, students:"30K", match:84, reason:"Cloud-native application design patterns are the foundation of modern enterprise architecture." },
      { id:6, title:"Well-Architected Framework Deep Dive", provider:"AWS (Free)", duration:"Self-paced", difficulty:"Advanced", tags:["Well-Architected","Pillars","Review"], rating:4.9, students:"200K", match:80, reason:"The AWS Well-Architected Framework is the reference model all senior architects are evaluated against." },
    ],
  },
};
