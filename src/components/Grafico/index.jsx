import '../../Styles.css';

export function Grafico({ equipamentos }) {

    const maiorConsumo = Math.max(
        ...equipamentos.map((item) => item.consumo),
        1
    );

    return (
        <section className="grafico">

            <h2>Comparativo de consumo</h2>

            {equipamentos.length === 0 ? (

                <p>Nenhum equipamento cadastrado ainda.</p>

            ) : (

                equipamentos.map((item) => {

                    const largura = (item.consumo / maiorConsumo) * 100;

                    return (
                        <div className="barra-item" key={item.id}>

                            <p>
                                <strong>{item.equipamento}</strong>
                                {' - '}
                                {item.consumo.toFixed(2)} kWh
                            </p>

                            <div className="barra-fundo">

                                <div
                                    className="barra"
                                    style={{ width: `${largura}%` }}
                                >
                                </div>

                            </div>

                        </div>
                    );
                })

            )}

            <div className="dicas">

                <h2>Dicas de economia</h2>

                <ul>
                    <li>Desligue os equipamentos quando não estiverem sendo usados.</li>
                    <li>Evite deixar aparelhos em modo de espera por longos períodos.</li>
                    <li>Prefira equipamentos com maior eficiência energética.</li>
                    <li>Reduza o tempo de uso dos equipamentos que mais consomem.</li>
                    <li>Faça manutenção dos aparelhos regularmente.</li>
                </ul>

            </div>

        </section>
    );
}