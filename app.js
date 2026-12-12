// Base de datos de ejercicios de Química I - PrepaPráctica
const MODULES_DATA = [
  {
    "id": "mod1",
    "file": "tema1.html",
    "title": "Tema 1: Modelos Atómicos",
    "shortTitle": "1. Modelos Atómicos",
    "description": "Evolución histórica del átomo, características clave y experimentos fundamentales.",
    "subtopics": [
      {
        "code": "1.1",
        "title": "1.1 Orden cronológico de los modelos (Dalton, Thomson, Rutherford, Bohr, Cuántico)",
        "exercises": [
          {
            "id": "m1_11_1",
            "type": "order",
            "question": "Ordena cronológicamente los siguientes modelos atómicos, desde el más antiguo (arriba) hasta el más reciente (abajo):",
            "items": [
              "Modelo Cuántico (Schrödinger)",
              "Modelo de Rutherford",
              "Modelo de Dalton",
              "Modelo de Bohr",
              "Modelo de Thomson"
            ],
            "answer": [
              "Modelo de Dalton",
              "Modelo de Thomson",
              "Modelo de Rutherford",
              "Modelo de Bohr",
              "Modelo Cuántico (Schrödinger)"
            ],
            "hint": "Recuerda la secuencia de descubrimientos: primero la esfera indivisible (1803), luego el electrón (1897), el núcleo (1911), las órbitas cuantizadas (1913) y finalmente los orbitales probabilísticos (1926)."
          },
          {
            "id": "m1_11_2",
            "type": "order",
            "question": "Ordena de más antiguo a más reciente las aportaciones científicas que dieron origen a cada modelo atómico:",
            "items": [
              "Ecuación de onda y nubes de probabilidad electrónica",
              "Descubrimiento del electrón mediante rayos catódicos",
              "Teoría de los átomos como esferas sólidas e indivisibles",
              "Niveles estacionarios de energía circulares",
              "Descubrimiento del núcleo denso con carga positiva"
            ],
            "answer": [
              "Teoría de los átomos como esferas sólidas e indivisibles",
              "Descubrimiento del electrón mediante rayos catódicos",
              "Descubrimiento del núcleo denso con carga positiva",
              "Niveles estacionarios de energía circulares",
              "Ecuación de onda y nubes de probabilidad electrónica"
            ],
            "hint": "Asocia cada frase con su autor: Dalton -> Thomson -> Rutherford -> Bohr -> Schrödinger."
          },
          {
            "id": "m1_11_3",
            "type": "mc",
            "question": "¿Qué científico propuso su modelo atómico inmediatamente después del modelo de Ernest Rutherford para explicar la estabilidad de los electrones?",
            "options": [
              "John Dalton",
              "Niels Bohr",
              "J. J. Thomson",
              "Erwin Schrödinger"
            ],
            "answer": "Niels Bohr",
            "hint": "Este físico danés publicó su modelo en 1913 introduciendo niveles de energía cuantizados."
          },
          {
            "id": "m1_11_4",
            "type": "fill",
            "question": "Completa el apellido del físico austriaco que propuso el modelo atómico mecánico-cuántico en 1926 basado en orbitales:",
            "answer": [
              "Schrodinger",
              "Schrödinger"
            ],
            "hint": "Su apellido empieza con 'Schr' y es famoso también por una paradoja con un gato."
          },
          {
            "id": "m1_11_5",
            "type": "mc",
            "question": "En la línea del tiempo de la teoría atómica, ¿entre qué dos modelos se ubica el modelo del 'budín de pasas'?",
            "options": [
              "Entre Rutherford y Bohr",
              "Entre Dalton y Rutherford",
              "Entre Bohr y Schrödinger",
              "Antes del modelo de Dalton"
            ],
            "answer": "Entre Dalton y Rutherford",
            "hint": "El budín de pasas fue propuesto por Thomson tras superar la idea de la esfera indivisible, pero antes de descubrirse el núcleo."
          }
        ]
      },
      {
        "code": "1.2",
        "title": "1.2 Características principales de los modelos",
        "exercises": [
          {
            "id": "m1_12_1",
            "type": "mc",
            "question": "¿Cuál es la característica principal del modelo atómico de John Dalton?",
            "options": [
              "El átomo posee un núcleo central diminuto y positivo.",
              "Los electrones giran en orbitales de probabilidad.",
              "La materia está formada por partículas diminutas, esféricas e indivisibles.",
              "Los electrones saltan entre niveles emitiendo fotones."
            ],
            "answer": "La materia está formada por partículas diminutas, esféricas e indivisibles.",
            "hint": "Dalton no conocía aún ninguna partícula subatómica; consideraba al átomo como una bola de billar maciza."
          },
          {
            "id": "m1_12_2",
            "type": "fill",
            "question": "En el modelo de Niels Bohr, los electrones giran alrededor del núcleo únicamente en regiones permitidas llamadas niveles de ________ (escribe una palabra).",
            "answer": [
              "energia",
              "energía"
            ],
            "hint": "Cuando un electrón absorbe o emite un fotón, cambia de nivel de... (comienza con 'e')."
          },
          {
            "id": "m1_12_3",
            "type": "mc",
            "question": "¿Qué diferencia fundamental distingue al modelo de Schrödinger (cuántico) del modelo de Bohr?",
            "options": [
              "Schrödinger sustituye las órbitas circulares definidas por zonas de probabilidad llamadas orbitales.",
              "Schrödinger afirma que el átomo no tiene neutrones.",
              "Bohr incluye electrones incrustados en una masa positiva.",
              "Schrödinger propone que los átomos son indivisibles."
            ],
            "answer": "Schrödinger sustituye las órbitas circulares definidas por zonas de probabilidad llamadas orbitales.",
            "hint": "Debido al principio de incertidumbre, no podemos saber la trayectoria exacta del electrón, solo dónde es más probable encontrarlo."
          },
          {
            "id": "m1_12_4",
            "type": "mc",
            "question": "El modelo atómico de J. J. Thomson describía al átomo como:",
            "options": [
              "Un espacio mayormente vacío con electrones girando a gran velocidad.",
              "Una esfera con carga positiva uniforme en la que se encuentran incrustados los electrones negativos.",
              "Un sistema solar en miniatura con órbitas elípticas.",
              "Una nube difusa sin carga eléctrica."
            ],
            "answer": "Una esfera con carga positiva uniforme en la que se encuentran incrustados los electrones negativos.",
            "hint": "Por su apariencia, este modelo recibió el apodo de 'budín de pasas' o 'panqué con pasas'."
          },
          {
            "id": "m1_12_5",
            "type": "fill",
            "question": "Según el modelo planetario de Ernest Rutherford, casi toda la masa y la carga positiva del átomo se concentran en una región central muy pequeña llamada ________.",
            "answer": [
              "nucleo",
              "núcleo"
            ],
            "hint": "Es el centro del átomo donde residen los protones (y posteriormente se descubrieron los neutrones)."
          }
        ]
      },
      {
        "code": "1.3",
        "title": "1.3 Experimentos de la hoja de oro y del tubo de rayos catódicos",
        "exercises": [
          {
            "id": "m1_13_1",
            "type": "mc",
            "question": "En el experimento de la lámina de oro de Rutherford, ¿qué observación demostró que el átomo está formado principalmente por espacio vacío?",
            "options": [
              "Todas las partículas alfa rebotaron hacia atrás.",
              "La gran mayoría de las partículas alfa atravesaron la lámina sin desviarse.",
              "El haz de luz se desvió hacia una placa positiva.",
              "La lámina de oro se derritió por el impacto."
            ],
            "answer": "La gran mayoría de las partículas alfa atravesaron la lámina sin desviarse.",
            "hint": "Piensa en qué ocurriría si dispararas proyectiles contra una red muy abierta: casi todos pasarían de largo."
          },
          {
            "id": "m1_13_2",
            "type": "mc",
            "question": "¿Por qué una pequeña fracción de partículas alfa (con carga positiva) sufrió grandes desviaciones o rebotó en el experimento de Rutherford?",
            "options": [
              "Porque chocaron con los electrones de la periferia.",
              "Porque pasaron cerca o chocaron frontalmente contra un núcleo diminuto, denso y con carga positiva.",
              "Porque el tubo estaba lleno de gas hidrógeno.",
              "Porque las partículas alfa no tienen masa."
            ],
            "answer": "Porque pasaron cerca o chocaron frontalmente contra un núcleo diminuto, denso y con carga positiva.",
            "hint": "Cargas del mismo signo se repelen; como las partículas alfa son positivas, lo que las repelió también debía ser positivo y muy masivo."
          },
          {
            "id": "m1_13_3",
            "type": "fill",
            "question": "En el experimento de J. J. Thomson con el tubo de rayos catódicos, el haz de rayos se desviaba hacia la placa con carga positiva, demostrando que las partículas tenían carga ________.",
            "answer": [
              "negativa"
            ],
            "hint": "Recuerda la ley de electrostática: cargas opuestas se atraen."
          },
          {
            "id": "m1_13_4",
            "type": "mc",
            "question": "¿Qué partícula subatómica fue descubierta gracias a los experimentos con tubos de rayos catódicos realizados por J. J. Thomson?",
            "options": [
              "Protón",
              "Neutrón",
              "Electrón",
              "Positrón"
            ],
            "answer": "Electrón",
            "hint": "Es la partícula subatómica más ligera y posee carga eléctrica negativa."
          },
          {
            "id": "m1_13_5",
            "type": "order",
            "question": "Ordena los pasos lógicos del experimento de la lámina de oro de Rutherford desde el inicio hasta su conclusión:",
            "items": [
              "Conclusión: Existe un núcleo central positivo y denso rodeado de espacio vacío.",
              "Observación: La mayoría de los rayos atraviesan, pero unos pocos rebotan.",
              "Emisión de partículas alfa desde una fuente radiactiva hacia una lámina muy delgada de oro.",
              "Detección de los destellos en una pantalla fluorescente de sulfuro de zinc."
            ],
            "answer": [
              "Emisión de partículas alfa desde una fuente radiactiva hacia una lámina muy delgada de oro.",
              "Detección de los destellos en una pantalla fluorescente de sulfuro de zinc.",
              "Observación: La mayoría de los rayos atraviesan, pero unos pocos rebotan.",
              "Conclusión: Existe un núcleo central positivo y denso rodeado de espacio vacío."
            ],
            "hint": "Sigue el método científico: montaje experimental -> detección -> observación de resultados -> conclusión teórica."
          }
        ]
      }
    ]
  },
  {
    "id": "mod2",
    "file": "tema2.html",
    "title": "Tema 2: Estructura Atómica",
    "shortTitle": "2. Estructura Atómica",
    "description": "Cálculo de protones, electrones, neutrones, iones y notación isotópica.",
    "subtopics": [
      {
        "code": "2.1.1",
        "title": "2.1.1 Determinación de protones y electrones para átomos neutros y iones",
        "exercises": [
          {
            "id": "m2_211_1",
            "type": "fill",
            "question": "Un átomo neutro de Hierro (Fe) tiene número atómico Z = 26. ¿Cuántos electrones posee?",
            "answer": [
              "26"
            ],
            "hint": "En un átomo eléctricamente neutro, el número de cargas positivas (protones) es exactamente igual al de cargas negativas (electrones)."
          },
          {
            "id": "m2_211_2",
            "type": "fill",
            "question": "El catión Calcio ($Ca^{2+}$) tiene Z = 20 y carga +2. ¿Cuántos electrones tiene este ion?",
            "answer": [
              "18"
            ],
            "hint": "Una carga +2 significa que el átomo neutro perdió 2 electrones. Resta 2 al número atómico."
          },
          {
            "id": "m2_211_3",
            "type": "fill",
            "question": "El anión Fosfuro ($P^{3-}$) tiene Z = 15 y carga -3. ¿Cuántos electrones posee?",
            "answer": [
              "18"
            ],
            "hint": "Una carga negativa (-3) indica ganancia de electrones. Suma 3 al número de protones."
          },
          {
            "id": "m2_211_4",
            "type": "mc",
            "question": "Un ion tiene 17 protones y 18 electrones. ¿Cuál es su símbolo químico y carga correcta? (Usa la Tabla de Referencia si lo requieres)",
            "options": [
              "Cl⁺",
              "Cl⁻",
              "Ar⁻",
              "S²⁻"
            ],
            "answer": "Cl⁻",
            "hint": "Z = 17 corresponde al Cloro (Cl). Como tiene 1 electrón más que protones, su carga neta es -1."
          },
          {
            "id": "m2_211_5",
            "type": "order",
            "question": "Ordena las siguientes especies químicas de MENOR a MAYOR cantidad de electrones:",
            "items": [
              "Al³⁺ (Z = 13)",
              "Mg (Z = 12, neutro)",
              "Cl⁻ (Z = 17)",
              "P (Z = 15, neutro)"
            ],
            "answer": [
              "Al³⁺ (Z = 13)",
              "Mg (Z = 12, neutro)",
              "P (Z = 15, neutro)",
              "Cl⁻ (Z = 17)"
            ],
            "hint": "Calcula los electrones de cada uno primero: Al³⁺ tiene 13 - 3 = 10; Mg tiene 12; P tiene 15; Cl⁻ tiene 17 + 1 = 18."
          }
        ]
      },
      {
        "code": "2.2.1",
        "title": "2.2.1 Determinación del número de masa a partir de los neutrones y la identidad del elemento",
        "exercises": [
          {
            "id": "m2_221_1",
            "type": "fill",
            "question": "Un átomo de Sodio (Na, Z = 11) contiene 12 neutrones en su núcleo. ¿Cuál es su número de masa (A)?",
            "answer": [
              "23"
            ],
            "hint": "Usa la fórmula A = Z + n°, donde Z es el número de protones y n° el de neutrones."
          },
          {
            "id": "m2_221_2",
            "type": "fill",
            "question": "Calcula el número de masa (A) de un isótopo de Carbono (Z = 6) que tiene 8 neutrones.",
            "answer": [
              "14"
            ],
            "hint": "Suma los 6 protones del carbono más los 8 neutrones."
          },
          {
            "id": "m2_221_3",
            "type": "mc",
            "question": "Un isótopo de Potasio (Z = 19) posee 21 neutrones. ¿Cuál es su número de masa y su nombre isotópico?",
            "options": [
              "Potasio-21",
              "Potasio-19",
              "Potasio-40",
              "Potasio-2"
            ],
            "answer": "Potasio-40",
            "hint": "El número que acompaña al nombre del elemento en la notación nombre-número es el número de masa (A = Z + n°)."
          },
          {
            "id": "m2_221_4",
            "type": "fill",
            "question": "Un átomo de Uranio (Z = 92) tiene 143 neutrones. ¿Cuál es su número de masa (A)?",
            "answer": [
              "235"
            ],
            "hint": "Suma el número atómico (92) y la cantidad de neutrones (143)."
          },
          {
            "id": "m2_221_5",
            "type": "order",
            "question": "Ordena los siguientes isótopos de MENOR a MAYOR número de masa (A):",
            "items": [
              "Oxígeno (Z=8) con 10 neutrones",
              "Flúor (Z=9) con 10 neutrones",
              "Nitrógeno (Z=7) con 7 neutrones",
              "Neón (Z=10) con 12 neutrones"
            ],
            "answer": [
              "Nitrógeno (Z=7) con 7 neutrones",
              "Oxígeno (Z=8) con 10 neutrones",
              "Flúor (Z=9) con 10 neutrones",
              "Neón (Z=10) con 12 neutrones"
            ],
            "hint": "Suma Z + neutrones para cada caso: N = 14, O = 18, F = 19, Ne = 22."
          }
        ]
      },
      {
        "code": "2.2.2",
        "title": "2.2.2 Determinación de neutrones a partir de nombre-número y notación isotópica",
        "exercises": [
          {
            "id": "m2_222_1",
            "type": "fill",
            "question": "¿Cuántos neutrones tiene el isótopo Cloro-37 (Z = 17)?",
            "answer": [
              "20"
            ],
            "hint": "Despeja neutrones de A = Z + n°: es decir, n° = A - Z (37 - 17)."
          },
          {
            "id": "m2_222_2",
            "type": "fill",
            "question": "Dada la notación isotópica $^{56}_{26}\\text{Fe}$, determina el número de neutrones en el núcleo.",
            "answer": [
              "30"
            ],
            "hint": "El superíndice izquierdo (56) es A y el subíndice izquierdo (26) es Z. Resta A - Z."
          },
          {
            "id": "m2_222_3",
            "type": "mc",
            "question": "¿Cuántos neutrones posee el isótopo Cobalto-60 (Z = 27)?",
            "options": [
              "27",
              "33",
              "60",
              "87"
            ],
            "answer": "33",
            "hint": "Resta el número atómico del Cobalto (27) al número de masa indicado (60)."
          },
          {
            "id": "m2_222_4",
            "type": "fill",
            "question": "Observa la notación $^{131}_{53}\\text{I}$ (Yodo-131). ¿Cuántos neutrones contiene este isótopo?",
            "answer": [
              "78"
            ],
            "hint": "Realiza la resta: número de masa (131) menos número atómico (53)."
          },
          {
            "id": "m2_222_5",
            "type": "mc",
            "question": "¿Cuál de los siguientes pares de isótopos tiene exactamente la MISMA cantidad de neutrones?",
            "options": [
              "Carbono-14 (Z=6) y Nitrógeno-15 (Z=7)",
              "Carbono-12 (Z=6) y Carbono-14 (Z=6)",
              "Oxígeno-16 (Z=8) y Flúor-19 (Z=9)",
              "Sodio-23 (Z=11) y Magnesio-24 (Z=12)"
            ],
            "answer": "Carbono-14 (Z=6) y Nitrógeno-15 (Z=7)",
            "hint": "Calcula A - Z para ambos átomos en cada opción y busca dónde da el mismo resultado (por ejemplo, 8 neutrones)."
          }
        ]
      }
    ]
  },
  {
    "id": "mod3",
    "file": "tema3.html",
    "title": "Tema 3: Tabla Periódica",
    "shortTitle": "3. Tabla Periódica",
    "description": "Clasificación, familias, grupos, periodos, electronegatividad, radio atómico y valencia.",
    "subtopics": [
      {
        "code": "3.1",
        "title": "3.1 Clasificación de elementos (metales, no metales, metaloides)",
        "exercises": [
          {
            "id": "m3_31_1",
            "type": "mc",
            "question": "¿Cómo se clasifica el Silicio (Si, Z = 14) en la tabla periódica?",
            "options": [
              "Metal",
              "No metal",
              "Metaloide",
              "Gas noble"
            ],
            "answer": "Metaloide",
            "hint": "Se encuentra justo en la línea escalonada que divide a los metales de los no metales y es clave en la industria electrónica."
          },
          {
            "id": "m3_31_2",
            "type": "mc",
            "question": "¿Cuál de los siguientes grupos contiene ÚNICAMENTE elementos no metálicos?",
            "options": [
              "C, N, O, S",
              "Fe, Cu, Ag, Au",
              "B, Si, Ge, As",
              "Na, Mg, Al, Cl"
            ],
            "answer": "C, N, O, S",
            "hint": "Busca los elementos ubicados en la parte superior derecha de la tabla periódica (carbono, nitrógeno, oxígeno, azufre)."
          },
          {
            "id": "m3_31_3",
            "type": "fill",
            "question": "La mayor parte de los elementos de la tabla periódica (ubicados a la izquierda y al centro) pertenecen a la clasificación de los ________.",
            "answer": [
              "metales"
            ],
            "hint": "Incluyen a los alcalinos, alcalinotérreos y elementos de transición."
          },
          {
            "id": "m3_31_4",
            "type": "mc",
            "question": "¿Cuál de estos elementos es un metaloide utilizado frecuentemente como semiconductor?",
            "options": [
              "Germanio (Ge)",
              "Calcio (Ca)",
              "Fósforo (P)",
              "Bromo (Br)"
            ],
            "answer": "Germanio (Ge)",
            "hint": "Está debajo del silicio en el grupo 14, junto a la escalera de los metaloides."
          },
          {
            "id": "m3_31_5",
            "type": "mc",
            "question": "El Hidrógeno (H) se ubica en la parte superior izquierda de la tabla periódica, pero por sus propiedades químicas se clasifica como un:",
            "options": [
              "Metal alcalino",
              "Metaloide",
              "No metal",
              "Metal de transición"
            ],
            "answer": "No metal",
            "hint": "A temperatura ambiente es un gas diatómico (H₂) y no conduce la electricidad como un metal."
          }
        ]
      },
      {
        "code": "3.2",
        "title": "3.2 Características de los elementos por clase (metales, no metales, metaloides)",
        "exercises": [
          {
            "id": "m3_32_1",
            "type": "mc",
            "question": "¿Qué propiedad física es característica de los METALES?",
            "options": [
              "Son quebradizos en estado sólido y malos conductores del calor.",
              "Son maleables, dúctiles y excelentes conductores de electricidad y calor.",
              "Todos son gases a temperatura ambiente.",
              "Carecen de brillo y tienden a ganar electrones."
            ],
            "answer": "Son maleables, dúctiles y excelentes conductores de electricidad y calor.",
            "hint": "Piensa en el cobre (Cu) o el aluminio (Al): se pueden hacer cables o láminas con ellos."
          },
          {
            "id": "m3_32_2",
            "type": "fill",
            "question": "Los ________ poseen propiedades intermedias entre los metales y los no metales, por lo que suelen actuar como semiconductores eléctricos.",
            "answer": [
              "metaloides",
              "semimetales"
            ],
            "hint": "Su nombre indica que 'parecen metales' (como el boro, silicio y arsénico)."
          },
          {
            "id": "m3_32_3",
            "type": "mc",
            "question": "Un elemento sólido que no tiene brillo metálico, se rompe fácilmente al golpearlo con un martillo y no conduce la corriente eléctrica es un:",
            "options": [
              "Metal alcalino",
              "No metal",
              "Metal de transición",
              "Lantánido"
            ],
            "answer": "No metal",
            "hint": "El azufre (S) o el carbono en forma de grafito/diamante tienen estas características opuestas a los metales."
          },
          {
            "id": "m3_32_4",
            "type": "fill",
            "question": "La propiedad de los metales de poder laminarse sin romperse se llama maleabilidad, mientras que la capacidad de estirarse en hilos o alambres se llama ________.",
            "answer": [
              "ductilidad"
            ],
            "hint": "De esta palabra proviene el adjetivo 'dúctil' (comienza con 'd')."
          },
          {
            "id": "m3_32_5",
            "type": "mc",
            "question": "¿Qué tendencia química muestran generalmente los NO METALES al reaccionar con metales?",
            "options": [
              "Pierden electrones formando cationes.",
              "Ganan electrones formando aniones.",
              "Nunca forman compuestos químicos.",
              "Pierden protones del núcleo."
            ],
            "answer": "Ganan electrones formando aniones.",
            "hint": "Al tener alta atracción por los electrones, completan su capa externa atrayendo electrones de los metales."
          }
        ]
      },
      {
        "code": "3.3",
        "title": "3.3 Ubicación de elementos por grupo y periodo",
        "exercises": [
          {
            "id": "m3_33_1",
            "type": "fill",
            "question": "En la tabla periódica, las filas horizontales se denominan ________ y las columnas verticales se denominan grupos o familias.",
            "answer": [
              "periodos",
              "períodos"
            ],
            "hint": "Hay 7 filas horizontales numeradas del 1 al 7."
          },
          {
            "id": "m3_33_2",
            "type": "mc",
            "question": "Consulta la tabla periódica: ¿en qué grupo (IUPAC 1-18) y periodo se ubica el Azufre (S, Z = 16)?",
            "options": [
              "Grupo 16, Periodo 3",
              "Grupo 3, Periodo 16",
              "Grupo 15, Periodo 3",
              "Grupo 16, Periodo 2"
            ],
            "answer": "Grupo 16, Periodo 3",
            "hint": "El azufre está justo debajo del oxígeno (periodo 2), en la tercera fila horizontal."
          },
          {
            "id": "m3_33_3",
            "type": "fill",
            "question": "¿Cuál es el símbolo químico del elemento ubicado en el Periodo 4 y Grupo 2 (IIA)?",
            "answer": [
              "Ca"
            ],
            "hint": "Tiene número atómico Z = 20 y es fundamental para los huesos."
          },
          {
            "id": "m3_33_4",
            "type": "mc",
            "question": "¿Qué tienen en común todos los elementos que pertenecen al MISMO periodo?",
            "options": [
              "Tienen exactamente el mismo número de electrones de valencia.",
              "Tienen el mismo número de niveles de energía (capas electrónicas) ocupados.",
              "Tienen la misma masa atómica.",
              "Todos son gases."
            ],
            "answer": "Tienen el mismo número de niveles de energía (capas electrónicas) ocupados.",
            "hint": "Por ejemplo, todos los elementos del periodo 3 tienen electrones distribuidos hasta el nivel n = 3."
          },
          {
            "id": "m3_33_5",
            "type": "mc",
            "question": "Un elemento se encuentra en el Periodo 2 y Grupo 17 (VIIA). ¿De qué elemento se trata?",
            "options": [
              "Cloro (Cl)",
              "Flúor (F)",
              "Neón (Ne)",
              "Oxígeno (O)"
            ],
            "answer": "Flúor (F)",
            "hint": "Es el primer elemento de la familia de los halógenos, con Z = 9."
          }
        ]
      },
      {
        "code": "3.4",
        "title": "3.4 Familias de los elementos (Alcalinos, Alcalinotérreos, Halógenos, Gases nobles)",
        "exercises": [
          {
            "id": "m3_34_1",
            "type": "mc",
            "question": "¿A qué familia pertenecen el Flúor (F), Cloro (Cl), Bromo (Br) y Yodo (I)?",
            "options": [
              "Metales alcalinos",
              "Gases nobles",
              "Halógenos",
              "Metales alcalinotérreos"
            ],
            "answer": "Halógenos",
            "hint": "Están en el grupo 17 (VIIA) y su nombre significa 'formadores de sales'."
          },
          {
            "id": "m3_34_2",
            "type": "fill",
            "question": "Los elementos del Grupo 18 (VIIIA), como el Helio, Neón y Argón, se conocen como gases ________ debido a su extremadamente baja reactividad química.",
            "answer": [
              "nobles",
              "inertes"
            ],
            "hint": "Tienen su capa de valencia completa, por lo que casi no forman compuestos."
          },
          {
            "id": "m3_34_3",
            "type": "mc",
            "question": "¿Cuál de los siguientes elementos es un METAL ALCALINO (Grupo 1 / IA)?",
            "options": [
              "Magnesio (Mg)",
              "Potasio (K)",
              "Aluminio (Al)",
              "Calcio (Ca)"
            ],
            "answer": "Potasio (K)",
            "hint": "Los metales de esta familia reaccionan violentamente con el agua (Li, Na, K, Rb, Cs, Fr)."
          },
          {
            "id": "m3_34_4",
            "type": "mc",
            "question": "El Berilio (Be), Magnesio (Mg), Calcio (Ca) y Bario (Ba) pertenecen a la familia de los:",
            "options": [
              "Metales alcalinotérreos",
              "Metales alcalinos",
              "Halógenos",
              "Anfígenos"
            ],
            "answer": "Metales alcalinotérreos",
            "hint": "Ocupan la segunda columna (Grupo 2 / IIA) de la tabla periódica."
          },
          {
            "id": "m3_34_5",
            "type": "order",
            "question": "Ordena estas 4 familias según su ubicación de IZQUIERDA (Grupo 1) a DERECHA (Grupo 18) en la tabla periódica:",
            "items": [
              "Gases nobles",
              "Metales alcalinotérreos",
              "Halógenos",
              "Metales alcalinos"
            ],
            "answer": [
              "Metales alcalinos",
              "Metales alcalinotérreos",
              "Halógenos",
              "Gases nobles"
            ],
            "hint": "Ubica sus grupos: Grupo 1 -> Grupo 2 -> Grupo 17 -> Grupo 18."
          }
        ]
      },
      {
        "code": "3.5.1",
        "title": "3.5.1 Periodicidad: Electronegatividad",
        "exercises": [
          {
            "id": "m3_351_1",
            "type": "mc",
            "question": "¿Cómo varía generalmente la electronegatividad en la tabla periódica?",
            "options": [
              "Aumenta de izquierda a derecha en un periodo y de abajo hacia arriba en un grupo.",
              "Aumenta de derecha a izquierda y de arriba hacia abajo.",
              "Es igual para todos los elementos de un mismo periodo.",
              "Disminuye hacia el Flúor."
            ],
            "answer": "Aumenta de izquierda a derecha en un periodo y de abajo hacia arriba en un grupo.",
            "hint": "Los no metales pequeños en la esquina superior derecha atraen electrones con mucha fuerza."
          },
          {
            "id": "m3_351_2",
            "type": "fill",
            "question": "¿Cuál es el símbolo químico del elemento MÁS electronegativo de toda la tabla periódica?",
            "answer": [
              "F"
            ],
            "hint": "Es el primer halógeno (Z = 9), con un valor de 4.0 en la escala de Pauling."
          },
          {
            "id": "m3_351_3",
            "type": "order",
            "question": "Ordena los siguientes elementos del Periodo 2 de MENOR a MAYOR electronegatividad:",
            "items": [
              "Oxígeno (O)",
              "Litio (Li)",
              "Carbono (C)",
              "Flúor (F)"
            ],
            "answer": [
              "Litio (Li)",
              "Carbono (C)",
              "Oxígeno (O)",
              "Flúor (F)"
            ],
            "hint": "En un mismo periodo, la electronegatividad crece conforme avanzas de izquierda a derecha."
          },
          {
            "id": "m3_351_4",
            "type": "order",
            "question": "Ordena los siguientes halógenos (Grupo 17) de MENOR a MAYOR electronegatividad:",
            "items": [
              "Cloro (Cl)",
              "Yodo (I)",
              "Flúor (F)",
              "Bromo (Br)"
            ],
            "answer": [
              "Yodo (I)",
              "Bromo (Br)",
              "Cloro (Cl)",
              "Flúor (F)"
            ],
            "hint": "En un grupo, el átomo más grande (más abajo) atrae menos los electrones de enlace; el más pequeño (arriba) los atrae más."
          },
          {
            "id": "m3_351_5",
            "type": "mc",
            "question": "¿Qué mide exactamente la electronegatividad de un átomo?",
            "options": [
              "La capacidad de un átomo para atraer hacia sí los electrones en un enlace químico.",
              "La cantidad total de neutrones en su núcleo.",
              "La energía necesaria para destruir el núcleo atómico.",
              "El volumen ocupado por los protones."
            ],
            "answer": "La capacidad de un átomo para atraer hacia sí los electrones en un enlace químico.",
            "hint": "Es una medida de 'fuerza de atracción' sobre los electrones compartidos."
          }
        ]
      },
      {
        "code": "3.5.2",
        "title": "3.5.2 Periodicidad: Radio atómico",
        "exercises": [
          {
            "id": "m3_352_1",
            "type": "mc",
            "question": "¿En qué dirección AUMENTA el radio atómico en la tabla periódica?",
            "options": [
              "De arriba hacia abajo en un grupo y de derecha a izquierda en un periodo.",
              "De abajo hacia arriba y de izquierda a derecha.",
              "Hacia la esquina superior derecha.",
              "No cambia a lo largo de un grupo."
            ],
            "answer": "De arriba hacia abajo en un grupo y de derecha a izquierda en un periodo.",
            "hint": "Al bajar en un grupo se añaden capas electrónicas; al ir a la izquierda en un periodo hay menor carga nuclear efectiva atrayendo la misma capa."
          },
          {
            "id": "m3_352_2",
            "type": "order",
            "question": "Ordena los siguientes metales alcalinos (Grupo 1) de MENOR a MAYOR radio atómico:",
            "items": [
              "Potasio (K)",
              "Litio (Li)",
              "Cesio (Cs)",
              "Sodio (Na)"
            ],
            "answer": [
              "Litio (Li)",
              "Sodio (Na)",
              "Potasio (K)",
              "Cesio (Cs)"
            ],
            "hint": "A mayor número de niveles de energía (periodo más bajo), más grande es el átomo."
          },
          {
            "id": "m3_352_3",
            "type": "order",
            "question": "Ordena los siguientes elementos del Periodo 3 de MENOR a MAYOR radio atómico:",
            "items": [
              "Sodio (Na)",
              "Cloro (Cl)",
              "Silicio (Si)",
              "Magnesio (Mg)"
            ],
            "answer": [
              "Cloro (Cl)",
              "Silicio (Si)",
              "Magnesio (Mg)",
              "Sodio (Na)"
            ],
            "hint": "Cuidado: en un periodo, mientras más protones hay (más a la derecha), más fuerte se contrae la nube electrónica. El de la izquierda es el más grande."
          },
          {
            "id": "m3_352_4",
            "type": "mc",
            "question": "¿Cuál de los siguientes átomos tiene el MAYOR radio atómico?",
            "options": [
              "Flúor (F)",
              "Neón (Ne)",
              "Rubidio (Rb)",
              "Berilio (Be)"
            ],
            "answer": "Rubidio (Rb)",
            "hint": "Busca el elemento situado más abajo y más a la izquierda de los cuatro."
          },
          {
            "id": "m3_352_5",
            "type": "fill",
            "question": "Al descender por un grupo de la tabla periódica, el radio atómico aumenta porque se incrementa el número de ________ o capas de energía.",
            "answer": [
              "niveles",
              "orbitales"
            ],
            "hint": "Cada periodo nuevo agrega una capa electrónica más alejada del núcleo (comienza con 'n')."
          }
        ]
      },
      {
        "code": "3.5.3",
        "title": "3.5.3 Número de electrones de valencia de elementos de grupos representativos",
        "exercises": [
          {
            "id": "m3_353_1",
            "type": "fill",
            "question": "¿Cuántos electrones de valencia tiene un átomo de Oxígeno (Grupo 16 / VIA)?",
            "answer": [
              "6"
            ],
            "hint": "Para los grupos representativos (1, 2 y 13-18), el dígito de las unidades del grupo (o el número romano A) indica los electrones de valencia."
          },
          {
            "id": "m3_353_2",
            "type": "fill",
            "question": "¿Cuántos electrones de valencia posee el Aluminio (Al, Grupo 13 / IIIA)?",
            "answer": [
              "3"
            ],
            "hint": "Observa su grupo representativo: IIIA o 13."
          },
          {
            "id": "m3_353_3",
            "type": "mc",
            "question": "Según la regla del octeto, ¿cuántos electrones de valencia tienden a completar los átomos en su capa más externa para alcanzar estabilidad?",
            "options": [
              "2",
              "6",
              "8",
              "18"
            ],
            "answer": "8",
            "hint": "El nombre 'octeto' hace referencia directa a esa cantidad (como la configuración de los gases nobles)."
          },
          {
            "id": "m3_353_4",
            "type": "order",
            "question": "Ordena los siguientes elementos de MENOR a MAYOR cantidad de electrones de valencia:",
            "items": [
              "Nitrógeno (Grupo 15)",
              "Magnesio (Grupo 2)",
              "Argón (Grupo 18)",
              "Sodio (Grupo 1)"
            ],
            "answer": [
              "Sodio (Grupo 1)",
              "Magnesio (Grupo 2)",
              "Nitrógeno (Grupo 15)",
              "Argón (Grupo 18)"
            ],
            "hint": "Determina los electrones externos de cada uno: Na=1, Mg=2, N=5, Ar=8."
          },
          {
            "id": "m3_353_5",
            "type": "mc",
            "question": "¿Cuál de los siguientes pares de elementos tiene exactamente 7 electrones de valencia?",
            "options": [
              "Flúor y Bromo",
              "Oxígeno y Azufre",
              "Carbono y Silicio",
              "Litio y Sodio"
            ],
            "answer": "Flúor y Bromo",
            "hint": "Debes buscar dos elementos que pertenezcan a la familia de los halógenos (Grupo 17 / VIIA)."
          }
        ]
      }
    ]
  },
  {
    "id": "mod4",
    "file": "tema4.html",
    "title": "Tema 4: Electrones en los Átomos",
    "shortTitle": "4. Electrones en los Átomos",
    "description": "Configuración electrónica, Aufbau, Pauli, Hund, kernel de gas noble, orbitales y Lewis.",
    "subtopics": [
      {
        "code": "4.1",
        "title": "4.1 Identificación de elementos por su configuración electrónica",
        "exercises": [
          {
            "id": "m4_41_1",
            "type": "fill",
            "question": "¿Cuál es el símbolo químico del elemento neutro cuya configuración electrónica es $1s^2 2s^2 2p^4$?",
            "answer": [
              "O"
            ],
            "hint": "Suma los superíndices (2 + 2 + 4 = 8) para obtener el número atómico Z y búscalo en la tabla."
          },
          {
            "id": "m4_41_2",
            "type": "mc",
            "question": "Identifica el elemento neutro con la configuración electrónica: $1s^2 2s^2 2p^6 3s^2 3p^1$",
            "options": [
              "Magnesio (Mg)",
              "Aluminio (Al)",
              "Silicio (Si)",
              "Boro (B)"
            ],
            "answer": "Aluminio (Al)",
            "hint": "Suma todos los electrones: 2 + 2 + 6 + 2 + 1 = 13 (Z = 13)."
          },
          {
            "id": "m4_41_3",
            "type": "fill",
            "question": "Un átomo neutro tiene la configuración $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2$. Escribe su símbolo químico:",
            "answer": [
              "Ca"
            ],
            "hint": "La suma de electrones es 20 (Z = 20)."
          },
          {
            "id": "m4_41_4",
            "type": "mc",
            "question": "¿A qué elemento neutro corresponde la configuración electrónica $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6$?",
            "options": [
              "Cromo (Cr, Z=24)",
              "Hierro (Fe, Z=26)",
              "Níquel (Ni, Z=28)",
              "Cobalto (Co, Z=27)"
            ],
            "answer": "Hierro (Fe, Z=26)",
            "hint": "Hasta $4s^2$ hay 20 electrones; súmale los 6 del subnivel $3d$."
          },
          {
            "id": "m4_41_5",
            "type": "mc",
            "question": "Si la configuración electrónica de un átomo neutro termina en $3p^5$, ¿qué elemento es?",
            "options": [
              "Flúor (F)",
              "Cloro (Cl)",
              "Azufre (S)",
              "Fósforo (P)"
            ],
            "answer": "Cloro (Cl)",
            "hint": "Completa los subniveles anteriores: $1s^2 2s^2 2p^6 3s^2 3p^5$ suma 17 electrones."
          }
        ]
      },
      {
        "code": "4.2",
        "title": "4.2 Configuración electrónica de un elemento neutro",
        "exercises": [
          {
            "id": "m4_42_1",
            "type": "mc",
            "question": "¿Cuál es la configuración electrónica correcta para el Nitrógeno neutro (N, Z = 7)?",
            "options": [
              "1s² 2s² 2p³",
              "1s² 2s³ 2p²",
              "1s² 2s² 2p⁵",
              "1s² 2p⁵"
            ],
            "answer": "1s² 2s² 2p³",
            "hint": "El subnivel s admite máximo 2 electrones y el p máximo 6. Distribuye 7 electrones en orden."
          },
          {
            "id": "m4_42_2",
            "type": "fill",
            "question": "Escribe la configuración electrónica completa del Sodio (Na, Z = 11) usando el formato '1s2 2s2...' (sin superíndices, separados por espacio):",
            "answer": [
              "1s2 2s2 2p6 3s1"
            ],
            "hint": "Llena 1s (2), 2s (2), 2p (6) y coloca el electrón restante en 3s."
          },
          {
            "id": "m4_42_3",
            "type": "mc",
            "question": "¿Cuál es la configuración electrónica del Fósforo neutro (P, Z = 15)?",
            "options": [
              "1s² 2s² 2p⁶ 3s² 3p³",
              "1s² 2s² 2p⁶ 3s² 3p⁵",
              "1s² 2s² 2p⁶ 3s³ 3p²",
              "1s² 2s² 2p⁶ 3d⁵"
            ],
            "answer": "1s² 2s² 2p⁶ 3s² 3p³",
            "hint": "Verifica que la suma de exponentes sea 15 y que los subniveles llenos respeten su capacidad máxima (s=2, p=6)."
          },
          {
            "id": "m4_42_4",
            "type": "fill",
            "question": "Escribe la configuración electrónica del Magnesio (Mg, Z = 12) en formato plano (ejemplo: 1s2 2s2...):",
            "answer": [
              "1s2 2s2 2p6 3s2"
            ],
            "hint": "Tiene un electrón más que el Sodio ($1s^2 2s^2 2p^6 3s^1$)."
          },
          {
            "id": "m4_42_5",
            "type": "mc",
            "question": "De acuerdo con la regla de las diagonales, ¿qué subnivel se llena inmediatamente DESPUÉS del $3p^6$?",
            "options": [
              "3d",
              "4s",
              "4p",
              "4d"
            ],
            "answer": "4s",
            "hint": "El subnivel 4s tiene ligeramente menor energía que el 3d, por lo que se llena primero (ejemplo: Potasio y Calcio)."
          }
        ]
      },
      {
        "code": "4.3",
        "title": "4.3 Reglas de Hund, Aufbau y Pauli",
        "exercises": [
          {
            "id": "m4_43_1",
            "type": "order",
            "question": "Según el Principio de Construcción de Aufbau, ordena los siguientes subniveles de MENOR a MAYOR energía (orden de llenado):",
            "items": [
              "3d",
              "3p",
              "4s",
              "2p",
              "3s"
            ],
            "answer": [
              "2p",
              "3s",
              "3p",
              "4s",
              "3d"
            ],
            "hint": "Sigue el diagrama de Moeller (regla de las diagonales): recuerda que 4s va antes que 3d."
          },
          {
            "id": "m4_43_2",
            "type": "mc",
            "question": "¿Qué establece el Principio de Exclusión de Pauli?",
            "options": [
              "En un mismo orbital caben máximo dos electrones y deben tener espines opuestos (↑↓).",
              "Los electrones llenan primero los orbitales de mayor energía.",
              "Todos los orbitales p deben llenarse con 3 electrones cada uno.",
              "Dos electrones en un orbital deben girar en el mismo sentido (↑↑)."
            ],
            "answer": "En un mismo orbital caben máximo dos electrones y deben tener espines opuestos (↑↓).",
            "hint": "Dos electrones de un mismo átomo no pueden tener sus cuatro números cuánticos iguales; si comparten orbital, sus espines (+1/2 y -1/2) son opuestos."
          },
          {
            "id": "m4_43_3",
            "type": "mc",
            "question": "Al distribuir 3 electrones en los tres orbitales degenerados del subnivel $2p$ ($2p_x, 2p_y, 2p_z$), ¿qué indica la Regla de Hund?",
            "options": [
              "Se coloca un electrón en cada orbital con el mismo espín (↑  ↑  ↑) antes de empezar a aparearlos.",
              "Se colocan dos en el primer orbital y uno en el segundo (↑↓  ↑  _).",
              "Se colocan los tres en el mismo orbital.",
              "Se dejan vacíos hasta llenar el 3s."
            ],
            "answer": "Se coloca un electrón en cada orbital con el mismo espín (↑  ↑  ↑) antes de empezar a aparearlos.",
            "hint": "Piensa en cómo se sientan los pasajeros en un autobús: primero ocupan asientos individuales antes de compartir asiento."
          },
          {
            "id": "m4_43_4",
            "type": "fill",
            "question": "El principio de ________ establece que los electrones ocupan primero los orbitales de menor energía disponibles antes de pasar a niveles superiores.",
            "answer": [
              "Aufbau",
              "aufbau",
              "construcción",
              "construccion"
            ],
            "hint": "Palabra de origen alemán que significa 'construcción'."
          },
          {
            "id": "m4_43_5",
            "type": "mc",
            "question": "¿Cuál de las siguientes representaciones viola el Principio de Exclusión de Pauli?",
            "options": [
              "[ ↑↓ ]",
              "[ ↑  ]",
              "[ ↑↑ ]",
              "[  ↓ ]"
            ],
            "answer": "[ ↑↑ ]",
            "hint": "Busca el orbital donde ambos electrones tengan exactamente el mismo espín (flechas apuntando hacia el mismo lado)."
          }
        ]
      },
      {
        "code": "4.4",
        "title": "4.4 Uso de notación de gas noble (Kernel)",
        "exercises": [
          {
            "id": "m4_44_1",
            "type": "mc",
            "question": "¿Cuál es la configuración electrónica abreviada (kernel de gas noble) del Sodio (Na, Z = 11)?",
            "options": [
              "[He] 3s¹",
              "[Ne] 3s¹",
              "[Ar] 3s¹",
              "[Ne] 2s² 2p⁶ 3s¹"
            ],
            "answer": "[Ne] 3s¹",
            "hint": "El gas noble anterior al Sodio (Z=11) es el Neón (Z=10), que representa $1s^2 2s^2 2p^6$."
          },
          {
            "id": "m4_44_2",
            "type": "fill",
            "question": "Completa el gas noble entre corchetes para la configuración del Calcio (Ca, Z = 20): [____] $4s^2$ (escribe solo el símbolo químico).",
            "answer": [
              "Ar"
            ],
            "hint": "Busca el gas noble del Periodo 3 cuyo número atómico es Z = 18."
          },
          {
            "id": "m4_44_3",
            "type": "mc",
            "question": "¿Qué configuración de kernel corresponde al Azufre (S, Z = 16)?",
            "options": [
              "[Ne] 3s² 3p⁴",
              "[He] 3s² 3p⁴",
              "[Ar] 3s² 3p⁴",
              "[Ne] 3s² 3p⁶"
            ],
            "answer": "[Ne] 3s² 3p⁴",
            "hint": "Neón aporta 10 electrones; para llegar a 16 faltan 6 electrones en el nivel 3."
          },
          {
            "id": "m4_44_4",
            "type": "mc",
            "question": "¿A qué elemento neutro corresponde la notación de gas noble $[Kr] 5s^1$?",
            "options": [
              "Potasio (K)",
              "Rubidio (Rb)",
              "Estroncio (Sr)",
              "Cesio (Cs)"
            ],
            "answer": "Rubidio (Rb)",
            "hint": "El Kriptón (Kr) tiene Z = 36. Súmale 1 electrón del subnivel $5s^1$ (Z = 37)."
          },
          {
            "id": "m4_44_5",
            "type": "order",
            "question": "Ordena los siguientes gases nobles utilizados en la notación kernel de MENOR a MAYOR número atómico:",
            "items": [
              "Argón [Ar]",
              "Helio [He]",
              "Kriptón [Kr]",
              "Neón [Ne]"
            ],
            "answer": [
              "Helio [He]",
              "Neón [Ne]",
              "Argón [Ar]",
              "Kriptón [Kr]"
            ],
            "hint": "Sus números atómicos son: He = 2, Ne = 10, Ar = 18, Kr = 36."
          }
        ]
      },
      {
        "code": "4.5",
        "title": "4.5 Diagramas de orbital",
        "exercises": [
          {
            "id": "m4_45_1",
            "type": "mc",
            "question": "¿Cuántos orbitales (cajas o líneas) tiene en total un subnivel tipo $p$?",
            "options": [
              "1",
              "3",
              "5",
              "7"
            ],
            "answer": "3",
            "hint": "Como cada orbital aloja 2 electrones y el subnivel p admite hasta 6 electrones, divide 6 entre 2."
          },
          {
            "id": "m4_45_2",
            "type": "fill",
            "question": "Un subnivel tipo $d$ admite un máximo de 10 electrones, por lo tanto está compuesto por ________ orbitales.",
            "answer": [
              "5"
            ],
            "hint": "Divide la capacidad máxima de electrones del subnivel d entre 2 electrones por orbital."
          },
          {
            "id": "m4_45_3",
            "type": "mc",
            "question": "Observa el diagrama de orbital del Oxígeno (Z = 8): 1s[↑↓] 2s[↑↓] 2p[↑↓][↑ ][↑ ]. ¿Cuántos electrones desapareados (solos) tiene?",
            "options": [
              "0",
              "1",
              "2",
              "4"
            ],
            "answer": "2",
            "hint": "Cuenta las cajas del subnivel 2p que tienen solamente una flecha."
          },
          {
            "id": "m4_45_4",
            "type": "mc",
            "question": "¿Cuál es el diagrama de orbital correcto para el subnivel $2p$ del Carbono (Z = 6, configuración $1s^2 2s^2 2p^2$)?",
            "options": [
              "2p [↑↓][  ][  ]",
              "2p [↑ ][↑ ][  ]",
              "2p [↑ ][↓ ][  ]",
              "2p [↑↓][↑↓][  ]"
            ],
            "answer": "2p [↑ ][↑ ][  ]",
            "hint": "Aplica la Regla de Hund para los 2 electrones del subnivel 2p: deben ir en orbitales separados y con espines paralelos."
          },
          {
            "id": "m4_45_5",
            "type": "fill",
            "question": "En el diagrama de orbital del Nitrógeno (Z = 7): 1s[↑↓] 2s[↑↓] 2p[↑ ][↑ ][↑ ], ¿cuántos electrones desapareados posee?",
            "answer": [
              "3"
            ],
            "hint": "Los tres orbitales 2p tienen un electrón cada uno sin pareja."
          }
        ]
      },
      {
        "code": "4.6",
        "title": "4.6 Electrones de valencia y estructuras de Lewis",
        "exercises": [
          {
            "id": "m4_46_1",
            "type": "fill",
            "question": "En la estructura de puntos de Lewis del átomo neutro de Carbono (C, Grupo 14), ¿cuántos puntos deben dibujarse alrededor del símbolo?",
            "answer": [
              "4"
            ],
            "hint": "Los puntos en la estructura de Lewis representan los electrones de valencia del elemento."
          },
          {
            "id": "m4_46_2",
            "type": "mc",
            "question": "¿Cuántos pares de electrones solitarios (no enlazantes) y cuántos electrones desapareados tiene la estructura de Lewis del Cloro (Cl, Grupo 17)?",
            "options": [
              "3 pares solitarios y 1 electrón desapareado (total 7 puntos)",
              "2 pares solitarios y 2 electrones desapareados (total 6 puntos)",
              "4 pares solitarios (total 8 puntos)",
              "1 par solitario y 3 electrones desapareados"
            ],
            "answer": "3 pares solitarios y 1 electrón desapareado (total 7 puntos)",
            "hint": "El Cloro tiene 7 electrones de valencia: se colocan primero 4 individuales alrededor del símbolo y luego se aparean 3 de ellos."
          },
          {
            "id": "m4_46_3",
            "type": "mc",
            "question": "¿Cuál de estos elementos se representa en su estructura de Lewis con exactamente 2 puntos (electrones de valencia)?",
            "options": [
              "Magnesio (Mg)",
              "Oxígeno (O)",
              "Boro (B)",
              "Neón (Ne)"
            ],
            "answer": "Magnesio (Mg)",
            "hint": "Busca el elemento que pertenece al Grupo 2 (IIA) de la tabla periódica."
          },
          {
            "id": "m4_46_4",
            "type": "fill",
            "question": "En la molécula de agua ($H_2O$), el átomo central de Oxígeno forma 2 enlaces simples con los hidrógenos y conserva ________ pares de electrones libres (no compartidos).",
            "answer": [
              "2"
            ],
            "hint": "El oxígeno tiene 6 electrones de valencia; usa 2 para enlazarse con los hidrógenos y le sobran 4 electrones libres (2 pares)."
          },
          {
            "id": "m4_46_5",
            "type": "mc",
            "question": "¿Qué representan los puntos o cruces que se dibujan alrededor del símbolo químico en una estructura de Lewis?",
            "options": [
              "Los electrones de valencia (capa más externa).",
              "Todos los protones del núcleo.",
              "Los electrones internos del kernel.",
              "Los neutrones del isótopo."
            ],
            "answer": "Los electrones de valencia (capa más externa).",
            "hint": "Son únicamente los electrones que participan en la formación de enlaces químicos."
          }
        ]
      }
    ]
  },
  {
    "id": "mod5",
    "file": "tema5.html",
    "title": "Tema 5: Enlace Químico",
    "shortTitle": "5. Enlace Químico",
    "description": "Características, propiedades y formación de enlaces iónicos y covalentes.",
    "subtopics": [
      {
        "code": "5.1",
        "title": "5.1 Enlace iónico (características y ejemplos de elementos que lo producen)",
        "exercises": [
          {
            "id": "m5_51_1",
            "type": "mc",
            "question": "¿Entre qué tipos de elementos se forma típicamente un enlace iónico?",
            "options": [
              "Entre un metal (baja electronegatividad) y un no metal (alta electronegatividad).",
              "Entre dos gases nobles.",
              "Entre dos átomos de hidrógeno idénticos.",
              "Únicamente entre metales de transición."
            ],
            "answer": "Entre un metal (baja electronegatividad) y un no metal (alta electronegatividad).",
            "hint": "Se requiere que un átomo ceda electrones fácilmente y otro los atraiga con mucha fuerza."
          },
          {
            "id": "m5_51_2",
            "type": "fill",
            "question": "En un enlace iónico ocurre una ________ completa de electrones desde el átomo metálico hacia el átomo no metálico (escribe una palabra).",
            "answer": [
              "transferencia",
              "cesión",
              "cesion"
            ],
            "hint": "A diferencia del enlace covalente donde se comparten, aquí un átomo le entrega electrones al otro (comienza con 't')."
          },
          {
            "id": "m5_51_3",
            "type": "mc",
            "question": "¿Cuál de los siguientes compuestos presenta un enlace iónico?",
            "options": [
              "Cloruro de sodio (NaCl)",
              "Agua (H₂O)",
              "Dióxido de carbono (CO₂)",
              "Metano (CH₄)"
            ],
            "answer": "Cloruro de sodio (NaCl)",
            "hint": "Identifica la fórmula que combina un metal del Grupo 1 con un no metal del Grupo 17."
          },
          {
            "id": "m5_51_4",
            "type": "mc",
            "question": "¿Cuál es una propiedad física característica de los compuestos iónicos?",
            "options": [
              "Son sólidos cristalinos con altos puntos de fusión y conducen la electricidad disueltos en agua o fundidos.",
              "Son gases a temperatura ambiente con muy bajo punto de ebullición.",
              "Conducen la electricidad en estado sólido pero no en solución acuosa.",
              "Son blandos y insolubles en agua."
            ],
            "answer": "Son sólidos cristalinos con altos puntos de fusión y conducen la electricidad disueltos en agua o fundidos.",
            "hint": "Piensa en la sal de mesa (NaCl): forma cristales duros, requiere más de 800 °C para fundirse y el agua salada conduce electricidad."
          },
          {
            "id": "m5_51_5",
            "type": "order",
            "question": "Ordena los pasos de la formación del enlace iónico en el Fluoruro de Litio (LiF):",
            "items": [
              "Atracción electrostática entre el catión Li⁺ y el anión F⁻ formando una red cristalina.",
              "El Litio (metal) cede su único electrón de valencia al Flúor (no metal).",
              "El Litio se convierte en catión (Li⁺) y el Flúor en anión (F⁻).",
              "Aproximación de un átomo neutro de Litio (1 e⁻ de valencia) y uno de Flúor (7 e⁻ de valencia)."
            ],
            "answer": [
              "Aproximación de un átomo neutro de Litio (1 e⁻ de valencia) y uno de Flúor (7 e⁻ de valencia).",
              "El Litio (metal) cede su único electrón de valencia al Flúor (no metal).",
              "El Litio se convierte en catión (Li⁺) y el Flúor en anión (F⁻).",
              "Atracción electrostática entre el catión Li⁺ y el anión F⁻ formando una red cristalina."
            ],
            "hint": "Sigue la secuencia causal: átomos neutros -> transferencia de electrón -> formación de iones -> atracción eléctrica."
          }
        ]
      },
      {
        "code": "5.2",
        "title": "5.2 Enlace covalente (características y ejemplos de elementos que lo producen)",
        "exercises": [
          {
            "id": "m5_52_1",
            "type": "mc",
            "question": "¿Cómo se forma un enlace covalente?",
            "options": [
              "Mediante la compartición de uno o más pares de electrones entre átomos no metálicos.",
              "Por la transferencia total de protones entre metales.",
              "Por la atracción entre un catión metálico y un anión halógeno.",
              "Por la pérdida de electrones de los gases nobles."
            ],
            "answer": "Mediante la compartición de uno o más pares de electrones entre átomos no metálicos.",
            "hint": "El prefijo 'co-' indica cooperación o acción conjunta sobre los electrones de valencia."
          },
          {
            "id": "m5_52_2",
            "type": "mc",
            "question": "¿Cuál de las siguientes sustancias está unida mediante enlaces covalentes?",
            "options": [
              "Óxido de magnesio (MgO)",
              "Dióxido de carbono (CO₂)",
              "Fluoruro de calcio (CaF₂)",
              "Bromuro de potasio (KBr)"
            ],
            "answer": "Dióxido de carbono (CO₂)",
            "hint": "Busca la molécula formada exclusivamente por elementos no metálicos (Carbono y Oxígeno)."
          },
          {
            "id": "m5_52_3",
            "type": "fill",
            "question": "Cuando dos átomos comparten dos pares de electrones (4 electrones en total), como ocurre en el $O_2$, se forma un enlace covalente ________.",
            "answer": [
              "doble"
            ],
            "hint": "Un par compartido es simple; dos pares compartidos forman un enlace..."
          },
          {
            "id": "m5_52_4",
            "type": "mc",
            "question": "¿Qué diferencia existe entre un enlace covalente NO POLAR y uno POLAR?",
            "options": [
              "En el no polar los electrones se comparten equitativamente (misma electronegatividad); en el polar se atraen más hacia el átomo más electronegativo.",
              "El no polar ocurre entre metales y el polar entre gases nobles.",
              "El enlace polar transfiere electrones y el no polar no.",
              "No existe ninguna diferencia entre ambos."
            ],
            "answer": "En el no polar los electrones se comparten equitativamente (misma electronegatividad); en el polar se atraen más hacia el átomo más electronegativo.",
            "hint": "Compara $Cl_2$ (dos átomos idénticos) con $HCl$ (el cloro tira más fuerte de los electrones que el hidrógeno)."
          },
          {
            "id": "m5_52_5",
            "type": "order",
            "question": "Ordena los siguientes enlaces covalentes de MENOR a MAYOR cantidad de electrones compartidos entre los dos átomos:",
            "items": [
              "Enlace triple (N≡N)",
              "Enlace simple (H-H)",
              "Enlace doble (O=O)"
            ],
            "answer": [
              "Enlace simple (H-H)",
              "Enlace doble (O=O)",
              "Enlace triple (N≡N)"
            ],
            "hint": "Cada raya o enlace representa 1 par (2 electrones): simple = 2 e⁻, doble = 4 e⁻, triple = 6 e⁻."
          }
        ]
      }
    ]
  }
];

