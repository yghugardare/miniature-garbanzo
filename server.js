import http from "http";

// Mock data
const postsData = {
  technology: [
    { id: 1, title: "Introduction to React", body: "React is a JavaScript library for building user interfaces." },
    { id: 2, title: "Getting Started with TypeScript", body: "TypeScript is a typed superset of JavaScript." },
    { id: 3, title: "Next.js Fundamentals", body: "Next.js is a React framework for production." },
    { id: 4, title: "New 2", body: "new body 2" },
  ],
  design: [
    { id: 5, title: "UI Design Principles", body: "Good UI design focuses on simplicity and clarity." },
    { id: 6, title: "Color Theory Basics", body: "Understanding color is crucial for effective design." },
  ],
  productivity: [
    { id: 7, title: "Time Management Techniques", body: "Effective time management leads to increased productivity." },
    { id: 8, title: "Goal Setting Strategies", body: "Setting SMART goals is key to achieving your objectives." },
    { id: 9, title: "Building Positive Habits", body: "Habits form the foundation of long-term success." },
  ],
  empty: [],
};

// Random delay between 500ms - 2000ms
function getRandomDelay() {
  return Math.floor(Math.random() * 1500) + 500;
}

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  // Parse URL: /api/posts/:category
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathParts = url.pathname.split("/").filter(Boolean);

  if (req.method === "GET" && pathParts[0] === "api" && pathParts[1] === "posts") {
    const category = pathParts[2];
    const delay = getRandomDelay();

    console.log(`📦 Fetching "${category}" posts... (delay: ${delay}ms)`);

    setTimeout(() => {
      res.setHeader("Content-Type", "application/json");

      if (category && postsData[category] !== undefined) {
        res.writeHead(200);
        res.end(JSON.stringify(postsData[category]));
        console.log(`✅ Sent "${category}" posts`);
      } else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: "Category not found" }));
        console.log(`❌ Category "${category}" not found`);
      }
    }, delay);

    return;
  }

  // 404 for other routes
  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

const PORT = 3001;

server.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET /api/posts/technology`);
  console.log(`  GET /api/posts/design`);
  console.log(`  GET /api/posts/productivity`);
  console.log(`  GET /api/posts/empty\n`);
});