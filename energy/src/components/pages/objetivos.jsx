const Objetivos = () => {
  return (
    <section class="text-gray-600 body-font">
      <div class="container px-5 py-24 mx-auto">
        <h1 class="sm:text-3xl text-2xl font-medium title-font text-center text-gray-900 mb-20">
          Objetivos
          <br class="hidden sm:block" />
          Energy AI
        </h1>
        <div class="flex flex-wrap items-stretch justify-center sm:-m-4 -mx-4 -mb-10 -mt-4 md:space-y-0 space-y-6">

          <div class="bg-[#B8FFC6] m-3 p-4 md:w-1/3 flex">
            <div class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 flex-shrink-0">
              <svg
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                class="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
            <div class="flex-grow pl-6">
              <h2 class="text-[#004F10] text-lg title-font font-medium mb-2">
                Objetivo General.
              </h2>
              <p class="leading-relaxed text-base">
                Desarrollar una plataforma innovadora de gestión energética inteligente, basada en IoT e Inteligencia Artificial, que permita a las empresas monitorear, analizar y optimizar en tiempo real su consumo de energía, con el fin de reducir costos operativos, mejorar la eficiencia energética y contribuir a la sostenibilidad ambiental.
              </p>
              
            </div>
          </div>

          <div class="bg-[#B8FFC6] m-3 p-4 md:w-1/3 flex">
            <div class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 flex-shrink-0">
              <svg
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                class="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
            <div class="flex-grow pl-6">
              <h2 class="text-[#004F10] text-lg title-font font-medium mb-2">
                Objetivo 1.
              </h2>
              <p class="leading-relaxed text-base">
                Diseñar e implementar, en un plazo de 6 meses, un prototipo inicial de monitoreo energético utilizando sensores IoT en al menos un equipo piloto, asegurando la recolección continua de datos con un 85% de confiabilidad.
              </p>
              
            </div>
          </div>

          <div class="bg-[#B8FFC6] m-3 p-4 md:w-1/3 flex">
            <div class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 flex-shrink-0">
              <svg
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                class="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <circle cx="6" cy="6" r="3"></circle>
                <circle cx="6" cy="18" r="3"></circle>
                <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"></path>
              </svg>
            </div>
            <div class="flex-grow pl-6">
              <h2 class="text-[#004F10] text-lg title-font font-medium mb-2">
                Objetivo 2.
              </h2>
              <p class="leading-relaxed text-base">
                Consolidar en los siguientes 12 meses una base de datos histórica de consumo energético a partir de los sensores instalados, garantizando la organización y almacenamiento correcto de al menos 6 meses de registros, para su posterior análisis.
              </p>
              
            </div>
          </div>

          <div class="bg-[#B8FFC6] m-3 p-4 md:w-1/3 flex">
            <div class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-4 flex-shrink-0">
              <svg
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                class="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div class="flex-grow pl-6">
              <h2 class="text-[#004F10] text-lg title-font font-medium mb-2">
                Objetivo 3.
              </h2>
              <p class="leading-relaxed text-base">
                Desarrollar en un plazo de 18 meses un dashboard web básico que muestre en tiempo real el consumo energético captado por los sensores, con funciones de visualización de gráficas históricas y generación de alertas simples de sobreconsumo.
              </p>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Objetivos;
