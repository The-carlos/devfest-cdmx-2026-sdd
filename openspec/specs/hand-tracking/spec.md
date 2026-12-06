# hand-tracking Specification

## Purpose
Detectar en tiempo real las manos de la persona frente a la cámara y exponer su posición en coordenadas de pantalla para que otras partes de la app (como la constelación de partículas) reaccionen a ellas.

## Requirements

### Requirement: Acceso a la cámara
La app SHALL solicitar acceso a la cámara al cargar la página y, una vez concedido, SHALL procesar el video de forma continua sin que el usuario tenga que hacer nada más.

#### Scenario: Permiso concedido
- **WHEN** el usuario abre la app y concede el permiso de cámara
- **THEN** la app comienza a detectar manos en menos de 5 segundos

#### Scenario: Permiso denegado o sin cámara
- **WHEN** el usuario niega el permiso de cámara o el equipo no tiene cámara
- **THEN** la app muestra un mensaje claro en pantalla explicando que no hay cámara disponible
- **AND** el resto de la app (la constelación) sigue funcionando sin interacción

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

### Requirement: Vista en espejo
La posición de las manos SHALL reportarse en espejo, de modo que mover la mano hacia la derecha de la persona se refleje como un movimiento hacia la derecha en la pantalla.

#### Scenario: Movimiento a la derecha
- **WHEN** la persona frente a la cámara mueve su mano hacia su derecha
- **THEN** la posición reportada de la mano se mueve hacia la derecha de la pantalla

### Requirement: Indicador visual de la mano
La app SHALL mostrar de forma discreta dónde detecta cada mano, para que el público entienda qué está viendo la cámara. La app SHALL mostrar una vista previa pequeña de la cámara con el esqueleto de la mano dibujado, visible por defecto al iniciar, que el usuario SHALL poder ocultar o mostrar con la tecla `C`.

#### Scenario: Vista previa al iniciar
- **WHEN** la app arranca con la cámara disponible
- **THEN** la vista previa de la cámara es visible en una esquina, mostrando a la persona en espejo

#### Scenario: Indicador sobre la constelación
- **WHEN** hay una mano detectada
- **THEN** se dibuja un indicador sutil en la posición de la palma sobre la constelación

#### Scenario: Ocultar la vista previa
- **WHEN** el usuario presiona la tecla `C` con la vista previa visible
- **THEN** la vista previa de la cámara se oculta
- **AND** al presionar `C` otra vez vuelve a mostrarse

### Requirement: Funcionamiento sin internet
Una vez servida la app, la detección de manos MUST funcionar sin conexión a internet; ningún recurso necesario para detectar manos SHALL descargarse de servidores externos en tiempo de ejecución.

#### Scenario: Red del evento caída
- **WHEN** la app se abre desde el servidor local y la laptop no tiene internet
- **THEN** la detección de manos funciona igual que con conexión
