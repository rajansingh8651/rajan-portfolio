# Rajan Singh Rajput — Developer Portfolio

A personal developer portfolio built to showcase my technical skills, projects, education, achievements, and learning journey.

The website includes a private Admin Dashboard that allows me to manage portfolio content without directly editing the source code.

**Live Website:** https://rajan-portfolio-prum.vercel.app/

**GitHub Repository:** https://github.com/rajansingh8651/rajan-portfolio

---

## About the Project

This portfolio website represents my journey as a Bachelor of Computer Applications (BCA) student and aspiring software developer.

The main objective was to build a professional online presence where visitors can explore my technical background, projects, and achievements.

An important feature of this project is its Admin Dashboard, which makes portfolio content management easier and more flexible.

## Key Features

- **Personal Profile:** Introduces my background and professional interests.
- **Dynamic Content Management:** Manage portfolio information through the Admin Dashboard.
- **Skills Section:** Showcase programming languages and technical skills.
- **Projects Showcase:** Display projects with descriptions and relevant links.
- **Education & Experience:** Present academic and professional journey.
- **Certificates & Achievements:** Highlight certifications and accomplishments.
- **Learning Journey:** Share current learning activities.
- **Social Links:** Connect visitors to professional profiles.
- **Profile Picture Management:** Upload and manage the profile image.
- **Authentication:** Secure access to the Admin Dashboard.
- **Responsive Design:** Dark-themed interface with animations and responsive styling.

## Admin Dashboard

The Admin Dashboard allows authorized access to manage portfolio content without modifying the source code.

Available management sections:

- Profile
- Skills
- Projects
- Education
- Experience
- Certificates
- Achievements
- Learning
- Social Links

## Screenshots

Explore the portfolio website and its Admin Dashboard through the screenshots below.

### 1. Homepage

![Portfolio Homepage](project-screenshots/homepage.png)

### 2. About and Skills

![About and Skills](project-screenshots/about-skills.png)

### 3. Projects

![Projects Section](project-screenshots/projects.png)

### 4. Admin Login

![Admin Login](project-screenshots/admin-login.png)

### 5. Admin Dashboard

![Admin Dashboard](project-screenshots/admin-dashboard.png)

### 6. Admin Dashboard — Content Management

![Admin Dashboard Content Management](project-screenshots/admin-dashboard-content.png)

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | User interface |
| JavaScript | Application logic |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| Supabase | Database, authentication and image storage |
| Git & GitHub | Version control |
| Vercel | Deployment |

## Project Structure

```text
rajan-portfolio/
│
├── project-screenshots/
│   ├── homepage.png
│   ├── about-skills.png
│   ├── projects.png
│   ├── admin-login.png
│   ├── admin-dashboard.png
│   └── admin-dashboard-content.png
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── actions.js
│   │   │   └── page.js
│   │   │
│   │   ├── components/
│   │   │   └── Reveal.js
│   │   │
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── favicon.ico
│   │
│   ├── lib/
│   │   └── supabase/
│   │       ├── client.js
│   │       ├── proxy.js
│   │       └── server.js
│   │
│   └── proxy.js
│
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
└── package.json
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/rajansingh8651/rajan-portfolio.git
```

### 2. Navigate to the Project Directory

```bash
cd rajan-portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root directory.

Add your Supabase project credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

### 5. Start the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint checks |

## Deployment

The project is deployed using Vercel.

**Live Demo:** https://rajan-portfolio-prum.vercel.app/

## Future Improvements

- Further improve portfolio content and presentation.
- Add more projects and technical achievements.
- Enhance accessibility and user experience.
- Continue improving the Admin Dashboard.

## Developer

**Rajan Singh Rajput**

BCA Student | Aspiring Software Developer

- GitHub: https://github.com/rajansingh8651
- LinkedIn: https://www.linkedin.com/in/rajansingh8/
- Portfolio: https://rajan-portfolio-prum.vercel.app/

---

⭐ If you find this project interesting, feel free to explore the repository.

**Built with dedication by Rajan Singh Rajput.**