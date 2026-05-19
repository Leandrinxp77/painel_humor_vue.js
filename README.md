Painel Interativo de Humor da Semana 🎭

Sistema simples desenvolvido com HTML, CSS e Vue.js via CDN para registrar e visualizar o humor do usuário durante a semana.

O projeto foi criado como exercício prático para aplicar os principais recursos do Vue.js em uma SPA (Single Page Application) sem backend.

📌 Funcionalidades
Cadastro do:
Nome do aluno
Dia da semana
Humor atual
Nível de energia (1 a 10)
Exibição dinâmica de resumo do humor
Mensagem personalizada conforme as informações preenchidas
Controle de exibição utilizando:
v-if
v-show
Aplicação dinâmica de estilos com:
v-bind
Renderização de lista com:
v-for
Eventos de clique com:
v-on:click
Manipulação de dados utilizando:
data
methods
🚀 Tecnologias Utilizadas
HTML5
CSS3
Vue.js (CDN)
📚 Conceitos Vue.js Aplicados
✔ v-model

Utilizado para realizar o binding dos campos do formulário.

✔ v-for

Usado para listar os dias da semana no <select>.

✔ v-if

Exibe mensagem caso o nome do aluno não tenha sido informado.

✔ v-show

Controla a exibição do resumo do humor.

✔ v-bind

Aplica classes CSS dinamicamente conforme o nível de energia.

✔ v-on:click

Manipula os eventos dos botões:

Mostrar resumo
Esconder resumo
Limpar campos
🎨 Regras de Energia
Nível	Classe aplicada
1 a 3	Energia baixa
4 a 7	Energia média
8 a 10	Energia alta
📋 Resumo Exibido

A aplicação apresenta:

Nome do aluno
Dia selecionado
Humor informado
Nível de energia
Mensagem personalizada
