import { useState, useEffect } from "react";

function Relogio() {
  /**
   * Criar um estado chamado 'hora' que será inicializado com a função Date().
   */

  const [hora, setHora] = useState(new Date());

  // useEffect executado sem dependências isto é [] vazio.
  useEffect(() => {
    // Inicia o relógio.
    // const idIntervalo = setInterval(a funcao a ser executada, o intervalo de tempo)
    const idIntervalo = setInterval(() => {
      console.log("Atualizando o Relógio");
      setHora(new Date());
    }, 1000);

    // Return dentro do useEffect - será executado quando o componente for desmontado
    // Evita-se que o setInterval rode desnecessariamente em segundo plano.
    return () => {
      clearInterval(idIntervalo);
      console.log("Relógio Parado. Interval limpo!");
    };
  }, []);

  return (
    <div>
      <h2>Relógio Digital</h2>
      {/* Mostra a hora no formato local ex: 22:34:56*/}
      <p>A hora atual é: {hora.toLocaleTimeString()}</p>
    </div>
  );
}

export default Relogio;
