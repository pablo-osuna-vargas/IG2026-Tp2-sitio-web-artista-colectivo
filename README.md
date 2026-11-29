INFORMATICA GENERAL
CAT.: DRELICHMAN
2026

"XUL SOLAR"

Integrantes:
Pablo Osuna Vargas
Joel Ledezma
Ángel León Cabral





==========================================================

PANAJEDREZ \[v1.0] 1ra parte - funcionalidad e interacción

==========================================================



\## CONCEPTO

Panajedrez es una obra generativa interactiva inspirada en los sistemas simbólicos de Xul Solar. La obra propone un espacio de composición donde lenguaje, sonido, imagen y poesía emergen de la interacción del usuario. La estructura conceptual se organiza alrededor del número 12, presente en múltiples sistemas de correspondencias: signos, sonidos, colores, tiempos y relaciones simbólicas. El número 13 representa la síntesis: el silencio, el blanco y el momento de revelación de la obra.



\## PROPUESTA

El usuario construye una composición mediante la combinación de consonantes y grupos vocálicos (ficha + casilla). Cada combinación (emisión) genera unidades lingüísticas que participan simultáneamente en la construcción de: una estructura verbal, una melodía, una constelación visual, un poema. El juego no busca competir, sino habilitar un proceso de exploración y composición. La obra surge de las decisiones del usuario. No existe una solución predefinida.



\## PAUSA

Las respiraciones y divisiones entre signos forman parte de la estructura de la obra.

El 13 representa el acto de detener la composición y revelar la obra completa.



\## INTERACTIVIDAD

Componer: Crear nuevas unidades mediante la combinación de consonantes y grupos vocálicos (emisión).

Respirar: Cerrar un signo y establecer una pausa dentro de la composición.

Exponer: Acceder al estado 13 para revelar el resultado final de la obra.



\## MEJORAS

Implementación de visores para monitoreo y cambios de estado

\---------------------------------------------------------------------------



========================

PANAJEDREZ \[v1.3]

========================

\## ESTADO

Aunque el proyecto surge como una aproximación lúdica a la Panlengua de Xul Solar trabajando en una simplificación de su juego, actualmente evoluciona hacia una interfaz de composición estética donde signos, espacio, sonido y color forman parte de una misma experiencia de creación asistida por software.



\## PROTO-TABLERO

La obra adquiere una dimensión espacial. Las emisiones dejan de existir únicamente como lenguaje y comienzan a ocupar lugares dentro de un territorio compositivo. Las vocales dejan de funcionar como datos seleccionables y se transforman en espacios habitables dentro del tablero.

La v1.3 representa el tablero mediante un array. El tablero visual y el tablero lógico son estructuras distintas. El tablero lógico almacena el estado de ocupación de cada posición. Cada elemento del array representa una casilla.



\## PROPUESTA

Las consonantes serían fichas. Las vocales casillas. Cada emisión surge cuando el usuario selecciona una consonante y luego ocupa una casilla del proto-tablero. Ejemplo: M + AA → MAA



\## VOCALES y CONSONANTES

Las vocales ya no están en un formulario, forman parte del espacio compositivo. Consonantes -ficha (en proceso)- que ocupa una casilla del tablero.



\## EMISIÓN

Cada emisión es una posición del tablero donde fue creada. Forma parte de la identidad de la emisión.



\## INTERACTIVIDAD

Seleccionar consonante → Ocupar casilla vocal → Generar emisión → Agregar emisión al signo actual → Respirar (Cerrar signo) → Continuar componiendo → 13 · Exponer obra → Contemplar



\## REPASO TÉCNICO

Objetos con propiedades, relación datos- tablero visual



\## RESULTADO

Ahora cada emisión posee: identidad lingüística (sílaba), identidad espacial (posición), quedando preparada para futuras propiedades: sonido, color, constelación, poema. Sin modificar la arquitectura del juego



\-------------------------------------------------------------------------------

=============================

PANAJEDREZ \[v1.5]

=============================

\## OBJETIVO

Introducir las relaciones entre nodos. Incorporar el esqueleto lógico de una constelación.



\## MEJORA INTRODUCIDA

La obra deja de representarse únicamente como un conjunto de nodos activos. Ahora registra las conexiones generadas durante el proceso de composición.



\## CONCEPTOS ESTRUCTURALES

Emisión: Consonante + Vocal  + Nodo

Signo: 1 o más emisiones

Obra: 1 o más signos



\## NODO y CONEXIÓN

Cada emisión activa un nodo. Los nodos constituyen los puntos de una constelación. Una conexión vincula dos nodos consecutivos \[1,7]



\## CONSTELACIÓN LÓGICA

Formada por el conjunto de conexiones acumuladas durante la composición. Todavía no existe una representación gráfica de esas conexiones. Recorrido es continuo. La obra registra posiciones y vínculos entre posiciones.



\## IMPLEMENTACIÓN

