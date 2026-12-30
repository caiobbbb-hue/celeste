/* Janela simbólica de reflexão: não é previsão astronômica.
   Mesma referência em todas as telas, preservada durante e após o quiz. */
(function (g) {
  const meses = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  function criar(dia, mes, carta = 0, ref = new Date()) {
    const base = new Date(ref);
    const inicio = 1 + ((Number(dia || 1) * 7 + Number(mes || 1) * 11 + Number(carta || 0) * 5) % 21 + 21) % 21;
    const y = new Date(base.getFullYear(), base.getMonth() + 1, 1);
    return { ano: y.getFullYear(), mes: y.getMonth() + 1, inicio, fim: inicio + 6 };
  }
  function valida(j) { return !!j && Number.isInteger(j.ano) && j.ano >= 2000 && Number.isInteger(j.mes) && j.mes >= 1 && j.mes <= 12 && Number.isInteger(j.inicio) && j.inicio >= 1 && j.inicio <= 21 && j.fim === j.inicio + 6; }
  function data(j, fim = false) { return new Date(j.ano, j.mes - 1, fim ? j.fim : j.inicio); }
  function texto(j) { return j.inicio + ' a ' + j.fim + ' de ' + meses[j.mes - 1]; }
  function curto(j) { return j.inicio + ' a ' + j.fim + ' de ' + meses[j.mes - 1].slice(0,3) + '.'; }
  g.JanelaSimbolica = { criar, valida, data, texto, curto };
})(typeof window === 'undefined' ? globalThis : window);
