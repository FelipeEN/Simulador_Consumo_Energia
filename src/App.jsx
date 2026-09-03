import { useState, useEffect } from 'react';
import './Styles.css';
import {FormularioEqui} from "./components/Formulario"
import {Resultado} from "./components/Resultado"
import { Grafico } from "./components/Grafico";

function App() {


  const [nome, setNome] = useState('');

  const [equipamento, setEquipamento] = useState('');

  const [equipamentos, setEquipamentos] = useState(() =>{
    const equipamentoSalvos = localStorage.getItem('equipa')
    return equipamentoSalvos ? JSON.parse(equipamentoSalvos) : []
  });

  useEffect(()=>{
    localStorage.setItem('equipa',JSON.stringify(equipamentos))
  }, [equipamentos]
)


  const [potencia, setPotencia] = useState('');
  const [horasDia, setHorasDia] = useState('');
  const [diasMes, setDiasMes] = useState('');
  const [tarifa, setTarifa] = useState('');


  const [classificacao, setClassificacao] = useState(() => {
  return localStorage.getItem('classificacao') || '';
  });

  useEffect(() => {
  localStorage.setItem('classificacao', classificacao);
}, [classificacao]);

  const [classeClassificacao, setClasseClassificacao] = useState(() => {
    return localStorage.getItem('classeClassificacao') || '';
  });

  
useEffect(() => {
  localStorage.setItem('classeClassificacao', classeClassificacao);
}, [classeClassificacao]);

  const [mensagem, setMensagem] = useState('');

  const [consumo, setConsumo] = useState(() => {
    const consumoSalvo = localStorage.getItem('consumo');
    return consumoSalvo ? JSON.parse(consumoSalvo) : null;
  });

    useEffect(() => {
  localStorage.setItem('consumo', JSON.stringify(consumo));
}, [consumo]);

  const [custo, setCusto] = useState(() => {
    const custoSalvo = localStorage.getItem('custo');
    return custoSalvo ? JSON.parse(custoSalvo) : null;
  });

  
  useEffect(() => {
    localStorage.setItem('custo', JSON.stringify(custo));
  }, [custo]);





 function calcularConsumo(evento) {

    evento.preventDefault();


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


    
    const potenciaNumero = Number(potencia);
    const horasNumero = Number(horasDia);
    const diasNumero = Number(diasMes);
    const tarifaNumero = Number(tarifa);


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



    const consumoCalculado =
      (potenciaNumero * horasNumero * diasNumero) / 1000;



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


    setConsumo(consumoCalculado);
    setCusto(custoCalculado);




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



    setMensagem('');
  }




function excluirEquipamento(id) {

    const novaLista = equipamentos.filter(
        (item) => item.id !== id
    );

    setEquipamentos(novaLista);
}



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


      <FormularioEqui
        nome={nome}
        setNome={setNome}
        equipamento={equipamento}
        setEquipamento={setEquipamento}
        potencia={potencia}
        setPotencia={setPotencia}
        horasDia={horasDia}
        setHorasDia={setHorasDia}
        diasMes={diasMes}
        setDiasMes={setDiasMes}
        tarifa={tarifa}
        setTarifa={setTarifa}
        mensagem={mensagem}
        calcularConsumo={calcularConsumo}
        limparFormulario={limparFormulario}
      />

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

        <Resultado 
          custoTotal = {custoTotal}
          consumoTotal = {consumoTotal}
        />
        <Grafico
          equipamentos={equipamentos}
        />
    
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