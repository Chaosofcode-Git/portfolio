# Portfolio Website

A personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Auth.js.

## Features

- Modern responsive portfolio homepage
- Public sections for projects, career, certificates, experience, and skills
- Admin login with Auth.js
- Protected admin routes
- Clean App Router structure with route groups
- Reusable components and server-side data helpers

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Auth.js / NextAuth
- App Router


## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment variables

Create a `.env.local` file inside `client/`:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace_with_a_real_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Authentication

This project uses Auth.js with:

- `/login` as the custom sign-in page
- `/admin` as the protected route area
- middleware-based route protection

## Notes

- Do not commit `.env.local`
- Do not commit `.next` or `node_modules`
- If routes change, delete `.next` and restart the dev server

## License

This project is for personal portfolio use.