Cada conexión se almacena en un array como: \[origen,destino]. Nodos activos, conexiones, recorrido, estructura constelación. Todavía no permite visualizar: geometría, trayectoria gráfica, sonido, color



\## Próxima mejora

Transformar la constelación lógica en una constelación visual. Pasar de los datos al gráfico, iniciando el primer acercamiento visual al universo simbólico y estético de Xul Solar.



\-------------------------------------------------------------------------------

==============================

PANAJEDREZ \[v1.7]

==============================

\## TRAZADO

Transformar las conexiones lógicas en trayectorias visibles dentro de la Rueda Constelar. La interacción produce un dibujo estructural de su propio recorrido. La constelación comienza a revelarse como trazado.



\## MEJORA TÉCNICA

Incorporación de un lienzo SVG permanente dentro de la Rueda Constelar.

Separación de capas: Nodos = activaciones, SVG = conexiones

Creación dinámica de elementos SVG (lineas) desde JavaScript.

Conversión automática de conexiones lógicas (origen-destino) en líneas visuales.



\## ESTADO

Emisión → activa nodos

Conexión → genera trayectorias

Constelación → comienza a materializarse visualmente



\## PRÓXIMA MEJORA

Simplificar la interfaz y centrar la experiencia



\----------------------------------------------------------------------------------

====================================

PANAJEDREZ \[SÍNTESIS 1RA PARTE]

====================================

\## v1.0 · Composición

Nace el ciclo fundamental de escritura mediante emisiones, signos y obra.



\## v1.1 · Signos

Las emisiones se agrupan y aparece la obra como secuencia organizada de signos.



\## v1.2 · Emisiones

Las emisiones se convierten en objetos capaces de incorporar propiedades futuras.



\##v1.3 · Proto-tablero

Las consonantes pasan a ser fichas y las vocales territorio, introduciendo la dimensión espacial.



\## v1.4 · Nodos Activos

Cada emisión deja una huella visual mediante la activación de nodos.



\## v1.5 · Constelación Lógica

Los nodos comienzan a relacionarse y surge el recorrido de la obra como estructura conexa.



\##v1.6 · Rueda Constelar

Escritura y contemplación se separan mediante una geografía circular autónoma de doce nodos.



\## v1.7 · Trazado Constelar

Las conexiones lógicas se transforman en líneas visibles y la obra comienza a dibujar su propia constelación.



\## PRÓXIMA MEJORA (2da parte CSS y responsive)

Simplificación y reorganización de layout.



\------------------------------------------------------------------------------------

====================================

PANAJEDREZ \[v2.0] · Revelación de la Obra

====================================

Desde una herramienta de escritura experimental hacia una experiencia de contemplación, la v2.0 reorganiza la experiencia completa para revelar la obra



\## Innovaciones conceptuales

La constelación pasa a ser un momento de revelación. El usuario primero escribe y después revela. Cierre más fuerte: al activar el 13 desaparecen los tableros y permanece el poema junto a su constelación.



\## Innovaciones técnicas

Ocultamiento y revelación de interface dinámica del DOM. La Constelación permanece oculta durante la composición mediante CSS y sólo se muestra al finalizar

Integración de lienzo SVG con el sistema de conexiones. Relación lógica con su representación gráfica

Incorporación de reinicio ("Recrear Cosmos") para restaurar el estado inicial del sistema



MEJORAS PENDIENTES:

Drag \& drop de fichas

completar total de fichas

completar tablero total de vocales

implementar librería de sonido tone.js



\---------------------------------------------------------------------------------

======================================

Panajedrez v2.1 (Evolución a Matriz 12×12)

======================================

\## Cambios en la Interacción del Usuario

Matriz 12×12: tablero de 144 casillas

Múltiples Emisiones por Signo

Visibilidad Dinámica de la Constelación al presionar "Revelar obra"



\## Cambios Funcionales

\# Centralidad del Objeto emision. La función colocarEmision() se mantiene como el núcleo generador de datos de toda la obra



\# Mapeo de Ejes

Eje Y (Signos 1 al 12): La posición del nodo se calcula como posicionNodo = fila + 1. Al registrarse en nodosObra, alimenta de forma limpia a crearRuedaConstelar()

Eje X (Sonidos 1 al 12): La columna determina la vocal (vocales\[col]) y prepara el sistema para la asignación de los 12 sonidos de la octava.



\# indiceGlobal

Para gestionar el estado individual de las 144 celdas dentro del arreglo unidimensional tablero, se implementó el cálculo de posición lineal: indiceGlobal = (fila X12) + col



\# Optimización del Renderizado SVG

En la función crearConexion(), se incorporó la condición: if (origen !== destino) Esto impide que el lienzo SVG dibuje líneas entre un nodo y sí mismo cuando el usuario selecciona emisiones consecutivas en la misma fila



\--------------------------------------------------------------------------------

==============================

Panajedrez v2.3

==============================

\### Fichas consonánticas. Las consonantes dejan de seleccionarse mediante un menú y pasan a representarse como fichas visibles generadas dinámicamente dentro del tablero.



