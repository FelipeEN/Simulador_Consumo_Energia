import '../../Styles.css';

export function Resultado ({
    consumoTotal,
    custoTotal
}){

    return(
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
    )
}