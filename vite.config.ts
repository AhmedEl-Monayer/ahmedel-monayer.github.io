import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/el-monayer-portfolio/",
  plugins: [tanstackRouter({ target: "react" }), react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
  server: {
    allowedHosts: ["13512889-0a9e-4590-93b3-6d4dbfde2f72--5173.northcentralus.adcproxy.io"],
  },
});
