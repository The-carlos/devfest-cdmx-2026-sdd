## ADDED Requirements

### Requirement: Palma izquierda sostenida limpia la pantalla
La app SHALL reconocer la palma izquierda de la persona completamente extendida y sostenida durante 1 segundo. Al reconocerla, la app SHALL limpiar la pantalla de partículas. Si la palma deja de estar completamente extendida o la mano sale del cuadro antes de 1 segundo, el gesto MUST NOT reconocerse. La mano derecha MUST NOT activar este gesto.

#### Scenario: Sostener la palma izquierda
- **WHEN** hay partículas en pantalla y la persona sostiene la palma izquierda completamente extendida durante 1 segundo
- **THEN** la app reconoce el gesto y la pantalla se limpia

#### Scenario: Soltar antes de tiempo
- **WHEN** la persona abre la palma izquierda y la cierra antes de 1 segundo
- **THEN** la app no reconoce el gesto y la constelación no cambia

#### Scenario: Palma derecha sostenida
- **WHEN** la persona sostiene la palma derecha completamente extendida durante más de 1 segundo
- **THEN** la pantalla no se limpia

#### Scenario: Mantener la palma después de limpiar
- **WHEN** la pantalla ya se limpió y la persona sigue con la palma izquierda abierta
- **THEN** no pasa nada más

### Requirement: Indicador de avance de la limpieza
Mientras la palma izquierda completamente extendida se sostiene, la app SHALL mostrar sobre esa palma un anillo que se llena de forma proporcional al tiempo sostenido, completo al llegar a 1 segundo. Si la palma se cierra antes, el anillo SHALL desaparecer.

#### Scenario: Anillo llenándose
- **WHEN** la persona lleva medio segundo sosteniendo la palma izquierda abierta
- **THEN** el anillo sobre esa palma está aproximadamente a la mitad

#### Scenario: Se cierra la palma
- **WHEN** la persona cierra la palma izquierda antes de completar el anillo
- **THEN** el anillo desaparece y el indicador regresa a su aspecto normal
