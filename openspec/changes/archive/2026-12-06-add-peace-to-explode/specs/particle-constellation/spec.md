## ADDED Requirements

### Requirement: Explosión desde la palma
Cuando la app reconoce el gesto de explosión con el texto formado, todas las partículas SHALL salir disparadas hacia afuera desde la posición de la palma, con más velocidad cuanto más cerca de la palma estén. Después, las partículas SHALL regresar solas a su lugar y el texto SHALL volver a ser legible en menos de 4 segundos, sin otro gesto.

#### Scenario: Explosión con el texto formado
- **WHEN** el texto está formado y se reconoce el gesto de explosión con la palma sobre el texto
- **THEN** las partículas se alejan de la palma en todas direcciones y el texto deja de ser legible
- **AND** en menos de 4 segundos las partículas regresan y se lee "DevFest CDMX"

#### Scenario: Explosiones seguidas
- **WHEN** se reconoce el gesto de explosión mientras las partículas todavía regresan de una explosión anterior
- **THEN** las partículas vuelven a explotar desde la nueva posición de la palma
