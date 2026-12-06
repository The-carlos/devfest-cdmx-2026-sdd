# particle-constellation Specification

## Purpose
Mostrar el texto "DevFest CDMX" formado por miles de partículas en los colores de Google que reaccionan a las manos como si fueran viento, como base visual del demo en vivo.

## Requirements

### Requirement: Texto formado por partículas
Una vez formado, la app SHALL dibujar el texto "DevFest CDMX" a pantalla completa usando partículas individuales sobre un fondo oscuro. Cada partícula SHALL tener uno de los cuatro colores de Google: azul (#4285F4), rojo (#EA4335), amarillo (#FBBC05) o verde (#34A853), tanto en el estado disperso como con el texto formado.

#### Scenario: Carga inicial
- **WHEN** la app termina de cargar
- **THEN** las partículas de los cuatro colores aparecen dispersas sobre un fondo oscuro y el texto todavía no se forma

#### Scenario: Texto formado
- **WHEN** el texto se formó con el gesto
- **THEN** el texto "DevFest CDMX" es legible en pantalla, formado por partículas de los cuatro colores sobre un fondo oscuro

#### Scenario: Cambio de tamaño de la ventana
- **WHEN** la ventana cambia de tamaño o entra a pantalla completa con el texto formado
- **THEN** el texto se vuelve a formar centrado y ajustado al nuevo tamaño

#### Scenario: Cambio de tamaño en el estado disperso
- **WHEN** la ventana cambia de tamaño con las partículas dispersas
- **THEN** las partículas siguen dispersas y ocupan toda la nueva pantalla, sin formar el texto

### Requirement: Animación en reposo
Sin manos frente a la cámara, las partículas SHALL moverse de forma continua para que la constelación se vea "viva": con el texto formado, con un movimiento sutil alrededor de su posición que no afecte la legibilidad; en el estado disperso, flotando lentamente por la pantalla.

#### Scenario: Nadie frente a la cámara
- **WHEN** el texto está formado y no hay manos detectadas
- **THEN** las partículas oscilan ligeramente alrededor de su lugar y el texto sigue siendo legible

#### Scenario: Nadie frente a la cámara en el estado disperso
- **WHEN** las partículas están dispersas y no hay manos detectadas
- **THEN** las partículas flotan lentamente por la pantalla sin formar el texto

### Requirement: Las manos dispersan las partículas
Cada mano detectada SHALL actuar como una fuerza que empuja hacia afuera las partículas cercanas a la palma, con más fuerza cuanto más cerca estén. Las partículas lejanas a cualquier mano MUST NOT verse afectadas.

#### Scenario: Mano sobre el texto
- **WHEN** la palma de una mano está sobre una zona del texto
- **THEN** las partículas de esa zona se alejan de la palma
- **AND** las partículas lejanas a la palma permanecen en su lugar

#### Scenario: Mano en movimiento
- **WHEN** la mano se desliza sobre el texto
- **THEN** las partículas se dispersan siguiendo la trayectoria de la mano, como si la mano fuera viento

#### Scenario: Dos manos
- **WHEN** hay dos manos detectadas
- **THEN** cada mano dispersa de forma independiente las partículas cercanas a ella

### Requirement: Regreso suave a su lugar
Con el texto formado, las partículas desplazadas SHALL regresar de forma suave y progresiva a su posición original en el texto cuando ninguna mano las empuja.

#### Scenario: La mano se retira
- **WHEN** el texto está formado y la mano se aleja o sale del cuadro
- **THEN** las partículas regresan a su lugar con un movimiento suave
- **AND** en menos de 3 segundos el texto vuelve a ser legible

### Requirement: Fluidez de la animación
La animación SHALL verse fluida en la laptop del ponente: al menos 30 cuadros por segundo a pantalla completa en resolución 1080p con la detección de manos activa.

#### Scenario: Demo en pantalla completa
- **WHEN** la app corre a pantalla completa en 1080p con una mano interactuando
- **THEN** la animación mantiene al menos 30 cuadros por segundo

### Requirement: Modo presentación
El usuario SHALL poder entrar y salir de pantalla completa con la tecla `F`.

#### Scenario: Entrar a pantalla completa
- **WHEN** el usuario presiona la tecla `F`
- **THEN** la app entra a pantalla completa
- **AND** al presionar `F` otra vez sale de pantalla completa

### Requirement: Estado inicial disperso
Al cargar la app, las partículas SHALL estar dispersas de forma aleatoria por toda la pantalla, flotando lentamente, sin formar el texto. Las partículas MUST permanecer dentro de la pantalla.

#### Scenario: Partículas dispersas al cargar
- **WHEN** la app termina de cargar y nadie ha hecho el gesto de formación
- **THEN** las partículas flotan dispersas por toda la pantalla
- **AND** el texto "DevFest CDMX" no es legible

#### Scenario: Manos en el estado disperso
- **WHEN** el texto no se ha formado y una mano está frente a la cámara
- **THEN** las partículas cercanas a la palma se alejan de ella, igual que con el texto formado

### Requirement: Formación del texto
Cuando la app reconoce el gesto de formación con las partículas dispersas, las partículas SHALL viajar con un movimiento suave desde donde estén hasta su lugar en el texto, y el texto SHALL ser legible en menos de 3 segundos. Si el texto ya está formado o la pantalla está limpia, el gesto MUST NOT cambiar nada.

#### Scenario: Se reconoce el gesto
- **WHEN** las partículas están dispersas y se reconoce el gesto de formación
- **THEN** las partículas viajan a su lugar y en menos de 3 segundos se lee "DevFest CDMX"

#### Scenario: Gesto con el texto ya formado
- **WHEN** el texto ya está formado y se reconoce otra vez el gesto
- **THEN** la constelación sigue igual

#### Scenario: Gesto con la pantalla limpia
- **WHEN** la pantalla está limpia y se reconoce el gesto de formación
- **THEN** la pantalla sigue vacía

### Requirement: Reiniciar al estado disperso
El usuario SHALL poder regresar al estado inicial con la tecla `R` desde cualquier estado: texto formado, partículas dispersas o pantalla limpia. Al reiniciar, las partículas SHALL quedar dispersas dentro de la pantalla y los gestos SHALL regresar a su estado inicial.

#### Scenario: Reiniciar con R
- **WHEN** el texto está formado y el usuario presiona la tecla `R`
- **THEN** las partículas se dispersan por toda la pantalla y el texto deja de ser legible
- **AND** el gesto de formación vuelve a formar el texto

#### Scenario: Reiniciar desde la pantalla limpia
- **WHEN** la pantalla está limpia y el usuario presiona la tecla `R`
- **THEN** las partículas regresan a la pantalla y quedan dispersas
- **AND** el gesto de formación vuelve a formar el texto

### Requirement: Explosión desde la palma
Cuando la app reconoce el gesto de explosión con el texto formado, todas las partículas SHALL salir disparadas hacia afuera desde la posición de la palma, con más velocidad cuanto más cerca de la palma estén. Después, las partículas SHALL regresar solas a su lugar y el texto SHALL volver a ser legible en menos de 4 segundos, sin otro gesto.

#### Scenario: Explosión con el texto formado
- **WHEN** el texto está formado y se reconoce el gesto de explosión con la palma sobre el texto
- **THEN** las partículas se alejan de la palma en todas direcciones y el texto deja de ser legible
- **AND** en menos de 4 segundos las partículas regresan y se lee "DevFest CDMX"

#### Scenario: Explosiones seguidas
- **WHEN** se reconoce el gesto de explosión mientras las partículas todavía regresan de una explosión anterior
- **THEN** las partículas vuelven a explotar desde la nueva posición de la palma

### Requirement: Limpiar la pantalla
Cuando la app reconoce el gesto de limpieza, con el texto formado o con las partículas dispersas, todas las partículas SHALL salir de la pantalla empujadas hacia afuera desde la posición de la palma, como si las barriera el viento, y la pantalla SHALL quedar vacía en menos de 2 segundos. Con la pantalla limpia, las partículas MUST NOT regresar por sí solas y los gestos de formación y de explosión MUST NOT tener efecto.

#### Scenario: Limpiar con el texto formado
- **WHEN** el texto está formado y se reconoce el gesto de limpieza
- **THEN** las partículas salen volando fuera de la pantalla alejándose de la palma
- **AND** en menos de 2 segundos la pantalla queda vacía

#### Scenario: Limpiar con las partículas dispersas
- **WHEN** las partículas están dispersas y se reconoce el gesto de limpieza
- **THEN** las partículas salen de la pantalla y en menos de 2 segundos la pantalla queda vacía

#### Scenario: Gestos con la pantalla limpia
- **WHEN** la pantalla está limpia y la persona hace el gesto de formación o el de explosión
- **THEN** la pantalla sigue vacía
