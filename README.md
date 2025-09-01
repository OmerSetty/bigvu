# BIGVU Translation App

A React application for text translation and language detection, featuring undo/redo, language menus, and a modern Material-UI interface.

---

## Features

- **Text input** with undo/redo support
- **Language detection** via API
- **Translation** to multiple languages
- **Context menu** for language selection
- **Material-UI** design

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js) or [yarn](https://yarnpkg.com/)

---

## 1. Clone the Repository

```sh
git clone https://github.com/your-username/bigvu-project.git
cd bigvu-project/bigvu
```

---

## 2. Install Dependencies

Using npm:

```sh
npm install
```

Or with yarn:

```sh
yarn install
```

---

## 3. Run the Application

```sh
npm start
```
or
```sh
yarn start
```

- The app will open at [http://localhost:3000](http://localhost:3000) by default.

---

## 4. Build for Production

```sh
npm run build
```
or
```sh
yarn build
```

- The production-ready files will be in the `build/` directory.

---

## 5. Project Structure

```
src/
  api/                # API calls (language detection, translation)
  components/         # React components (AppBar, InputText, etc.)
  hooks/              # Custom React hooks
  icons/              # SVG icons
  styles/             # MUI style helpers
  App.tsx             # Main app container
  ThemeProviderConfig.ts # MUI theme setup
```

---

## 6. Troubleshooting

- **API errors:** If you encounter issues with language detection or translation, check your internet connection or API usage limits.
- **Port in use:** If port 3000 is busy, you can specify another port:  
  ```sh
  PORT=4000 npm start
  ```
- **TypeScript errors:** Ensure all dependencies are installed and your Node version is up to date.

---

## 7. Customization

- **Theme:** Edit `src/ThemeProviderConfig.ts` for colors and typography.
- **Languages:** Update language lists in `src/hooks/useMenuLanguages.ts`.

---

## License

This project is for educational/demo purposes.  
For commercial use, please check API terms and add your own license.

---

**Enjoy using the BIGVU Translation App!**
