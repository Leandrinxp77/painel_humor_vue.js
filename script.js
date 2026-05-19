const { createApp } = Vue;

createApp({
  data() {
    return {
      nome: "",
      diaSelecionado: "",
      humor: "",
      energia: 5,
      dias: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"],
      exibirResumo: false,
    };
  },
  computed: {
    classeEnergia() {
      if (this.energia <= 3) return "energia-baixa";
      if (this.energia <= 7) return "energia-media";
      return "energia-alta";
    },
    mensagemPersonalizada() {
      const n = this.nome || "Aluno";
      const h = this.humor || "indefinido";
      const d = this.diaSelecionado || "hoje";
      if (this.energia <= 3) {
        return `${n}, na ${d} você está com humor "${h}" e energia baixa. Descanse um pouco!`;
      } else if (this.energia <= 7) {
        return `${n}, na ${d} seu humor é "${h}" com energia moderada. Mantenha o ritmo!`;
      }
      return `${n}, na ${d} você está "${h}" com energia altíssima. Aproveite o dia!`;
    },
  },
  methods: {
    mostrarResumo() { this.exibirResumo = true; },
    esconderResumo() { this.exibirResumo = false; },
    limparCampos() {
      this.nome = "";
      this.diaSelecionado = "";
      this.humor = "";
      this.energia = 5;
      this.exibirResumo = false;
    },
  },
}).mount("#app");
