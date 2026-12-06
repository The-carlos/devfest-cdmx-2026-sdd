## ADDED Requirements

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