const STORAGE_KEY = 'prepapractica_quimica1_progress';

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveSolved(exerciseId) {
  const prog = getProgress();
  prog[exerciseId] = true;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
}

function resetAllProgress() {
  if (confirm('¿Estás seguro de que deseas reiniciar todo tu progreso guardado en PrepaPráctica?')) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('prepapractica_comporg_solved');
    localStorage.removeItem('prepapractica_balanceo_solved');
    localStorage.removeItem('prepapractica_estequiometria_solved');
    location.reload();
  }
}

function getModuleStats(modObj) {
  const prog = getProgress();
  let total = 0;
  let solved = 0;
  modObj.subtopics.forEach(st => {
    st.exercises.forEach(ex => {
      total++;
      if (prog[ex.id]) solved++;
    });
  });
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
  return { total, solved, pct };
}

function normalizeStr(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

function renderNavbar(activeFile) {
  const navItems = [
    { file: 'index.html', label: 'Inicio y Progreso' },
    { file: 'tema1.html', label: '1. Modelos Atómicos' },
    { file: 'tema2.html', label: '2. Estructura Atómica' },
    { file: 'tema3.html', label: '3. Tabla Periódica' },
    { file: 'tema4.html', label: '4. Electrones' },
    { file: 'tema5.html', label: '5. Enlace Químico' },
    { file: 'compuestos_organicos.html', label: '6. Orgánica' },
    { file: 'clasificacion_compuestos.html', label: '7. Clasificación' },
    { file: 'nomenclatura_inorganica.html', label: '8. Nomenclatura' },
    { file: 'balanceo_ecuaciones.html', label: '9. Balanceo' },
    { file: 'estequiometria.html', label: '10. Estequiometría' },
    { file: 'examen.html', label: 'Examen', isExam: true }
  ];
  const linksHtml = navItems.map(item => {
    const cls = [
      item.file === activeFile ? 'active' : '',
      item.isExam ? 'exam-link' : ''
    ].filter(Boolean).join(' ');
    return `<a href="${item.file}" class="${cls}">${item.label}</a>`;
  }).join('');

  return `
    <header>
      <div class="nav-container">
        <a href="index.html" class="brand">
          ⚛️ PrepaPráctica <span class="badge">Química I</span>
        </a>
        <nav class="nav-links">${linksHtml}</nav>
      </div>
    </header>
  `;
}

function renderPeriodicReference() {
  return `
    <div class="ref-bar no-print">
      <div>
        <strong>🧪 Herramienta de Apoyo:</strong> Consulta números atómicos (Z), grupos y familias frecuentes sin revelar respuestas.
      </div>
      <button class="btn btn-outline" onclick="toggleRefPanel()">Mostrar / Ocultar Tabla de Referencia</button>
    </div>
    <div id="ref-panel" class="ref-panel no-print">
      <table class="ref-table">
        <thead>
          <tr>
            <th>Elemento</th><th>Símbolo</th><th>Z (Protones)</th><th>Periodo</th><th>Grupo (IUPAC / Trad.)</th><th>Familia / Clase</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Hidrógeno</td><td>H</td><td>1</td><td>1</td><td>1 (IA)</td><td>No metal</td></tr>
          <tr><td>Helio</td><td>He</td><td>2</td><td>1</td><td>18 (VIIIA)</td><td>Gas noble</td></tr>
          <tr><td>Litio</td><td>Li</td><td>3</td><td>2</td><td>1 (IA)</td><td>Metal alcalino</td></tr>
          <tr><td>Berilio</td><td>Be</td><td>4</td><td>2</td><td>2 (IIA)</td><td>Metal alcalinotérreo</td></tr>
          <tr><td>Boro</td><td>B</td><td>5</td><td>2</td><td>13 (IIIA)</td><td>Metaloide</td></tr>
          <tr><td>Carbono</td><td>C</td><td>6</td><td>2</td><td>14 (IVA)</td><td>No metal</td></tr>
          <tr><td>Nitrógeno</td><td>N</td><td>7</td><td>2</td><td>15 (VA)</td><td>No metal</td></tr>
          <tr><td>Oxígeno</td><td>O</td><td>8</td><td>2</td><td>16 (VIA)</td><td>No metal</td></tr>
          <tr><td>Flúor</td><td>F</td><td>9</td><td>2</td><td>17 (VIIA)</td><td>Halógeno (No metal)</td></tr>
          <tr><td>Neón</td><td>Ne</td><td>10</td><td>2</td><td>18 (VIIIA)</td><td>Gas noble</td></tr>
          <tr><td>Sodio</td><td>Na</td><td>11</td><td>3</td><td>1 (IA)</td><td>Metal alcalino</td></tr>
          <tr><td>Magnesio</td><td>Mg</td><td>12</td><td>3</td><td>2 (IIA)</td><td>Metal alcalinotérreo</td></tr>
          <tr><td>Aluminio</td><td>Al</td><td>13</td><td>3</td><td>13 (IIIA)</td><td>Metal</td></tr>
          <tr><td>Silicio</td><td>Si</td><td>14</td><td>3</td><td>14 (IVA)</td><td>Metaloide</td></tr>
          <tr><td>Fósforo</td><td>P</td><td>15</td><td>3</td><td>15 (VA)</td><td>No metal</td></tr>
          <tr><td>Azufre</td><td>S</td><td>16</td><td>3</td><td>16 (VIA)</td><td>No metal</td></tr>
          <tr><td>Cloro</td><td>Cl</td><td>17</td><td>3</td><td>17 (VIIA)</td><td>Halógeno (No metal)</td></tr>
          <tr><td>Argón</td><td>Ar</td><td>18</td><td>3</td><td>18 (VIIIA)</td><td>Gas noble</td></tr>
          <tr><td>Potasio</td><td>K</td><td>19</td><td>4</td><td>1 (IA)</td><td>Metal alcalino</td></tr>
          <tr><td>Calcio</td><td>Ca</td><td>20</td><td>4</td><td>2 (IIA)</td><td>Metal alcalinotérreo</td></tr>
          <tr><td>Hierro</td><td>Fe</td><td>26</td><td>4</td><td>8 (VIIIB)</td><td>Metal de transición</td></tr>
          <tr><td>Cobalto</td><td>Co</td><td>27</td><td>4</td><td>9 (VIIIB)</td><td>Metal de transición</td></tr>
          <tr><td>Germanio</td><td>Ge</td><td>32</td><td>4</td><td>14 (IVA)</td><td>Metaloide</td></tr>
          <tr><td>Bromo</td><td>Br</td><td>35</td><td>4</td><td>17 (VIIA)</td><td>Halógeno (No metal)</td></tr>
          <tr><td>Kriptón</td><td>Kr</td><td>36</td><td>4</td><td>18 (VIIIA)</td><td>Gas noble</td></tr>
          <tr><td>Rubidio</td><td>Rb</td><td>37</td><td>5</td><td>1 (IA)</td><td>Metal alcalino</td></tr>
          <tr><td>Yodo</td><td>I</td><td>53</td><td>5</td><td>17 (VIIA)</td><td>Halógeno (No metal)</td></tr>
          <tr><td>Cesio</td><td>Cs</td><td>55</td><td>6</td><td>1 (IA)</td><td>Metal alcalino</td></tr>
          <tr><td>Uranio</td><td>U</td><td>92</td><td>7</td><td>Actínido</td><td>Metal (Actínido)</td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function toggleRefPanel() {
  const p = document.getElementById('ref-panel');
  if (p) p.style.display = p.style.display === 'block' ? 'none' : 'block';
}

function formatChemText(str) {
  return str.replace(/\$([^$]+)\$/g, (_, expr) => {
    return expr
      .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
      .replace(/\^([0-9+-]+)/g, '<sup>$1</sup>')
      .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
      .replace(/_([0-9]+)/g, '<sub>$1</sub>')
      .replace(/\\text\{([^}]+)\}/g, '$1');
  });
}

function initModulePage(moduleId) {
  const mod = MODULES_DATA.find(m => m.id === moduleId);
  if (!mod) return;

  document.getElementById('header-mount').innerHTML = renderNavbar(mod.file);
  document.getElementById('ref-mount').innerHTML = renderPeriodicReference();
  document.getElementById('mod-title').textContent = mod.title;
  document.getElementById('mod-desc').textContent = mod.description;

  const pillContainer = document.getElementById('subtopic-pills');
  const contentContainer = document.getElementById('subtopics-container');
  const prog = getProgress();

  // Filter pills
  let pillsHtml = `<button class="subtopic-pill active" onclick="filterSubtopic('all', this)">Todos los subtemas (${mod.subtopics.length})</button>`;
  mod.subtopics.forEach(st => {
    pillsHtml += `<button class="subtopic-pill" onclick="filterSubtopic('${st.code}', this)">${st.code}</button>`;
  });
  pillContainer.innerHTML = pillsHtml;

  // Render subtopics and exercises
  let html = '';
  mod.subtopics.forEach(st => {
    html += `<section class="subtopic-block" data-subtopic="${st.code}">
      <div class="subtopic-header">
        <h2>${st.title}</h2>
        <span style="font-size:0.85rem; color:var(--muted); font-weight:600;">5 ejercicios interactivos</span>
      </div>`;

    st.exercises.forEach((ex, idx) => {
      const isSolved = !!prog[ex.id];
      const typeLabel = ex.type === 'mc' ? 'Opción Múltiple' : (ex.type === 'fill' ? 'Completar' : 'Ordenar');
      html += `<div class="exercise-card ${isSolved ? 'solved' : ''}" id="card-${ex.id}">
        <span class="exercise-type-tag">${typeLabel} • Ejercicio ${idx + 1}</span>
        <div class="exercise-q">${formatChemText(ex.question)}</div>`;

      if (ex.type === 'mc') {
        html += `<div class="mc-options">`;
        ex.options.forEach((opt, oIdx) => {
          html += `<label class="mc-option">
            <input type="radio" name="opt-${ex.id}" value="${opt.replace(/"/g, '&quot;')}">
            <span>${formatChemText(opt)}</span>
          </label>`;
        });
        html += `</div>`;
      } else if (ex.type === 'fill') {
        html += `<input type="text" class="fill-input" id="input-${ex.id}" placeholder="Escribe tu respuesta aquí..." autocomplete="off">`;
      } else if (ex.type === 'order') {
        html += `<ul class="order-list" id="list-${ex.id}">`;
        ex.items.forEach((item, iIdx) => {
          html += `<li class="order-item" draggable="true" data-value="${item.replace(/"/g, '&quot;')}">
            <span>${formatChemText(item)}</span>
            <div class="order-controls">
              <button type="button" class="order-btn" title="Subir" onclick="moveOrderItem(this, -1)">▲</button>
              <button type="button" class="order-btn" title="Bajar" onclick="moveOrderItem(this, 1)">▼</button>
            </div>
          </li>`;
        });
        html += `</ul>`;
      }

      html += `
        <div class="exercise-actions">
          <button type="button" class="btn btn-primary" onclick="checkExercise('${moduleId}', '${st.code}', '${ex.id}')">Verificar respuesta</button>
          <button type="button" class="btn btn-hint" onclick="toggleHint('${ex.id}')">💡 Ver pista</button>
        </div>
        <div class="hint-box" id="hint-${ex.id}"><strong>Pista:</strong> ${formatChemText(ex.hint)}</div>
        <div class="feedback-box" id="fb-${ex.id}"></div>
      </div>`;
    });

    html += `</section>`;
  });

  contentContainer.innerHTML = html;
  enableDragAndDrop();
  updateModuleBanner(mod);
}

function updateModuleBanner(mod) {
  const stats = getModuleStats(mod);
  const el = document.getElementById('mod-progress-text');
  const bar = document.getElementById('mod-progress-bar');
  if (el) el.textContent = `${stats.solved} de ${stats.total} ejercicios completados (${stats.pct}%)`;
  if (bar) bar.style.width = `${stats.pct}%`;
}

function filterSubtopic(code, btn) {
  document.querySelectorAll('.subtopic-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.subtopic-block').forEach(sec => {
    if (code === 'all' || sec.dataset.subtopic === code) {
      sec.style.display = 'block';
    } else {
      sec.style.display = 'none';
    }
  });
}

function toggleHint(exId) {
  const h = document.getElementById('hint-' + exId);
  if (h) h.style.display = h.style.display === 'block' ? 'none' : 'block';
}

function moveOrderItem(btn, dir) {
  const li = btn.closest('.order-item');
  const ul = li.parentElement;
  if (dir === -1 && li.previousElementSibling) {
    ul.insertBefore(li, li.previousElementSibling);
  } else if (dir === 1 && li.nextElementSibling) {
    ul.insertBefore(li.nextElementSibling, li);
  }
}

function enableDragAndDrop() {
  document.querySelectorAll('.order-list').forEach(list => {
    let draggedItem = null;
    list.querySelectorAll('.order-item').forEach(item => {
      item.addEventListener('dragstart', () => {
        draggedItem = item;
        item.style.opacity = '0.5';
      });
      item.addEventListener('dragend', () => {
        draggedItem = null;
        item.style.opacity = '1';
      });
      item.addEventListener('dragover', e => e.preventDefault());
      item.addEventListener('drop', e => {
        e.preventDefault();
        if (draggedItem && draggedItem !== item) {
          const items = Array.from(list.children);
          const draggedIdx = items.indexOf(draggedItem);
          const targetIdx = items.indexOf(item);
          if (draggedIdx < targetIdx) {
            list.insertBefore(draggedItem, item.nextSibling);
          } else {
            list.insertBefore(draggedItem, item);
          }
        }
      });
    });
  });
}

function checkExercise(moduleId, subCode, exId) {
  const mod = MODULES_DATA.find(m => m.id === moduleId);
  const st = mod.subtopics.find(s => s.code === subCode);
  const ex = st.exercises.find(e => e.id === exId);
  const fb = document.getElementById('fb-' + exId);
  const card = document.getElementById('card-' + exId);

  let isCorrect = false;
  let hasInput = true;

  if (ex.type === 'mc') {
    const selected = document.querySelector(`input[name="opt-${exId}"]:checked`);
    if (!selected) {
      hasInput = false;
    } else {
      isCorrect = selected.value === ex.answer;
    }
  } else if (ex.type === 'fill') {
    const val = document.getElementById('input-' + exId).value;
    if (!val.trim()) {
      hasInput = false;
    } else {
      const normUser = normalizeStr(val);
      isCorrect = ex.answer.some(ans => normalizeStr(ans) === normUser);
    }
  } else if (ex.type === 'order') {
    const items = Array.from(document.querySelectorAll(`#list-${exId} .order-item`)).map(li => li.dataset.value);
    isCorrect = items.length === ex.answer.length && items.every((v, i) => v === ex.answer[i]);
  }

  if (!hasInput) {
    fb.className = 'feedback-box error';
    fb.innerHTML = '⚠️ Por favor selecciona o escribe una respuesta antes de verificar.';
    return;
  }

  // Note: Per pedagogical rule in practice mode, NEVER reveal the direct answer when incorrect!
  if (isCorrect) {
    fb.className = 'feedback-box success';
    fb.innerHTML = '✅ <strong>¡Excelente trabajo!</strong> Tu respuesta es correcta. Progreso registrado.';
    card.classList.add('solved');
    saveSolved(exId);
    updateModuleBanner(mod);
  } else {
    fb.className = 'feedback-box error';
    fb.innerHTML = '❌ <strong>Aún no es correcto.</strong> Revisa tu procedimiento, consulta la pista o apóyate en la tabla de referencia e inténtalo de nuevo.';
  }
}
