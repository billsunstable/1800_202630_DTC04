// vite.config.js
// Tells Vite's bundler (Rollup) that each of these HTML files is a page of its own.
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index: resolve(__dirname, "index.html"),
                login: resolve(__dirname, "login.html"),
                main: resolve(__dirname, "main.html"),
                addTask: resolve(__dirname, "addTask.html"),
                calendar: resolve(__dirname, "calendar.html"),
                eachCalendar: resolve(__dirname, "eachCalendar.html"),
                eachTask: resolve(__dirname, "eachTask.html"),
                signup: resolve(__dirname, "signup.html"),
                tasks: resolve(__dirname, "tasks.html")
            }
        }
    }
});