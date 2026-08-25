//Importa nosso CSS
//O tailwind será processado através desse arquivo
import './style.css'

//localiza elemento <div id="app">
//E coloca nossa interface dentro dele
document.querySelector('#app').innerHTML =`
/*
min-h-screen = altura mínima da tela
bg-slate-100 = fundo cinza claro
*/
<div class="min-h-screen bg-slate-100">
  //Cabeçalho
  <header class="bg-blue-700 text-white p-6">
    <h1 class="text-3x1 font-bold">
      Tecnologia interna
    </h1>
    <p class="mt-1">
      Portal interno de colaboradores
    </p>
  </header>
  //Conteúdo principal
  <main class="max-w-6xl mx-auto p-6">
    <h2 class="text-2xl font-bold text-slate-800 mb-6">
      Colaboradores
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="card-colaborador bg-white p-6 rounded-xl shadow">
        <h3 class="nome text-xl">
          Carlos Fonseca
        </h3>  
        <p class="text-slate-600">
          Recursos Humanos
        </p>
        <span class="text-green-600 font-semibold">
          Ativo
        </span>
        <button
          class="mt-6 bg-blue-800 text-white px-5 py-2 rounded-lg">
            Ver perfi
          </button>
      </div>
        <div class="card-colaborador bg-white p-6 rounded-xl shadow">
          <h3 class="nome text-xl">
            Jessica Silva
          </h3>
          <p class="text-slate-600">
            Sistemas da informação
          </p>
          <span class="text-green-600 font-semibold">
            Ativo
          </span>
          <button
            class="mt-6 bg-blue-800 text-white px-5 py-2 rounded-lg">
            Ver perfi
          </button>
        </div>
        <div class="card-colaborador bg-white p-6 rounded-xl shadow">
          <h3 class="nome text-xl">
            Pele Nasciemnto
          </h3>
          <p class="text-slate-600">
            Esportes
          </p>
          <span class="text-green-600 font-semibold">
            Férias
          </span>
          <button
            class="mt-6 bg-blue-800 text-white px-5 py-2 rounded-lg">
            Ver perfi
          </button>
        </div>
    </div>
  </main>
</div>
`