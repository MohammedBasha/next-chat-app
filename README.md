# Next Chat App

A modern, real-time chat application built with **Next.js and React**, designed to provide a seamless messaging experience with real-time communication, media sharing, and a responsive user interface.

The application focuses on delivering an interactive messaging experience with features such as instant messaging, user authentication, online presence, and multimedia support.

## ✨ Features

- **Real-Time Messaging:** Send and receive messages instantly using real-time communication.
- **User Authentication:** Secure user authentication and session management.
- **Media Sharing:** Upload and share images and other media files.
- **Emoji Support:** Enhance conversations with an integrated emoji picker.
- **Online Presence:** Display user availability and activity status.
- **Notifications:** Receive notifications for incoming messages and interactions.
- **Responsive Design:** Optimized interface for desktop and mobile devices.
- **Theme Support:** Light and dark mode with customizable appearance.
- **State Management:** Efficient client-side state management.
- **Data Fetching & Caching:** Optimized server-state management and data synchronization.
- **Interactive UI:** Smooth animations, dialogs, popovers, and other interactive components.

## 🛠️ Tech Stack

### Frontend

- **Next.js** – React framework for building the application.
- **React** – Component-based user interface development.
- **TypeScript** – Static typing and improved developer experience.
- **Tailwind CSS** – Utility-first CSS framework.
- **Radix UI** – Accessible and customizable UI primitives.
- **Framer Motion** – Animations and interactive transitions.
- **Lucide React** – Icon library.
- **Next Themes** – Theme management and dark mode support.
- **Emoji Mart** – Emoji picker integration.

### Backend & Real-Time Communication

- **Next.js API Routes** – Backend endpoints and server-side functionality.
- **Pusher** – Real-time messaging and event broadcasting.
- **Upstash Redis** – Redis-based data storage and caching.
- **Cloudinary** – Cloud-based media storage and image management.

### Authentication

- **Kinde Auth** – Authentication and user identity management.

### State Management & Data Fetching

- **Zustand** – Lightweight global state management.
- **TanStack Query** – Server-state management, caching, and asynchronous data fetching.

### UI Utilities & Components

- **Radix UI** – Dialogs, avatars, popovers, tooltips, scroll areas, and accessible UI components.
- **Class Variance Authority (CVA)** – Component variant management.
- **clsx** – Conditional CSS class management.
- **Tailwind Merge** – Merging Tailwind CSS classes.
- **React Resizable Panels** – Resizable layout panels.
- **use-sound** – Audio feedback and sound effects.

### Development Tools

- **TypeScript** – Type checking.
- **ESLint** – Code quality and linting.
- **PostCSS** – CSS processing.
- **Tailwind CSS** – Styling and UI development.

## 📁 Project Structure

The application follows a modular and component-based architecture, separating UI components, application logic, API functionality, and shared utilities.

```text
next-chat-app/
├── app/                  # Application routes and pages
├── components/           # Reusable UI components
├── hooks/                # Custom React hooks
├── lib/                  # Shared libraries and configurations
├── providers/            # Application context providers
├── public/               # Static assets
├── store/                # Global state management
├── types/                # TypeScript type definitions
├── utils/                # Helper functions and utilities
├── .env.example          # Environment variables template
├── next.config.js        # Next.js configuration
├── package.json
└── README.md
```

_Note: The directory structure is a suggested starting point and can be adjusted to match the actual implementation._

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm, yarn, or pnpm
- Accounts and API credentials for the required third-party services.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/next-chat-app.git
```

2. Navigate to the project directory:

```bash
cd next-chat-app
```

3. Install dependencies:

```bash
npm install
```

4. Configure the environment variables by creating a `.env.local` file.

5. Start the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Environment Variables

The application requires environment variables for authentication, real-time communication, database/cache services, and media storage.

Create a `.env.local` file and configure the credentials for:

- Kinde Authentication
- Pusher
- Upstash Redis
- Cloudinary

Refer to the respective service documentation for the required configuration.

## 🚀 Deployment

The application can be deployed using platforms that support Next.js applications, such as **Vercel**.

Make sure all required environment variables are configured in the deployment environment before building and deploying the application.

## 📌 Project Goals

This project aims to demonstrate practical experience in:

- Building full-stack applications with Next.js.
- Implementing real-time communication systems.
- Integrating third-party authentication services.
- Managing global and server-side application state.
- Handling media uploads and cloud storage.
- Designing reusable and accessible UI components.
- Building responsive and interactive user experiences.

---

**Built with Next.js, React, TypeScript, and modern web technologies.**
