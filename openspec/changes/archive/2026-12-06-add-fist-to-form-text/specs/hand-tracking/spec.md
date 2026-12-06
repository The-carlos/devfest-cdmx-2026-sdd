## MODIFIED Requirements

### Requirement: Detección de manos
La app SHALL detectar hasta 2 manos de forma simultánea y SHALL exponer, para cada mano detectada, sus 21 puntos de referencia (landmarks), la posición del centro de la palma en coordenadas de pantalla y si es la mano derecha o la izquierda **de la persona** (no del espectador).

#### Scenario: Una mano frente a la cámara
- **WHEN** una mano aparece frente a la cámara
- **THEN** la app reporta una mano detectada con su posición en pantalla

#### Scenario: Dos manos frente a la cámara
- **WHEN** dos manos aparecen frente a la cámara
- **THEN** la app reporta dos manos detectadas, cada una con su posición

#### Scenario: La mano sale del cuadro
- **WHEN** una mano que estaba detectada sale del campo de visión de la cámara
- **THEN** la app deja de reportarla en el siguiente cuadro procesado

#### Scenario: Identificar la mano derecha
- **WHEN** la persona levanta su mano derecha frente a la cámara
- **THEN** la app reporta esa mano como la derecha
