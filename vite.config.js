import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: process.env.VITE_BASE || '/Lamp/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        login: resolve(process.cwd(), 'pages/login.html'),
        cadastro: resolve(process.cwd(), 'pages/cadastro.html'),
        dashboard: resolve(process.cwd(), 'pages/dashboard.html'),
        courses: resolve(process.cwd(), 'pages/courses.html'),
        quizzes: resolve(process.cwd(), 'pages/quizzes.html'),
        cadQuiz: resolve(process.cwd(), 'pages/cad-quiz.html'),
        profile: resolve(process.cwd(), 'pages/profile.html'),
        store: resolve(process.cwd(), 'pages/store.html')
      }
    }
  }
});
