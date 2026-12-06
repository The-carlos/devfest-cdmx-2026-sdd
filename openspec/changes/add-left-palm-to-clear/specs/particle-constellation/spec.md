## ADDED Requirements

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

## MODIFIED Requirements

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
