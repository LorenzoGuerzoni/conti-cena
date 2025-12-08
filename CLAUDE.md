# CLAUDE.md - AI Assistant Guide

## Project Overview

**Project Name**: Conti Cena (Dinner Bill Splitter)
**Type**: React Web Application
**Language**: Italian (UI and content)
**Purpose**: A web application to split dinner bills among multiple people
**Status**: Early stage / Basic implementation

## Repository Structure

```
conti-cena/
├── public/
│   └── index.html          # Main HTML template (Italian language)
├── src/
│   ├── .gitignore          # ⚠️ Git ignore rules (should be at root)
│   ├── package.json        # ⚠️ Duplicate package.json (should be at root only)
│   ├── App.js              # Main React component
│   ├── index.js            # React application entry point
│   └── index.css           # Global styles
├── package.json            # Main NPM package configuration
└── .git/                   # Git repository
```

### Structural Anomalies

⚠️ **Important**: This repository has an unusual structure:
- `.gitignore` is located in `src/` instead of the project root
- There are two `package.json` files (root and `src/`)
- No `.gitignore` at the root level

When making changes, be aware of this non-standard structure.

## Technology Stack

### Core Dependencies
- **React**: 18.2.0 - UI framework
- **React DOM**: 18.2.0 - React rendering
- **React Scripts**: 5.0.1 - Create React App tooling

### Development Tools
- Create React App (CRA) build tooling
- ESLint configuration (react-app preset)
- Jest testing framework (included with CRA)

### Styling
- Basic CSS in `index.css`
- Tailwind CSS classes used in components (⚠️ **Note**: Tailwind is NOT configured in package.json)

## Development Workflow

### Available Scripts

```bash
# Start development server (port 3000 by default)
npm start

# Create production build
npm build

# Run tests in watch mode
npm test

# Eject from Create React App (⚠️ one-way operation)
npm eject
```

### Git Workflow

**Branch Naming Convention**:
- Feature branches: `claude/claude-md-mixbaac4rc9s0pmk-<session-id>`
- All development branches must start with `claude/` and match the session ID

**Commit Guidelines**:
- Write clear, descriptive commit messages
- Use Italian or English (project is bilingual in practice)
- Example: "Add expense splitting logic" or "Aggiungi logica divisione spese"

**Pushing Changes**:
- Always use: `git push -u origin <branch-name>`
- Retry up to 4 times with exponential backoff on network errors (2s, 4s, 8s, 16s)
- Branch must start with `claude/` to avoid 403 errors

## Code Conventions

### File Organization
- **Components**: Place in `src/` (currently flat structure)
- **Styles**: Global styles in `src/index.css`, component styles could be co-located
- **Assets**: Should go in `public/` directory

### React Patterns
- Functional components with hooks (modern React)
- React.StrictMode enabled in `index.js`
- State management: Currently using useState (for simple state)

### Language
- **UI Text**: Italian (e.g., "Dividi il conto della cena 🍽️")
- **Code**: English variable/function names recommended
- **Comments**: English preferred for code comments

### Styling Approach
- Currently uses Tailwind utility classes (e.g., `className="p-4"`)
- ⚠️ **Action Required**: Tailwind CSS is not properly configured - needs to be added to dependencies and configured

## Key Files

### `src/App.js` (Main Component)
- Location: `/home/user/conti-cena/src/App.js`
- Simple functional component
- Currently displays placeholder content
- Ready for expense splitting logic implementation

### `src/index.js` (Entry Point)
- Location: `/home/user/conti-cena/src/index.js`
- Renders App component into `#root` div
- Includes React.StrictMode wrapper

### `public/index.html` (HTML Template)
- Location: `/home/user/conti-cena/public/index.html`
- Lang attribute: `it` (Italian)
- Title: "Dividi Conto Cena"
- Minimal template, ready for customization

## Deployment

### Target Platform
- **Vercel** (mentioned in App.js comments)
- Project is stated to be "ready for Vercel deployment"

### Build Process
- Run `npm run build` to create production build
- Build output goes to `/build` directory (gitignored)
- Vercel can auto-detect Create React App projects

## AI Assistant Guidelines

### When Working on This Project

1. **Language Awareness**
   - UI text should be in Italian
   - Keep Italian user-facing strings consistent
   - Code and technical comments can be in English

2. **Code Style**
   - Use functional components with hooks
   - Follow React best practices (useState, useEffect, etc.)
   - Keep components simple and focused

3. **Before Making Changes**
   - Always read files before modifying them
   - Check both package.json files if editing dependencies
   - Be aware of the non-standard .gitignore location

4. **Common Tasks**
   - Adding features: Create new components in `src/`
   - Styling: Consider properly configuring Tailwind or using plain CSS
   - State management: Start with useState, consider Context API for complex state
   - Testing: Use Jest and React Testing Library (included with CRA)

5. **Dependencies**
   - Add new dependencies to the ROOT `package.json`
   - Consider if `src/package.json` should be removed to avoid confusion

6. **Git Operations**
   - Always develop on branches starting with `claude/`
   - Commit with descriptive messages
   - Push with `-u origin <branch-name>`
   - Retry on network failures with exponential backoff

### Potential Improvements to Consider

When asked to enhance the project, consider:

1. **Fix structural issues**:
   - Move `.gitignore` to root
   - Remove duplicate `src/package.json`
   - Add proper root-level `.gitignore`

2. **Configure Tailwind properly**:
   - Install: `npm install -D tailwindcss postcss autoprefixer`
   - Initialize: `npx tailwindcss init -p`
   - Configure content paths and directives

3. **Add missing functionality**:
   - Expense input forms
   - Person/participant management
   - Bill splitting calculations
   - Split visualization
   - Export/share results

4. **Enhance user experience**:
   - Better styling and layout
   - Responsive design
   - Form validation
   - Error handling

5. **Testing**:
   - Add component tests
   - Add integration tests
   - Test bill splitting logic

## Project Context

This is a bill-splitting web application for restaurants/dinners, similar to apps like Splitwise but focused on dinner scenarios. The target audience is Italian-speaking users. The project is in early stages and ready for feature development.

### Current State
- Basic React setup ✅
- Minimal UI placeholder ✅
- Development server configuration ✅
- Ready for Vercel deployment ✅
- Missing core splitting functionality ⏳
- Missing Tailwind configuration ⚠️
- Non-standard file structure ⚠️

## Questions to Clarify with User

When starting new features, consider asking:
- Should Tailwind CSS be properly configured, or switch to another styling solution?
- Should the duplicate `src/package.json` be removed?
- What specific bill-splitting features are needed first?
- Should the app support multiple currencies?
- Is local storage needed to persist data?
- Should there be export/sharing functionality?

---

**Last Updated**: 2025-12-08
**Repository**: LorenzoGuerzoni/conti-cena
**Current Branch**: claude/claude-md-mixbaac4rc9s0pmk-017DCn1urCYD49xhfiohPa3G
