/**
 * SQL Query Tests
 *
 * These tests verify the structure and expected results of SQL queries.
 * Run with: npx vitest tests/queries.test.js
 *
 * Note: These tests check SQL syntax and structure.
 * For full database testing, use a PostgreSQL test database.
 */

import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const starterDir = join(__dirname, "..", "starter");
const solutionDir = join(__dirname, "..", "solution");

// Helper to read SQL file
const readSqlFile = (dir, filename) => {
  return readFileSync(join(dir, filename), "utf-8");
};

// Helper to extract queries from a SQL file (split by comments starting with "-- Query")
const extractQueries = (sqlContent) => {
  const queries = [];
  const sections = sqlContent.split(/-- =+\n-- Query \d+:/);

  for (let i = 1; i < sections.length; i++) {
    // Find the SQL after the description comment
    const section = sections[i];
    const lines = section.split("\n");
    const sqlLines = [];
    let inComment = false;
    let foundSql = false;

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("--")) {
        if (foundSql) break; // End of query
        continue;
      }
      if (trimmed.length > 0 && !trimmed.startsWith("-- Your query here")) {
        foundSql = true;
        sqlLines.push(line);
      }
    }

    const sql = sqlLines.join("\n").trim();
    if (sql && sql !== "-- Your query here:") {
      queries.push(sql);
    }
  }

  return queries;
};

