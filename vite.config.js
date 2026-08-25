//importar a função de configuração do vite
import { defineConfig } from "vite";

//impotar o plugin oficial do tailwindcss par o vite
import tailwindcss from "@tailwindcss/vite";

//exportar a configuração do projeto
export default defineConfig ({
    //Lista de plugins utilizados pelo vite
    plugins: [
    tailwindcss()
    ]
})