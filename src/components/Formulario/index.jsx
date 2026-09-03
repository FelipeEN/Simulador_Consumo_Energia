import '../../Styles.css';

export function FormularioEqui({
  nome,
  setNome,
  equipamento,
  setEquipamento,
  potencia,
  setPotencia,
  horasDia,
  setHorasDia,
  diasMes,
  setDiasMes,
  tarifa,
  setTarifa,
  mensagem,
  calcularConsumo,
  limparFormulario
}){
return(
  
  <form onSubmit={calcularConsumo}>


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



        {mensagem && (
          <p className="mensagem-erro">
            {mensagem}
          </p>
        )}


       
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
  )

}
 