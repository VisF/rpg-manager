# 🎲 RPG Manager

A mobile application for managing tabletop roleplaying game campaigns, designed to help Game Masters organize campaign information, characters, NPCs, and other game-related resources in one place.

The project is built with **React Native and Expo**, using **TypeScript** and a local SQLite database.

## ✨ Features

### 🧙 Campaign Management

RPG Manager is designed around the needs of Game Masters who need to keep campaign information organized and easily accessible during a session.

The application provides a structured environment for managing roleplaying content directly from a mobile device.

### 👤 NPC Management

The application includes dedicated functionality for managing **Non-Player Characters (NPCs)**.

NPC-related functionality is organized separately within the application, allowing character information to remain independent from other campaign features.

### 📚 Use Cases

The project organizes application behavior through dedicated use-case modules.

This separation helps keep application logic independent from the user interface and makes individual features easier to maintain and extend.

### 💾 Local Data Storage

The project includes a local SQLite database through **Expo SQLite**, allowing application data to be stored locally on the device.

### 📱 Mobile Application

The application is built as a cross-platform mobile application using **React Native** and **Expo**.

Expo Router is used to organize application navigation and screens.

## 🏗️ Architecture

The project separates the mobile interface from application functionality and data access.

```text
┌─────────────────────────────┐
│        React Native UI      │
│       Expo Router           │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│        Use Cases             │
│     Application Logic        │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│         Services             │
│   Application / Data Logic   │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│       SQLite Database        │
│        Expo SQLite           │
└─────────────────────────────┘
```

The source code reflects this separation through dedicated directories for screens, use cases, services, database resources, hooks, constants, and reusable components.

## 🛠️ Technology Stack

### Mobile

* React Native
* Expo
* Expo Router
* React Native Web

### Language

* TypeScript
* JavaScript

### Data

* SQLite
* Expo SQLite

### Navigation & UI

* React Navigation
* React Native Screens
* React Native Gesture Handler
* React Native Reanimated
* Expo Vector Icons

### Development Tools

* Node.js
* npm
* ESLint
* Git / GitHub

The project currently uses Expo 54, React 19, React Native 0.81, TypeScript 5.9 and Expo SQLite.

## 📁 Project Structure

```text
rpg-manager/
│
├── app/
│   ├── (tabs)/          # Main application navigation
│   ├── npc/             # NPC-related screens
│   ├── services/        # Service-related application functionality
│   ├── use-cases/       # Application use cases
│   ├── _layout.tsx      # Application layout
│   └── modal.tsx        # Modal screen
│
├── assets/
│   └── images/          # Application assets
│
├── components/          # Reusable UI components
├── constants/            # Application constants
├── hooks/                # Custom React hooks
├── src/
│   └── database/         # Database-related resources
│
├── infrastructure/
│   └── database/         # Database infrastructure
│
├── scripts/              # Development scripts
├── App.tsx               # Application entry point
├── app.json              # Expo configuration
├── package.json          # Project dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

## 🚀 Getting Started

### Requirements

* Node.js
* npm
* Expo-compatible development environment
* Android Studio or an iOS development environment for native builds

### Installation

Clone the repository:

```bash
git clone https://github.com/VisF/rpg-manager.git
cd rpg-manager
```

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npm start
```

You can also start the application directly for a specific platform:

```bash
npm run android
```

```bash
npm run ios
```

```bash
npm run web
```

These scripts are provided by the project's Expo configuration.

## 🧪 Development

Run the project's linting configuration with:

```bash
npm run lint
```

The project uses ESLint with the Expo configuration for code quality checks.

## 🎯 Project Goals

The project was created to explore the development of a mobile application for tabletop roleplaying campaigns while applying modern frontend and application-architecture practices.

The main goals include:

* Building a cross-platform mobile application
* Using TypeScript for safer application development
* Organizing application behavior into independent use cases
* Separating UI components from application logic
* Working with local persistent storage
* Designing reusable React Native components
* Managing navigation in a multi-screen application

## 🔮 Future Improvements

Potential future improvements include:

* Expanded campaign management
* Character and player management
* More comprehensive NPC information
* Campaign notes and session tracking
* Additional database entities
* Import/export functionality
* Cloud synchronization
* Authentication and multi-user campaigns

## 👨‍💻 Author

**Facundo Vis**

Full Stack Developer focused on Java, Spring Boot, software architecture, REST APIs, databases, and modern web development.

* GitHub: https://github.com/VisF
* LinkedIn: https://www.linkedin.com/in/facundo-vis/
