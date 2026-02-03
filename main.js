// ==========================================
// 1. ICONS (SVG Strings)
// ==========================================
const webIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="title-icon"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>`;
const appIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="title-icon"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>`;
const devopsIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="title-icon"><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8m9-4a9 9 0 1 1-18 0 9 9 0 0 1 18 0m-9-7a7 7 0 1 0 0 14 7 7 0 0 0 0-14"/></svg>`;
const aimlIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="title-icon"><path d="M13.5.67s.74 2.65.74 2.76c.2.55-.46 2.53-.46 2.53l6.5 3.9s3.05-1.96 3.05-1.85c.66.48.96 3.26.96 3.26s-2.75 3.55-2.65 3.55c-.09 1.12-2.1 3.53-2.1 3.53l-6.3-4.15s.17 2.13.28 2.24c.7.47.66 2.9.66 2.9l-3.26 2.45s-2.14-2.85-2.14-2.96c-.47-.46-2.5-1.33-2.5-1.33l-3.23 2.05s-2.45-1.28-2.45-1.39c.07-.8 1.9-3.72 1.9-3.72l3.58-1.5s-.6-1.54-.5-1.65c-1.26-.52-3.8-1.58-3.8-1.58l.58-3.5 3.84 1.2s1.42-1.3 1.52-1.4L4.8 2.8s1.65-2.5 1.76-2.5c1.02.3 2.8 2.38 2.8 2.38L13.5.67z"/></svg>`;
const secIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="title-icon"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>`;
const agenticIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="title-icon"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2M7.5 13A2.5 2.5 0 0 0 5 15.5A2.5 2.5 0 0 0 7.5 18a2.5 2.5 0 0 0 2.5-2.5A2.5 2.5 0 0 0 7.5 13m9 0a2.5 2.5 0 0 0-2.5 2.5a2.5 2.5 0 0 0 2.5 2.5a2.5 2.5 0 0 0 2.5-2.5a2.5 2.5 0 0 0-2.5-2.5"/></svg>`;

