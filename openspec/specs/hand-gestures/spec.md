# hand-gestures Specification

## Purpose
Reconocer gestos de las manos detectadas por la cámara y convertirlos en acciones de la app, como formar el texto de la constelación, para que el ponente controle el demo sin tocar la laptop.

## Requirements

### Requirement: Gesto palma abierta a puño con la mano derecha
La app SHALL reconocer el gesto "palma abierta → puño" de la mano derecha de la persona: primero la palma completamente extendida (los cinco dedos abiertos) y después, en menos de 2 segundos, la mano cerrada en puño. Al reconocerlo, la app SHALL formar el texto de la constelación.

#### Scenario: Palma abierta y luego puño con la derecha
- **WHEN** la persona muestra la palma derecha completamente extendida y en menos de 2 segundos la cierra en puño
- **THEN** la app reconoce el gesto y se forma el texto "DevFest CDMX"

#### Scenario: Puño sin palma abierta previa
- **WHEN** la mano derecha aparece directamente cerrada en puño, sin haber mostrado antes la palma abierta
- **THEN** la app no reconoce el gesto

#### Scenario: Palma abierta sin cerrar
- **WHEN** la mano derecha muestra la palma abierta y no se cierra en puño en los siguientes 2 segundos
- **THEN** la app no reconoce el gesto y hay que volver a abrir la palma para intentarlo

#### Scenario: Palma con dedos a medio cerrar
- **WHEN** la mano derecha tiene uno o más dedos doblados antes de cerrarse en puño
- **THEN** la palma no cuenta como completamente extendida y el gesto no se reconoce

### Requirement: Solo la mano derecha activa el gesto
La mano izquierda MUST NOT activar el gesto "palma abierta → puño", aunque haga exactamente el mismo movimiento.

#### Scenario: Gesto con la mano izquierda
- **WHEN** la persona hace el gesto completo "palma abierta → puño" con la mano izquierda
- **THEN** la app no reconoce el gesto y el estado de la constelación no cambia

#### Scenario: Ambas manos a la vez
- **WHEN** las dos manos están frente a la cámara y solo la derecha hace el gesto
- **THEN** la app reconoce el gesto de la mano derecha

### Requirement: Indicador de mano lista
Mientras la palma derecha completamente extendida esté reconocida y la app espere el puño, el indicador de esa palma sobre la constelación SHALL cambiar a un aspecto distinto y fácil de notar (en los colores de Google), para que el ponente sepa que ya puede cerrar el puño.

#### Scenario: Palma derecha reconocida
- **WHEN** la app reconoce la palma derecha completamente extendida
- **THEN** el indicador de esa palma cambia de aspecto mientras espera el puño

#### Scenario: Gesto completado o expirado
- **WHEN** el gesto se completa o pasan 2 segundos sin cerrar el puño
- **THEN** el indicador regresa a su aspecto normal

### Requirement: Gesto ✌️ con la mano derecha
La app SHALL reconocer el gesto ✌️ (paz) de la mano derecha de la persona: índice y medio extendidos, anular y meñique doblados; la posición del pulgar no importa. Al reconocerlo con el texto formado, la app SHALL hacer explotar la constelación desde la posición de esa palma. La mano izquierda MUST NOT activar este gesto.

#### Scenario: ✌️ con la derecha y el texto formado
- **WHEN** el texto está formado y la persona muestra la mano derecha en ✌️
- **THEN** la app reconoce el gesto y la constelación explota desde la palma

#### Scenario: ✌️ con las partículas dispersas
- **WHEN** las partículas están dispersas y la persona muestra la mano derecha en ✌️
- **THEN** la constelación no cambia

#### Scenario: ✌️ con la mano izquierda
- **WHEN** el texto está formado y la persona muestra la mano izquierda en ✌️
- **THEN** la app no reconoce el gesto y la constelación no cambia

#### Scenario: Mantener la ✌️
- **WHEN** la persona mantiene la mano derecha en ✌️ varios segundos
- **THEN** la constelación explota una sola vez
- **AND** para volver a explotar hay que deshacer la ✌️ y hacerla de nuevo

#### Scenario: Otros dedos extendidos
- **WHEN** la mano derecha tiene también el anular o el meñique extendidos (por ejemplo, la palma abierta)
- **THEN** la app no lo reconoce como ✌️
