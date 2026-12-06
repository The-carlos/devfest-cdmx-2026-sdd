# particle-constellation Specification

## Purpose
Mostrar el texto "DevFest CDMX" formado por miles de partículas en los colores de Google que reaccionan a las manos como si fueran viento, como base visual del demo en vivo.

## Requirements

### Requirement: Texto formado por partículas
La app SHALL dibujar el texto "DevFest CDMX" a pantalla completa usando partículas individuales sobre un fondo oscuro. Cada partícula SHALL tener uno de los cuatro colores de Google: azul (#4285F4), rojo (#EA4335), amarillo (#FBBC05) o verde (#34A853).

#### Scenario: Carga inicial
- **WHEN** la app termina de cargar
- **THEN** el texto "DevFest CDMX" es legible en pantalla, formado por partículas de los cuatro colores sobre un fondo oscuro

#### Scenario: Cambio de tamaño de la ventana
- **WHEN** la ventana cambia de tamaño o entra a pantalla completa
- **THEN** el texto se vuelve a formar centrado y ajustado al nuevo tamaño

### Requirement: Animación en reposo
Sin manos frente a la cámara, las partículas SHALL tener un movimiento sutil y continuo alrededor de su posición, de modo que la constelación se vea "viva" sin perder la legibilidad del texto.

#### Scenario: Nadie frente a la cámara
- **WHEN** no hay manos detectadas
- **THEN** las partículas oscilan ligeramente alrededor de su lugar y el texto sigue siendo legible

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
Las partículas desplazadas SHALL regresar de forma suave y progresiva a su posición original en el texto cuando ninguna mano las empuja.

#### Scenario: La mano se retira
- **WHEN** la mano se aleja o sale del cuadro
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