// ==========================================
// 2. FULL CONTENT DATABASE (This was missing parts before)
// ==========================================
const roadmapDetails = {
    // --- WEB ---
    "web-1": { title: "The Foundation", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>The absolute basics of the web.</p><h4>HTML5</h4><ul><li>Semantic Tags (main, article)</li><li>Forms & Validation</li><li>SEO Basics</li></ul><h4>CSS3</h4><ul><li>Flexbox & Grid</li><li>Responsive Media Queries</li><li>Animations</li></ul><h4>JavaScript</h4><ul><li>ES6+ Syntax</li><li>DOM Manipulation</li><li>Fetch API</li></ul>` },
    "web-2": { title: "Tools & Workflow", desc: `<span class="time-badge">⏱️ Est. Time: 2 Weeks</span><p>How pros manage code.</p><h4>Git & GitHub</h4><ul><li>Commits, Push, Pull</li><li>Merge Conflicts</li></ul><h4>Package Managers</h4><ul><li>NPM / Yarn / PNPM</li></ul><h4>IDE</h4><ul><li>VS Code Extensions</li><li>Debugging</li></ul>` },
    "web-3": { title: "Frontend Frameworks", desc: `<span class="time-badge">⏱️ Est. Time: 8 Weeks</span><p>Building modern UIs.</p><h4>React</h4><ul><li>Components & Props</li><li>Hooks (useState, useEffect)</li></ul><h4>Styling</h4><ul><li>Tailwind CSS</li><li>CSS Modules</li></ul><h4>Next.js</h4><ul><li>File-based Routing</li><li>Server Side Rendering</li></ul>` },
    "web-4": { title: "Backend & Data", desc: `<span class="time-badge">⏱️ Est. Time: 6 Weeks</span><p>Server-side logic.</p><h4>Node.js</h4><ul><li>Express.js</li><li>REST API Design</li></ul><h4>Databases</h4><ul><li>PostgreSQL (SQL)</li><li>MongoDB (NoSQL)</li></ul><h4>Auth</h4><ul><li>JWT & Cookies</li><li>OAuth (Google Login)</li></ul>` },
    "web-5": { title: "Deployment", desc: `<span class="time-badge">⏱️ Est. Time: 1 Week</span><p>Going live.</p><h4>Hosting</h4><ul><li>Vercel / Netlify</li><li>Railway / Render</li></ul><h4>DevOps Basics</h4><ul><li>CI/CD Pipelines</li><li>Domain DNS Records</li></ul>` },

    // --- APP ---
    "app-1": { title: "Prerequisites", desc: `<span class="time-badge">⏱️ Est. Time: 3 Weeks</span><p>Foundations for mobile.</p><h4>OOP</h4><ul><li>Classes & Inheritance</li></ul><h4>Terminal</h4><ul><li>Bash/Zsh Basics</li></ul><h4>Design</h4><ul><li>Figma Basics</li><li>Mobile UI Patterns</li></ul>` },
    "app-2": { title: "Choose Path", desc: `<span class="time-badge">⏱️ Est. Time: Decision</span><p>Pick your stack.</p><h4>React Native</h4><ul><li>Write JS, run everywhere.</li></ul><h4>Flutter</h4><ul><li>Dart language, Google ecosystem.</li></ul><h4>Native</h4><ul><li>Swift (iOS) or Kotlin (Android).</li></ul>` },
    "app-3": { title: "Fundamentals", desc: `<span class="time-badge">⏱️ Est. Time: 6 Weeks</span><p>Building screens.</p><h4>Navigation</h4><ul><li>Stack & Tab Navigators</li></ul><h4>Lists</h4><ul><li>FlatList / RecyclerView</li><li>Performance Optimization</li></ul><h4>State</h4><ul><li>Redux / Context API</li></ul>` },
    "app-4": { title: "Device Features", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>Using the hardware.</p><h4>Sensors</h4><ul><li>Camera & Gallery</li><li>GPS & Maps</li></ul><h4>Storage</h4><ul><li>AsyncStorage / SQLite</li><li>Offline capabilities</li></ul>` },
    "app-5": { title: "Publishing", desc: `<span class="time-badge">⏱️ Est. Time: 2 Weeks</span><p>App Store release.</p><h4>Apple App Store</h4><ul><li>Guidelines & Review</li><li>TestFlight</li></ul><h4>Google Play</h4><ul><li>Play Console</li><li>Release Tracks</li></ul>` },

    // --- DEVOPS ---
    "devops-1": { title: "OS & Scripting", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>Master the server.</p><h4>Linux</h4><ul><li>File System & Permissions</li><li>SSH & Networking</li></ul><h4>Scripting</h4><ul><li>Bash Automation</li><li>Python for DevOps</li></ul>` },
    "devops-2": { title: "CI/CD", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>Automate everything.</p><h4>Git</h4><ul><li>Branching Strategies</li></ul><h4>Pipelines</h4><ul><li>GitHub Actions</li><li>Jenkins</li><li>GitLab CI</li></ul>` },
    "devops-3": { title: "Containers", desc: `<span class="time-badge">⏱️ Est. Time: 6 Weeks</span><p>Shipping code.</p><h4>Docker</h4><ul><li>Dockerfiles & Images</li><li>Docker Compose</li></ul><h4>Kubernetes</h4><ul><li>Pods & Services</li><li>Helm Charts</li></ul>` },
    "devops-4": { title: "IaC", desc: `<span class="time-badge">⏱️ Est. Time: 5 Weeks</span><p>Infrastructure as Code.</p><h4>Terraform</h4><ul><li>Providers & State</li><li>Modules</li></ul><h4>Ansible</h4><ul><li>Playbooks</li><li>Inventory Management</li></ul>` },
    "devops-5": { title: "Cloud & Ops", desc: `<span class="time-badge">⏱️ Est. Time: 6 Weeks</span><p>Running at scale.</p><h4>AWS/Azure</h4><ul><li>EC2, S3, RDS, Lambda</li></ul><h4>Monitoring</h4><ul><li>Prometheus & Grafana</li><li>ELK Stack</li></ul>` },

    // --- AI/ML ---
    "aiml-1": { title: "Math & Python", desc: `<span class="time-badge">⏱️ Est. Time: 6 Weeks</span><p>The foundations.</p><h4>Math</h4><ul><li>Linear Algebra</li><li>Calculus</li><li>Statistics</li></ul><h4>Python</h4><ul><li>NumPy & Pandas</li></ul>` },
    "aiml-2": { title: "Data Handling", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>Data is fuel.</p><h4>Preprocessing</h4><ul><li>Cleaning & Normalization</li><li>Feature Engineering</li></ul><h4>Visualization</h4><ul><li>Matplotlib & Seaborn</li></ul>` },
    "aiml-3": { title: "Machine Learning", desc: `<span class="time-badge">⏱️ Est. Time: 8 Weeks</span><p>Classic algorithms.</p><h4>Scikit-Learn</h4><ul><li>Regression & Classification</li><li>Clustering & PCA</li><li>Model Evaluation</li></ul>` },
    "aiml-4": { title: "Deep Learning", desc: `<span class="time-badge">⏱️ Est. Time: 10 Weeks</span><p>Neural Networks.</p><h4>Concepts</h4><ul><li>Backpropagation</li><li>Activation Functions</li></ul><h4>Frameworks</h4><ul><li>PyTorch or TensorFlow</li><li>CNNs & RNNs</li></ul>` },
    "aiml-5": { title: "MLOps", desc: `<span class="time-badge">⏱️ Est. Time: 5 Weeks</span><p>Productionizing AI.</p><h4>Deployment</h4><ul><li>FastAPI Model Serving</li><li>Docker for ML</li><li>Model Monitoring</li></ul>` },

    // --- SECURITY ---
    "sec-1": { title: "IT Fundamentals", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>Know the system.</p><h4>Networking</h4><ul><li>OSI Model, TCP/IP</li><li>Ports & Protocols</li></ul><h4>OS Internals</h4><ul><li>Windows Registry</li><li>Linux Kernel</li></ul>` },
    "sec-2": { title: "Scripting", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>Hacking tools.</p><h4>Python</h4><ul><li>Socket Programming</li><li>Scapy</li></ul><h4>Shell</h4><ul><li>Bash & PowerShell</li></ul>` },
    "sec-3": { title: "Sec Basics", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>Core concepts.</p><h4>Web Security</h4><ul><li>OWASP Top 10</li><li>Burp Suite</li></ul><h4>Cryptography</h4><ul><li>Hashing vs Encryption</li><li>PKI</li></ul>` },
    "sec-4": { title: "Red Team", desc: `<span class="time-badge">⏱️ Est. Time: 8 Weeks</span><p>Attack.</p><h4>Tools</h4><ul><li>Kali Linux</li><li>Metasploit</li><li>Nmap</li></ul><h4>CTFs</h4><ul><li>HackTheBox</li><li>TryHackMe</li></ul>` },
    "sec-5": { title: "Blue Team", desc: `<span class="time-badge">⏱️ Est. Time: 6 Weeks</span><p>Defend.</p><h4>Monitoring</h4><ul><li>SIEM (Splunk)</li><li>IDS/IPS</li></ul><h4>Forensics</h4><ul><li>Log Analysis</li><li>Malware Analysis</li></ul>` },

    // --- AGENTIC AI ---
    "agentic-1": { title: "LLM Foundations", desc: `<span class="time-badge">⏱️ Est. Time: 3 Weeks</span><p>The Brain.</p><h4>LLMs</h4><ul><li>Transformers Architecture</li><li>Context Windows</li></ul><h4>Prompting</h4><ul><li>Chain of Thought</li><li>ReAct Pattern</li></ul>` },
    "agentic-2": { title: "Agent Core", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>The Capabilities.</p><h4>Memory</h4><ul><li>Vector Databases (RAG)</li></ul><h4>Tools</h4><ul><li>Function Calling</li><li>API Integrations</li></ul>` },
    "agentic-3": { title: "Frameworks", desc: `<span class="time-badge">⏱️ Est. Time: 6 Weeks</span><p>Building Blocks.</p><h4>LangChain</h4><ul><li>Chains & Agents</li></ul><h4>LangGraph</h4><ul><li>Stateful Multi-Actor Apps</li></ul><h4>CrewAI</h4><ul><li>Role-based Orchestration</li></ul>` },
    "agentic-4": { title: "Multi-Agent", desc: `<span class="time-badge">⏱️ Est. Time: 5 Weeks</span><p>Teamwork.</p><h4>Patterns</h4><ul><li>Hierarchical Teams</li><li>Consensus Voting</li></ul><h4>Communication</h4><ul><li>Agent Protocols</li></ul>` },
    "agentic-5": { title: "Production", desc: `<span class="time-badge">⏱️ Est. Time: 4 Weeks</span><p>Real World.</p><h4>Eval</h4><ul><li>RAGAS & LangSmith</li></ul><h4>Deployment</h4><ul><li>Streaming Responses</li><li>Human-in-the-loop</li></ul>` }
};

// ==========================================
// 3. LOGIC FUNCTIONS
// ==========================================

// --- THEME LOGIC (PERSISTENT) ---
function applyTheme(theme) {
    const html = document.documentElement;
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');

    // 1. Set the attribute on HTML
    html.setAttribute('data-theme', theme);
    
    // 2. Save to localStorage
    localStorage.setItem('selected-theme', theme);

    // 3. Update Icons (if they exist on this page)
    if (sunIcon && moonIcon) {
        if (theme === 'dark') {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        } else {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        }
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
}

// Immediately apply theme on load
(function initTheme() {
    const savedTheme = localStorage.getItem('selected-theme') || 'light';
    applyTheme(savedTheme);
})();


// --- POPUP LOGIC ---
function openModal(id, side) {
    const modalOverlay = document.getElementById('modal-overlay');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    const content = roadmapDetails[id];

    if (content) {
        title.innerHTML = content.title;
        body.innerHTML = content.desc;
        
        // Dynamic Colors
        if(id.startsWith('web')) { title.style.color = "#38bdf8"; title.style.borderColor = "#38bdf8"; } 
        else if (id.startsWith('app')) { title.style.color = "#a855f7"; title.style.borderColor = "#a855f7"; }
        else if (id.startsWith('devops')) { title.style.color = "#fb7185"; title.style.borderColor = "#fb7185"; }
        else if (id.startsWith('aiml')) { title.style.color = "#4ade80"; title.style.borderColor = "#4ade80"; }
        else if (id.startsWith('sec')) { title.style.color = "#f59e0b"; title.style.borderColor = "#f59e0b"; }
        else { title.style.color = "#2dd4bf"; title.style.borderColor = "#2dd4bf"; }

        // Animation Side
        modalOverlay.classList.remove('align-left', 'align-right');
        if (side === 'left') modalOverlay.classList.add('align-left');
        else modalOverlay.classList.add('align-right');

        modalOverlay.classList.remove('modal-hidden');
    } else {
        console.error("No details found for ID:", id);
    }
}

function closeModal() { 
    const modal = document.getElementById('modal-overlay');
    if(modal) modal.classList.add('modal-hidden'); 
}

// Close on background click
const overlay = document.getElementById('modal-overlay');
if(overlay) {
    overlay.addEventListener('click', function(e) { 
        if (e.target === this) closeModal(); 
    });
}

// --- SWITCH ROADMAP ---
function switchRoadmap(type) {
    // 1. Hide all roadmaps
    const maps = document.querySelectorAll('.roadmap');
    maps.forEach(map => map.classList.add('hidden'));

    // 2. Deactivate all buttons
    const btns = document.querySelectorAll('.toggle-btn');
    btns.forEach(btn => btn.classList.remove('active'));

    // 3. Show selected roadmap
    const activeMap = document.getElementById(`${type}-roadmap`);
    const activeBtn = document.getElementById(`btn-${type}`);
    const mainTitle = document.getElementById('main-title');

    if(activeMap) activeMap.classList.remove('hidden');
    if(activeBtn) activeBtn.classList.add('active');

    // 4. Update Header
    if(mainTitle) {
        if (type === 'web') { mainTitle.innerHTML = `${webIcon} Web Development`; mainTitle.style.color = "#38bdf8"; }
        else if (type === 'app') { mainTitle.innerHTML = `${appIcon} App Development`; mainTitle.style.color = "#a855f7"; }
        else if (type === 'devops') { mainTitle.innerHTML = `${devopsIcon} DevOps`; mainTitle.style.color = "#fb7185"; }
        else if (type === 'aiml') { mainTitle.innerHTML = `${aimlIcon} AI/ML`; mainTitle.style.color = "#4ade80"; }
        else if (type === 'sec') { mainTitle.innerHTML = `${secIcon} Cybersecurity`; mainTitle.style.color = "#f59e0b"; }
        else if (type === 'agentic') { mainTitle.innerHTML = `${agenticIcon} Agentic AI`; mainTitle.style.color = "#2dd4bf"; }
    }
}