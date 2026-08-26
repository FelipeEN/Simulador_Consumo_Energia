import { useState } from 'react';
import './App.css';

function App() {

  // Estados dos campos do formulário
  const [nome, setNome] = useState('');

  const [equipamento, setEquipamento] = useState('');
  const [equipamentos, setEquipamentos] = useState([]);

  const [potencia, setPotencia] = useState('');
  const [horasDia, setHorasDia] = useState('');
  const [diasMes, setDiasMes] = useState('');
  const [tarifa, setTarifa] = useState('');

  // Estados do resultado
  const [classificacao, setClassificacao] = useState('');
  const [classeClassificacao, setClasseClassificacao] = useState('');

  const [mensagem, setMensagem] = useState('');
  const [consumo, setConsumo] = useState(null);
  const [custo, setCusto] = useState(null);


  // Função responsável por calcular o consumo
  function calcularConsumo(evento) {

    // Impede o formulário de recarregar a página
    evento.preventDefault();

    // Verifica se todos os campos foram preenchidos
    if (
      nome.trim() === '' ||
      equipamento.trim() === '' ||
      potencia === '' ||
      horasDia === '' ||
      diasMes === '' ||
      tarifa === ''
    ) {
      setMensagem('Preencha todos os campos.');
      setConsumo(null);
      setCusto(null);
      return;
    }


    // Converte os valores dos inputs para números
    const potenciaNumero = Number(potencia);
    const horasNumero = Number(horasDia);
    const diasNumero = Number(diasMes);
    const tarifaNumero = Number(tarifa);


    // Verifica se os valores são válidos
    if (
      potenciaNumero <= 0 ||
      horasNumero <= 0 ||
      horasNumero > 24 ||
      diasNumero <= 0 ||
      diasNumero > 31 ||
      tarifaNumero <= 0
    ) {
      setMensagem('Verifique os valores informados.');
      setConsumo(null);
      setCusto(null);
      return;
    }


    // Calcula o consumo mensal em kWh
    const consumoCalculado =
      (potenciaNumero * horasNumero * diasNumero) / 1000;


    // Calcula o custo mensal
    const custoCalculado =
      consumoCalculado * tarifaNumero;

    const novoEquipamento = {
      id: Date.now(),
      equipamento: equipamento,
      potencia: potenciaNumero,
      horasDia: horasNumero,
      diasMes: diasNumero,
      tarifa: tarifaNumero,
      consumo: consumoCalculado,
      custo: custoCalculado
    };

    setEquipamentos([
      ...equipamentos,
      novoEquipamento
    ]);

    // Salva os resultados nos estados
    setConsumo(consumoCalculado);
    setCusto(custoCalculado);


    // Classificação do consumo


    if (consumoCalculado <= 30) {

        setClassificacao('Consumo baixo');
        setClasseClassificacao('baixo');

    } else if (consumoCalculado <= 100) {

        setClassificacao('Consumo moderado');
        setClasseClassificacao('moderado');

    } else {

        setClassificacao('Consumo elevado');
        setClasseClassificacao('elevado');
    }


    // Limpa mensagem de erro
    setMensagem('');
  }




function excluirEquipamento(id) {

    const novaLista = equipamentos.filter(
        (item) => item.id !== id
    );

    setEquipamentos(novaLista);
}


  // Função para limpar o formulário
function limparFormulario() {

    setNome('');
    setEquipamento('');
    setPotencia('');
    setHorasDia('');
    setDiasMes('');
    setTarifa('');

    setConsumo(null);
    setCusto(null);
    setClassificacao('');
    setClasseClassificacao('');
    setMensagem('');
}

const consumoTotal = equipamentos.reduce(
    (total, item) => total + item.consumo,
    0
);

const custoTotal = equipamentos.reduce(
    (total, item) => total + item.custo,
    0
);
  return (
    <main>

      <h1>Simulador de Consumo de Energia</h1>

      <p>
        Descubra quanto um equipamento consome por mês
      </p>


      <form onSubmit={calcularConsumo}>

        {/* Nome */}
        <div>
          <label htmlFor="nome">
            Nome do Usuário
          </label>

          <input
            id="nome"
            type="text"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>


        {/* Equipamento */}
        <select
            id="equipamento"
            value={equipamento}
            onChange={(e) => setEquipamento(e.target.value)}
        >
            <option value="">Selecione um equipamento</option>
            <option value="Geladeira">Geladeira</option>
            <option value="Televisão">Televisão</option>
            <option value="Computador">Computador</option>
            <option value="Ventilador">Ventilador</option>
            <option value="Ar-condicionado">Ar-condicionado</option>
        </select>

        {/* Potência */}
        <div>
          <label htmlFor="potencia">
            Potência em watts
          </label>

          <input
            id="potencia"
            type="number"
            min="1"
            placeholder="Exemplo: 300"
            value={potencia}
            onChange={(e) => setPotencia(e.target.value)}
          />
        </div>


        {/* Horas por dia */}
        <div>
          <label htmlFor="horasDia">
            Horas utilizadas por dia
          </label>

          <input
            id="horasDia"
            type="number"
            min="0"
            max="24"
            step="0.5"
            value={horasDia}
            onChange={(e) => setHorasDia(e.target.value)}
          />
        </div>


        {/* Dias por mês */}
        <div>
          <label htmlFor="diasMes">
            Dias utilizados por mês
          </label>

          <input
            id="diasMes"
            type="number"
            min="1"
            max="31"
            value={diasMes}
            onChange={(e) => setDiasMes(e.target.value)}
          />
        </div>


        {/* Tarifa */}
        <div>
          <label htmlFor="tarifa">
            Tarifa de energia por kWh
          </label>

          <input
            id="tarifa"
            type="number"
            min="0"
            step="0.01"
            placeholder="Exemplo: 1.10"
            value={tarifa}
            onChange={(e) => setTarifa(e.target.value)}
          />
        </div>


        {/* Mensagem de erro */}
        {mensagem && (
          <p className="mensagem-erro">
            {mensagem}
          </p>
        )}


        {/* Botões */}
        <button type="submit">
          Calcular consumo
        </button>

        <button
          type="button"
          onClick={limparFormulario}
        >
          Limpar
        </button>

      </form>

      <section>

          <h2>Equipamentos cadastrados</h2>

          {equipamentos.map((item) => (

              <div key={item.id}>

                  <p>
                      <strong>Equipamento:</strong>{' '}
                      {item.equipamento}
                  </p>

                  <p>
                      <strong>Potência:</strong>{' '}
                      {item.potencia} W
                  </p>

                  <p>
                      <strong>Consumo:</strong>{' '}
                      {item.consumo.toFixed(2)} kWh
                  </p>

                  <p>
                      <strong>Custo:</strong>{' '}
                      {item.custo.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                      })}
                  </p>

                  <button
                      type="button"
                      onClick={() => excluirEquipamento(item.id)}
                  >
                      Excluir
                  </button>

              </div>

          ))}

      </section>

          <section className="totais">

              <h2>Totais</h2>

              <p>
                <strong>Consumo total:</strong>{' '}
                {consumoTotal.toFixed(2)} kWh
              </p>

              <p>
                <strong>Custo total:</strong>{' '}
                {custoTotal.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
                })}
              </p>

          </section>

      {/* Resultado */}
      {consumo !== null && (
        <section className="resultado">

          <h2>Resultado da simulação</h2>

          <p>
            <strong>Usuário:</strong> {nome}
          </p>

          <p>
            <strong>Equipamento:</strong> {equipamento}
          </p>

          <p>
            <strong>Consumo mensal:</strong>{' '}
            {consumo.toFixed(2)} kWh
          </p>

          <p>
            <strong>Custo estimado:</strong>{' '}
            {custo.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL'
            })}
          </p>

         <p className={classeClassificacao}>
            <strong>Classificação:</strong> {classificacao}
        </p>

        </section>
      )}

    </main>
  );
}

export default App;