import Button from "../button";

const Problematica = () => {
  return (
    <>
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto flex flex-wrap">
        <h2 className="sm:text-3xl text-2xl text-gray-900 font-medium title-font mb-2 md:w-2/5">
          Problemática enenergetica
        </h2>
        <div className="md:w-3/5 md:pl-6">
          <p className="leading-relaxed text-base">
            Las empresas PYMES en Latinoamérica presentan altos costos en su
            consumo energético debido a:
            <ul className="list-disc">
              <li>Falta de visibilidad del gasto por área/equipo.</li>
              <li>
                Malos hábitos de uso (equipos encendidos en horarios
                innecesarios).
              </li>
              <li>
                Ausencia de herramientas accesibles que permitan monitorear,
                predecir y optimizar el consumo eléctrico.
              </li>
            </ul>
            Esto genera sobrecostos operativos del 15%–40%, reduciendo la competitividad y la rentabilidad.
          </p>
          
        </div>
      </div>
    </section>

    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto flex flex-wrap">
        <h2 className="sm:text-3xl text-2xl text-gray-900 font-medium title-font mb-2 md:w-2/5">
          Posibles Soluciones
        </h2>
        <div className="md:w-3/5 md:pl-6">
          <p className="leading-relaxed text-base">
            <ul className="list-decimal">
              <li>Campañas de concientización y auditorías energéticas manuales
                <ul className="list-disc indent-6">
                  <li> Charlas y capacitaciones para empleados. </li>
                  <li> Auditorías presenciales 1 o 2 veces al año. </li>
                  <li> Reportes de recomendaciones generales. </li>
                </ul>
              </li>
              <li>Instalación de medidores inteligentes sin analítica
                <ul className="list-disc indent-6">
                  <li> Equipos de medición por área/edificio. </li>
                  <li> Dashboard básico con consumo en tiempo real. </li>
                  <li> Reportes mensuales sin predicciones ni IA.</li>
                </ul>
              </li>
              <li>Plataforma IoT + IA para Gestión Energética Inteligente
                <ul className="list-disc indent-6">
                  <li> Sensores IoT por equipos y áreas. </li>
                  <li> Análisis en tiempo real del consumo energético. </li>
                  <li> IA que predice sobreconsumo, sugiere optimizaciones y alerta de anomalías.</li>
                  <li> Posibilidad de integración futura con energías renovables y automatización. </li>
                </ul>
              </li>
            </ul>
            
          </p>
          <div className="flex md:mt-4 mt-6">
            <Button name="Metodos de Desición" to="/mdesicion"></Button>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Problematica;
