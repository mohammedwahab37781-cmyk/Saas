# CoverLetterGen

Production-ready SaaS for generating viral cover letters using AI.

## Prerequisites

1.  **Node.js**: [Download and Install Node.js LTS](https://nodejs.org/) (Required)
2.  **Git**: [Download Git](https://git-scm.com/)

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Setup**
    Rename `.env.local` and add your keys:
    ```bash
    # Clerk Auth
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
    CLERK_SECRET_KEY=sk_test_...

    # Database (Neon)
    DATABASE_URL=postgres://...

    # AI (GitHub Models / OpenAI)
    GITHUB_TOKEN=ghp_...
    ```

3.  **Database Migration**
    ```bash
    npm run db:push
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) to see the app.
