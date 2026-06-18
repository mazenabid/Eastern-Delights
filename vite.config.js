import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"

export default defineConfig({
    plugins: [],
    build: {
        rollupOptions: {
            input: {
                main: fileURLToPath(new URL("./index.html", import.meta.url)),
                home: fileURLToPath(new URL("./home.html", import.meta.url)),
                contact: fileURLToPath(new URL("./contact.html", import.meta.url)),
                item: fileURLToPath(new URL("./item.html", import.meta.url))
            }
        }
    }
})
