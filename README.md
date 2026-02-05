# Learn Next.js - Coding Exercises - Exercises

Hands-on coding exercises for the Learn Next.js course

## Getting Started

### Prerequisites

- Node.js 22 or higher
- npm or yarn

### Setup

1. **Fork this repository** by clicking the "Use this template" button above
2. Clone your forked repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/learn-nextjs-exercises.git
   cd learn-nextjs-exercises
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run tests to see what needs to be implemented:
   ```bash
   npm test
   ```

## How It Works

Each exercise has:
- **`starter/`** - Template files with TODOs for you to complete
- **`tests/`** - Test files that verify your implementation

Your goal is to make all tests pass by implementing the code in the starter files.

## Exercises

| Lesson | Exercise | Difficulty | Time |
|--------|----------|------------|------|
| 01-javascript-essentials | Transaction Processor | 🟢 beginner | 30-45 minutes |
| 02-react-fundamentals | Mini Wallet Component | 🟢 beginner | 45-60 minutes |
| 03-typescript-essentials | Transaction Type System | 🟡 intermediate | 45-60 minutes |
| 04-dev-environment-setup | Project Setup Checklist | 🟢 beginner | 30-60 minutes |
| 05-nextjs-introduction | Next.js App Structure | 🟢 beginner | 45-60 minutes |
| 06-routing-navigation | Navigation System | 🟡 intermediate | 60-90 minutes |
| 07-server-client-components | Dashboard Components | 🟡 intermediate | 60-90 minutes |
| 08-server-actions-forms | Service Payment Forms | 🟡 intermediate | 90-120 minutes |
| 09-api-routes | Bill Payment API Endpoints | 🟡 intermediate | 90-120 minutes |
| 10-error-handling-loading | Loading & Error States | 🟡 intermediate | 60-90 minutes |
| 11-tailwind-setup | Design System Components | 🟢 beginner | 60-90 minutes |
| 12-building-ui-components | UI Component Library | 🟡 intermediate | 120-180 minutes |
| 13-dashboard-layout | Dashboard Layout with Sidebar and Header | 🟡 intermediate | 120-180 minutes |
| 14-sql-postgresql-fundamentals | Database Queries | 🟡 intermediate | 60-90 minutes |
| 15-supabase-setup | Supabase Configuration | 🟢 beginner | 45-60 minutes |
| 16-database-schema-design | RizPay Database Schema | 🟡 intermediate | 60-90 minutes |
| 17-supabase-client-nextjs | Supabase Data Layer | 🟡 intermediate | 120-180 minutes |
| 18-row-level-security | Row Level Security Policies | 🔴 advanced | 90-120 minutes |
| 19-database-relationships | Data Access Layer with Relationships | 🟡 intermediate | 90-120 minutes |
| 20-supabase-auth-setup | Supabase Auth Configuration | 🟡 intermediate | 60-90 minutes |
| 21-registration-login | Authentication Forms with Validation | 🟡 intermediate | 90-120 minutes |
| 22-session-management | Session Management & Protected Routes | 🔴 advanced | 90-120 minutes |
| 23-password-reset | Password Reset & Email Verification Flows | 🟡 intermediate | 60-90 minutes |
| 24-user-dashboard | Dashboard & Profile Management | 🟡 intermediate | 90-120 minutes |
| 25-wallet-system | Wallet Features | 🟡 intermediate | 120-180 minutes |
| 26-bill-payment-api | RizPay Bill Payment API Integration | 🔴 advanced | 120-180 minutes |
| 27-airtime-data-purchase | Airtime & Data Purchase | 🟡 intermediate | 90-120 minutes |
| 28-electricity-cable-payments | Utility Payments: Electricity & Cable TV | 🟡 intermediate | 90-120 minutes |
| 29-testing-optimization | Application Audit & Optimization | 🔴 advanced | 120-180 minutes |

## Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run tests with UI
npm run test:ui

# Run tests with coverage report
npm run test:coverage
```

### Testing a Specific Exercise

```bash
# Test only lesson 01
npm test -- exercises/01-javascript-essentials

# Test only lesson 02
npm test -- exercises/02-react-fundamentals
```

## Exercise Structure

```
exercises/
├── 01-javascript-essentials/
│   ├── starter/           # Your code goes here
│   │   └── transaction-processor.ts
│   └── tests/             # Tests to pass
│       └── transaction-processor.test.ts
├── 02-react-fundamentals/
│   ├── starter/
│   │   └── Wallet.tsx
│   └── tests/
│       └── Wallet.test.tsx
└── ...
```

## Tips

1. **Read the TODO comments** in starter files - they guide you through the implementation
2. **Run tests frequently** to check your progress
3. **Check the test file** to understand what's expected
4. **Don't modify test files** - only edit files in `starter/` directories

## Getting Help

- Review the corresponding lesson at [Rizpay University](https://university.rizpay.app)
- Check hints in the exercise description
- Open an issue if you find a bug in the tests

## Contributing

Found an issue or want to improve an exercise? PRs welcome!

---

Made with ❤️ by [Rizpay](https://rizpay.app)