\## Drag \& Drop. Se incorpora arrastre y soltado nativo mediante eventos HTML5, permitiendo construir emisiones arrastrando fichas consonánticas sobre las casillas.



\## Tablero 12×12. El espacio de escritura se expande a una matriz de 144 casillas organizada por ejes zodiacales (vertical) y sonoros (horizontal).



\## Coordenadas zodiacal-sonoras. Las filas corresponden a los doce signos zodiacales y las columnas a los doce valores sonoros, preparando futuras implementaciones musicales.



\## Revelación de la obra. La contemplación final reúne en una misma vista la constelación generada, el poema construido y el botón de reinicio “Recrear Cosmos”.



\## Síntesis de versión. Panajedrez ha evolucionado desde la generación simple de emisiones (consonante + vocal) hacia un sistema capaz de producir signos, poemas y constelaciones a partir de una única estructura de datos: la emisión. La versión 2.3 implementa interacción mediante fichas, amplía el tablero y establece una instancia de contemplación donde lenguaje, espacio y relaciones constelares aparecen integrados en la obra



\---------------------------------------------------------------------------------

===================================

Panajedrez-v2.4

===================================

\### SINTESIS:

\# Audio nativo Web Audio API con 12 frecuencias + envolvente Attack/Decay

\# Secuencia sonora: Reproducción de la constelación sonora con temporizadores

\# Layout optimizado: Distribución responsive del panel y de Constelación SVG.



\## Motor de Audio Nativo (Web Audio API)

\# Generación de sonido en tiempo real utilizando Web Audio API nativa (`AudioContext`). Generación de tonos puros con osciladores y envolventes de volumen dinámicas



\## Mapeo de Frecuencias (Octava Temperada)

\# Array de 12 frecuencias (Hz) de la octava temperada (C4 a B4). mapeo con array `sonidos` (12 columnas del tablero)



\# function emitirSonido(sonidoFrecuencia, duracion); 



\## Estructura de Datos Extendida (`emision`)

El objeto “emision” sigue siendo la fuente de datos para silaba, posición, sonido y color



\## Secuenciador de Constelación Final (revelar obra)

\# Al cliquear "Revelar obra", se ejecuta reproducirMelodiaObra(), reproduce la melodía compuesta por la totalidad de emisiones del poema.



\## Recorrido de la Matriz `obra`

El array `obra` es bidimensional (array de ´signos¨ = cada signo es un array de ¨emisiones¨) La función utiliza dos for anidados para reducir la estructura en una lista única:

El for externo `i` recorre los signos cerrados. En el for interno `j` extrae cada emisión de cada signo.



\## Temporizadores (`setInterval` y `reproductorInterval`)

\# `setInterval()` para ejecutar la reproducción de cada nota con intervalos constantes

\# `reproductorInterval` para gestionar activación del temporizador.

\# Limpieza de intervalos: Al finalizar la lista de emisiones, o al cliquear `Recrear Cosmos`, se ejecuta `clearInterval(reproductorInterval)` y se restablece la variable a `null`. Para prevenir reproducciones residuales en segundo plano.



\## Optimizaciones (Bootstrap Flexbox)

\# Desalineaciones de obra y de tablero corregidas

--------------------------------------------------------------------------------------------
====================================================
panajedrez- v2.6 - Implementación Responsive
====================================================
### Constelación
# Coordenadas absolutas en píxeles hacia coordenadas relativas (%) sobre el contenedor de la rueda. Esta modificación permitió conservar la disposición zodiacal de los doce nodos en resoluciones móviles y de escritorio sin alterar la lógica de generación de signos, conexiones u obra.

# La adaptación responsive requirió revisar elSVG de conexiones, haciendo que líneas y nodos compartieran el mismo sistema de coordenadas relativas. Los nodos fueron recentrados respecto a su posición geométrica para que las conexiones vuelvan a unirse correctamente a cada vértice de la constelación independientemente del tamaño de pantalla con nodo.style.transform = "translate(-50%, -50%)";

# Queda terminar de estilizar la constelación con el agregado de numeros y signos para una mejor correlación temática, como también la implementación de una paleta de 12 colores paralelos a los números signos y sonidos

-------------------------------------------------------------------------------------------



======================================================
PANMUNDO.html (Neocriollo y Panlengua)
======================================================
### Síntesis conceptual del trabajo de Xul Solar con el Lenguaje

## Interacción básica de creación de sílabas y palabras con "Select" de consonantes y vocales

## Link a Panajedrez (app interactiva audiovisual)

## Link a paginas con info general sobre:
Neocriollo
Panlengua


Mejoras a implementar:
-"title" a cada elemento traduciendo las palabras clave del sitio a la Panlengua

-mejora del layout de tablero de Panajedrez y renderizado de Constelación (responsive) con signos zodiacales y mejora de librería de sonido (fx y filtros, etc)

-links de regreso o submenues en cada página del sitio
-----------------------------------------------------------------------------------------