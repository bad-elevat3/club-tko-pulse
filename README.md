# Club TKO — Pulse 🥊

> Official website for Club TKO, Braamfontein's premier boxing and 
> fitness club. Built and maintained by EnTech Core Pty (Ltd).

---

## Overview

**Club TKO Pulse** is the official web presence for Club TKO, located 
at 82 Juta St, Braamfontein, Johannesburg. The site serves as the 
club's primary digital touchpoint — showcasing classes, membership 
options, instructors, and providing an easy way for members and 
prospects to get in contact.

This project is developed by **EnTech Core Pty (Ltd)**, a Johannesburg-
based web development company specialising in building affordable, 
high-quality digital solutions for South African businesses.

---

## Tech Stack

- **Framework:** Next.js (React)
- **Styling:** Tailwind CSS
- **Language:** JavaScript / JSX
- **Deployment:** Vercel *(or update as applicable)*

---

## Project Structure
club-tko-pulse/

├── public/             # Static assets (images, icons, logo)

├── src/

│   ├── components/    

│   ├── pages/          # Next.js page routes

│   ├── styles/         # Global styles

│   └── data/           # Static content (schedule, pricing, etc.)

├── .env.local

├── next.config.js

└── README.md
---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, class preview, membership snapshot |
| `/about` | Club story and instructor profiles |
| `/classes` | Full weekly schedule and class descriptions |
| `/membership` | Pricing tiers and sign-up form |
| `/contact` | Location, map embed, contact form |

---

## Getting Started

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/bad-elevat3/club-tko-pulse.git

# Navigate into the project
cd club-tko-pulse

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Create a `.env.local` file in the root directory and add the following 
as needed:

```env
NEXT_PUBLIC_SITE_URL=https://yourdeployedurl.com
# Add any API keys or form service tokens here
```

---

## Contributing

This is a client project managed by EnTech Core. If you've been brought 
in as a collaborator:

- Branch off `main` using the format `feature/your-feature-name`
- Keep commits clean and descriptive
- Open a pull request for review before merging
- Do not push directly to `main`

---

## Client

**Club TKO**
📍 82 Juta St, Braamfontein, Johannesburg
📸 [@clubtko](https://www.instagram.com/clubtko/)

---

## Developer

**EnTech Core Pty (Ltd)**
*"Diverse Minds. One Vision."*
🌐 [www.entechcore.co.za](https://www.entechcore.co.za)
📧 info@entechcore.co.za
📞 +27 63 776 9620

---

© 2025 EnTech Core Pty (Ltd). All rights reserved.