// SQL syntax patterns for validation
const sqlPatterns = {
  select: /\bSELECT\b/i,
  from: /\bFROM\b/i,
  where: /\bWHERE\b/i,
  groupBy: /\bGROUP\s+BY\b/i,
  orderBy: /\bORDER\s+BY\b/i,
  join: /\b(INNER|LEFT|RIGHT|FULL)\s+JOIN\b/i,
  count: /\bCOUNT\s*\(/i,
  sum: /\bSUM\s*\(/i,
  avg: /\bAVG\s*\(/i,
  max: /\bMAX\s*\(/i,
  min: /\bMIN\s*\(/i,
  limit: /\bLIMIT\b/i,
  cte: /\bWITH\b/i,
  subquery: /\(\s*SELECT\b/i,
  dateTrunc: /\bDATE_TRUNC\s*\(/i,
  interval: /\bINTERVAL\b/i,
  filter: /\bFILTER\s*\(\s*WHERE\b/i,
  isNull: /\bIS\s+NULL\b/i,
  isNotNull: /\bIS\s+NOT\s+NULL\b/i,
  like: /\b(I?LIKE)\b/i,
  having: /\bHAVING\b/i,
};

describe("SQL Query Exercises", () => {
  describe("02-user-queries.sql (Solution Validation)", () => {
    let queries;

    beforeAll(() => {
      const sql = readSqlFile(solutionDir, "02-user-queries.sql");
      queries = extractQueries(sql);
    });

    it("Query 1: Should select from users with WHERE clause", () => {
      expect(queries.length).toBeGreaterThanOrEqual(1);
      const query = queries[0];
      expect(query).toMatch(sqlPatterns.select);
      expect(query).toMatch(sqlPatterns.from);
      expect(query).toMatch(/\busers\b/i);
      expect(query).toMatch(/\bis_verified\b/i);
    });

    it("Query 2: Should filter verified users with date comparison", () => {
      expect(queries.length).toBeGreaterThanOrEqual(2);
      const query = queries[1];
      expect(query).toMatch(sqlPatterns.where);
      expect(query).toMatch(sqlPatterns.interval);
      expect(query).toMatch(sqlPatterns.orderBy);
    });

    it("Query 3: Should count users grouped by verification status", () => {
      expect(queries.length).toBeGreaterThanOrEqual(3);
      const query = queries[2];
      expect(query).toMatch(sqlPatterns.count);
      expect(query).toMatch(sqlPatterns.groupBy);
      expect(query).toMatch(/\bis_verified\b/i);
    });

    it("Query 4: Should use LIKE or ILIKE for email pattern", () => {
      expect(queries.length).toBeGreaterThanOrEqual(4);
      const query = queries[3];
      expect(query).toMatch(sqlPatterns.like);
      expect(query).toMatch(/@gmail\.com/i);
    });

    it("Query 5: Should check for NULL phone numbers", () => {
      expect(queries.length).toBeGreaterThanOrEqual(5);
      const query = queries[4];
      expect(query).toMatch(sqlPatterns.isNull);
      expect(query).toMatch(/\bphone\b/i);
    });

    it("Query 6: Should use multiple aggregate functions", () => {
      expect(queries.length).toBeGreaterThanOrEqual(6);
      const query = queries[5];
      expect(query).toMatch(sqlPatterns.count);
      expect(query).toMatch(sqlPatterns.max);
      expect(query).toMatch(sqlPatterns.min);
    });
  });

  describe("03-wallet-queries.sql (Solution Validation)", () => {
    let queries;

    beforeAll(() => {
      const sql = readSqlFile(solutionDir, "03-wallet-queries.sql");
      queries = extractQueries(sql);
    });

    it("Query 1: Should JOIN users and wallets", () => {
      expect(queries.length).toBeGreaterThanOrEqual(1);
      const query = queries[0];
      expect(query).toMatch(sqlPatterns.join);
      expect(query).toMatch(/\busers\b/i);
      expect(query).toMatch(/\bwallets\b/i);
    });

    it("Query 2: Should filter wallets by balance with JOIN", () => {
      expect(queries.length).toBeGreaterThanOrEqual(2);
      const query = queries[1];
      expect(query).toMatch(sqlPatterns.join);
      expect(query).toMatch(/\bbalance\b.*>\s*10000/i);
      expect(query).toMatch(sqlPatterns.orderBy);
    });

    it("Query 3: Should calculate total balance with SUM", () => {
      expect(queries.length).toBeGreaterThanOrEqual(3);
      const query = queries[2];
      expect(query).toMatch(sqlPatterns.sum);
      expect(query).toMatch(/\bbalance\b/i);
    });

    it("Query 4: Should use multiple aggregate functions for statistics", () => {
      expect(queries.length).toBeGreaterThanOrEqual(4);
      const query = queries[3];
      expect(query).toMatch(sqlPatterns.count);
      expect(query).toMatch(sqlPatterns.sum);
      expect(query).toMatch(sqlPatterns.avg);
      expect(query).toMatch(sqlPatterns.min);
      expect(query).toMatch(sqlPatterns.max);
    });

    it("Query 5: Should filter zero balance active wallets", () => {
      expect(queries.length).toBeGreaterThanOrEqual(5);
      const query = queries[4];
      expect(query).toMatch(/\bbalance\s*=\s*0\b/i);
      expect(query).toMatch(/\bis_active\b/i);
    });

    it("Query 6: Should use LEFT JOIN to find users without wallets", () => {
      expect(queries.length).toBeGreaterThanOrEqual(6);
      const query = queries[5];
      expect(query).toMatch(/\bLEFT\s+JOIN\b/i);
      expect(query).toMatch(sqlPatterns.isNull);
    });
  });

  describe("04-transaction-queries.sql (Solution Validation)", () => {
    let queries;

    beforeAll(() => {
      const sql = readSqlFile(solutionDir, "04-transaction-queries.sql");
      queries = extractQueries(sql);
    });

    it("Query 1: Should get transactions with LIMIT", () => {
      expect(queries.length).toBeGreaterThanOrEqual(1);
      const query = queries[0];
      expect(query).toMatch(sqlPatterns.join);
      expect(query).toMatch(sqlPatterns.orderBy);
      expect(query).toMatch(sqlPatterns.limit);
      expect(query).toMatch(/LIMIT\s+10/i);
    });

    it("Query 2: Should GROUP BY type with aggregates", () => {
      expect(queries.length).toBeGreaterThanOrEqual(2);
      const query = queries[1];
      expect(query).toMatch(sqlPatterns.groupBy);
      expect(query).toMatch(sqlPatterns.count);
      expect(query).toMatch(sqlPatterns.sum);
      expect(query).toMatch(/\btype\b/i);
    });

    it("Query 3: Should count transactions by status", () => {
      expect(queries.length).toBeGreaterThanOrEqual(3);
      const query = queries[2];
      expect(query).toMatch(sqlPatterns.groupBy);
      expect(query).toMatch(/\bstatus\b/i);
    });

    it("Query 4: Should use DATE_TRUNC for daily grouping", () => {
      expect(queries.length).toBeGreaterThanOrEqual(4);
      const query = queries[3];
      expect(query).toMatch(sqlPatterns.dateTrunc);
      expect(query).toMatch(sqlPatterns.interval);
      expect(query).toMatch(/7\s*days/i);
    });

    it("Query 5: Should find MAX transaction per day", () => {
      expect(queries.length).toBeGreaterThanOrEqual(5);
      const query = queries[4];
      expect(query).toMatch(sqlPatterns.max);
      expect(query).toMatch(sqlPatterns.dateTrunc);
    });

    it("Query 6: Should calculate AVG with ROUND", () => {
      expect(queries.length).toBeGreaterThanOrEqual(6);
      const query = queries[5];
      expect(query).toMatch(sqlPatterns.avg);
      expect(query).toMatch(/\bROUND\b/i);
    });

    it("Query 7: Should filter failed transactions with JOINs", () => {
      expect(queries.length).toBeGreaterThanOrEqual(7);
      const query = queries[6];
      expect(query).toMatch(sqlPatterns.join);
      expect(query).toMatch(/status\s*=\s*'failed'/i);
    });
  });

  describe("05-complex-queries.sql (Solution Validation)", () => {
    let queries;

    beforeAll(() => {
      const sql = readSqlFile(solutionDir, "05-complex-queries.sql");
      queries = extractQueries(sql);
    });

    it("Query 1: Should find top 5 users with multiple JOINs", () => {
      expect(queries.length).toBeGreaterThanOrEqual(1);
      const query = queries[0];
      expect(query).toMatch(sqlPatterns.join);
      expect(query).toMatch(sqlPatterns.groupBy);
      expect(query).toMatch(sqlPatterns.orderBy);
      expect(query).toMatch(/LIMIT\s+5/i);
    });

    it("Query 2: Should use DATE_TRUNC for monthly summary", () => {
      expect(queries.length).toBeGreaterThanOrEqual(2);
      const query = queries[1];
      expect(query).toMatch(sqlPatterns.dateTrunc);
      expect(query).toMatch(/month/i);
    });

    it("Query 3: Should use INTERVAL for time comparisons", () => {
      expect(queries.length).toBeGreaterThanOrEqual(3);
      const query = queries[2];
      expect(query).toMatch(sqlPatterns.interval);
      expect(query).toMatch(/7\s*days/i);
      expect(query).toMatch(/24\s*hours/i);
    });

    it("Query 4: Should find users without transactions", () => {
      expect(queries.length).toBeGreaterThanOrEqual(4);
      const query = queries[3];
      expect(query).toMatch(/\bLEFT\s+JOIN\b/i);
      expect(query).toMatch(/COUNT.*=\s*0|NOT\s+EXISTS/i);
    });

    it("Query 5: Should use CTE (WITH clause)", () => {
      expect(queries.length).toBeGreaterThanOrEqual(5);
      const query = queries[4];
      expect(query).toMatch(sqlPatterns.cte);
    });

    it("Query 6: Should use subquery for average comparison", () => {
      expect(queries.length).toBeGreaterThanOrEqual(6);
      const query = queries[5];
      expect(query).toMatch(sqlPatterns.having);
      expect(query).toMatch(sqlPatterns.subquery);
      expect(query).toMatch(sqlPatterns.avg);
    });

    it("Query 7: Should use FILTER for conditional aggregation", () => {
      expect(queries.length).toBeGreaterThanOrEqual(7);
      const query = queries[6];
      expect(query).toMatch(sqlPatterns.filter);
      expect(query).toMatch(/airtime/i);
      expect(query).toMatch(/data/i);
      expect(query).toMatch(/electricity/i);
      expect(query).toMatch(/cable/i);
    });
  });

  describe("Schema Setup", () => {
    it("Should create users, wallets, and transactions tables", () => {
      const schema = readSqlFile(solutionDir, "01-schema.sql");
      expect(schema).toMatch(/CREATE\s+TABLE\s+users/i);
      expect(schema).toMatch(/CREATE\s+TABLE\s+wallets/i);
      expect(schema).toMatch(/CREATE\s+TABLE\s+transactions/i);
    });

    it("Should define proper foreign key relationships", () => {
      const schema = readSqlFile(solutionDir, "01-schema.sql");
      expect(schema).toMatch(/REFERENCES\s+users\(id\)/i);
      expect(schema).toMatch(/REFERENCES\s+wallets\(id\)/i);
    });

    it("Should include sample data inserts", () => {
      const schema = readSqlFile(solutionDir, "01-schema.sql");
      expect(schema).toMatch(/INSERT\s+INTO\s+users/i);
      expect(schema).toMatch(/INSERT\s+INTO\s+wallets/i);
      expect(schema).toMatch(/INSERT\s+INTO\s+transactions/i);
    });

    it("Should create indexes for performance", () => {
      const schema = readSqlFile(solutionDir, "01-schema.sql");
      expect(schema).toMatch(/CREATE\s+INDEX/i);
    });
  });
});

describe("Starter Files Structure", () => {
  it("User queries starter should have TODO comments", () => {
    const sql = readSqlFile(starterDir, "02-user-queries.sql");
    expect(sql).toMatch(/TODO:/);
    expect(sql).toMatch(/Your query here/i);
  });

  it("Wallet queries starter should have TODO comments", () => {
    const sql = readSqlFile(starterDir, "03-wallet-queries.sql");
    expect(sql).toMatch(/TODO:/);
    expect(sql).toMatch(/Your query here/i);
  });

  it("Transaction queries starter should have TODO comments", () => {
    const sql = readSqlFile(starterDir, "04-transaction-queries.sql");
    expect(sql).toMatch(/TODO:/);
    expect(sql).toMatch(/Your query here/i);
  });

  it("Complex queries starter should have TODO comments", () => {
    const sql = readSqlFile(starterDir, "05-complex-queries.sql");
    expect(sql).toMatch(/TODO:/);
    expect(sql).toMatch(/Your query here/i);
  });
});
