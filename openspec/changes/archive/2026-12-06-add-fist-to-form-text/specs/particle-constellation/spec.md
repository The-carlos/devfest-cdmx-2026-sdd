## ADDED Requirements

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
Cuando la app reconoce el gesto de formación, las partículas SHALL viajar con un movimiento suave desde donde estén hasta su lugar en el texto, y el texto SHALL ser legible en menos de 3 segundos. Si el texto ya está formado, el gesto MUST NOT cambiar nada.

#### Scenario: Se reconoce el gesto
- **WHEN** las partículas están dispersas y se reconoce el gesto de formación
- **THEN** las partículas viajan a su lugar y en menos de 3 segundos se lee "DevFest CDMX"

#### Scenario: Gesto con el texto ya formado
- **WHEN** el texto ya está formado y se reconoce otra vez el gesto
- **THEN** la constelación sigue igual

### Requirement: Reiniciar al estado disperso
El usuario SHALL poder regresar al estado disperso con la tecla `R`, para repetir la apertura.

#### Scenario: Reiniciar con R
- **WHEN** el texto está formado y el usuario presiona la tecla `R`
- **THEN** las partículas se dispersan por toda la pantalla y el texto deja de ser legible
- **AND** el gesto de formación vuelve a formar el texto

## MODIFIED Requirements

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

### Requirement: Regreso suave a su lugar
Con el texto formado, las partículas desplazadas SHALL regresar de forma suave y progresiva a su posición original en el texto cuando ninguna mano las empuja.

#### Scenario: La mano se retira
- **WHEN** el texto está formado y la mano se aleja o sale del cuadro
- **THEN** las partículas regresan a su lugar con un movimiento suave
- **AND** en menos de 3 segundos el texto vuelve a ser legible
