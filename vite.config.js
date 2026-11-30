import { defineConfig } from 'vite';
import {resolve} from "path";


export default defineConfig({
  build:{
    rollupOptions:{
      input:{
        main: resolve(__dirname, "index.html"),
        butik: resolve(__dirname, "store.html"),
        nyheter: resolve(__dirname, "news.html"),
        about: resolve(__dirname, "about.html")
      }
    }
  },
})
