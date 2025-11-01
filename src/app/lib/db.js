// lib/db.js
const NoSQLite = require("nosqlite-db");
const path = require("path");
const crypto = require("crypto");

// Define database path - will be created automatically
const dbPath = path.join(process.cwd(), "data", "database");
const db = new NoSQLite(dbPath);

// Initialize collections
const users = db.collection("users");
const sessions = db.collection("sessions"); // For session management

// Create indexes for better performance and data integrity
users.createUniqueIndex("email");
sessions.createIndex("userId");
sessions.createIndex("expiresAt");

// Password hashing function
function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

// Generate session token
function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

// Graceful shutdown for development
if (process.env.NODE_ENV !== "production") {
  process.on("SIGINT", () => {
    db.close();
    process.exit(0);
  });
}

module.exports = {
  db,
  users,
  sessions,
  hashPassword,
  generateToken,
};
