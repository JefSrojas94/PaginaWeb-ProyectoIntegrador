
const Mockups = () => {
  return (
    <>
      <div>
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-col text-center w-full mb-20">
            <h1 className="text-2xl font-medium title-font mb-4 text-gray-900 tracking-widest">CRONOGRAMA DE DESARROLLO</h1>      
          </div>
          <div className="flex flex-wrap -m-4">
            <div className="p-4 lg:w-1/2">
              <div className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                <img alt="team" className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4" src="https://us.123rf.com/450wm/leddamarita/leddamarita2210/leddamarita221006968/192993200-mano-con-lupa-buscando-una-pieza-de-rompecabezas-con-palabra-problema-concepto-de-problemas-de.jpg?ver=6"/>
                <div className="flex-grow sm:pl-8">
                  <h2 className="title-font font-medium text-lg text-gray-900">Entrega 1.</h2>
                  <p className="mb-4">
                    <ul className="list-disc">
                      <li>Identificación y análisis de la problemática.</li>
                      <li>Definición de requerimientos funcionales y no funcionales</li>
                      <li>
                        Investigación y selección de hardware (sensores IoT, microcontroladores)
                      </li>
                      <li>
                        Diseño de la arquitectura general de la plataforma.
                      </li>
                    </ul>
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 lg:w-1/2">
              <div className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                <img alt="team" className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4" src="https://clickup.com/blog/wp-content/uploads/2023/11/Prototyping-Tools-for-designers.png"/>
                <div className="flex-grow sm:pl-8">
                  <h2 className="title-font font-medium text-lg text-gray-900">Entrega 2.</h2>
                  <p className="mb-4">
                    <ul className="list-disc">
                      <li>Instalación de sensores IoT en un entorno piloto real (1–2 equipos).</li>
                      <li>Implementación de base de datos para almacenamiento de consumo energético.</li>
                      <li>Desarrollo de un dashboard básico que muestre consumo en tiempo real</li>
                      <li>Recolección y almacenamiento de al menos 6 meses de datos.
                      </li>
                    </ul>
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 lg:w-1/2">
              <div className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                <img alt="team" className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4" src="https://www.cognodata.com/wp-content/uploads/2018/08/imageedit_2_4872256863-e1548678993188.jpg"/>
                <div className="flex-grow sm:pl-8">
                  <h2 className="title-font font-medium text-lg text-gray-900">Entrega 3.</h2>
                  <p className="mb-4">
                    <ul className="list-disc">
                      <li>Implementación de modelos predictivos sencillos (ARIMA/Prophet) para estimar consumo semanal.</li>
                      <li>Incorporación de alertas básicas de sobreconsumo.</li>
                      <li>Optimización de la base de datos para manejo de series temporales.</li>
                      <li>Pruebas en una empresa piloto con varios equipos o áreas.</li>
                    </ul>
                  </p>
                  
                </div>
              </div>
            </div>
            <div className="p-4 lg:w-1/2">
              <div className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                <img alt="team" className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4" src="https://img.freepik.com/vector-gratis/plantilla-panel-administracion-usuario-tablero_23-2148382088.jpg?semt=ais_hybrid&w=740&q=80"/>
                <div className="flex-grow sm:pl-8">
                  <h2 className="title-font font-medium text-lg text-gray-900">Entrega 4.</h2>
                  <p className="mb-4">
                    <ul className="list-disc">
                      <li>Mejoras en el modelo de IA (predicción avanzada con redes neuronales o machine learning).</li>
                      <li>Posibilidad de automatización (control remoto de equipos)</li>
                      <li>Evaluación de impacto en reducción de costos (comparación antes/después)</li>
                      <li>Documentación y redacción de la tesis final.</li>
                    </ul>
                  </p>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

export default Mockups
