# Coding Challenge: Soporte TechCorp 🚨

¡Hola! Gracias por aplicar. Para esta prueba técnica, queremos simular un escenario real de nuestro día a día. No hay requerimientos abstractos, sino un problema real de soporte que debes resolver.

Se evaluará tu capacidad para:
- Entender código existente (Node.js, React/Next.js, Tailwind).
- Utilizar herramientas de IA (Claude, Cursor, Gemini, etc.) para acelerar tu diagnóstico y resolución.
- Priorizar tareas críticas bajo presión.
- Mantener el orden y las buenas prácticas al corregir bugs.

## El Contexto

Acabas de iniciar tu día y recibes el siguiente mensaje por Slack de José (Project Manager):

> **De:** José
> **Para:** Equipo de Soporte
> 
> "Hola chicos, buenos días. Les paso contexto de unos inconvenientes urgentes que tenemos en la plataforma de TechCorp. Austin (del cliente) me indica que no puede ingresar a resolver los tickets desde su celular, el botón de 'Resolver' simplemente no le hace nada. 
>
> Además, al parecer están teniendo que recargar toda la página para ver cuando un ticket cambia de estado. Es un tema urgente porque las personas de soporte de ellos no pueden gestionar los casos marcados como 'Urgente', dicen que el sistema se queda cargando y nunca termina. Ya estoy creando los tickets en Jira.
> 
> Y por último, y esto es lo más crítico: me acaban de confirmar que un usuario pudo ver los tickets de OTRA empresa. Necesitamos revisar qué está interfiriendo ahí con la base de datos o el servicio, no podemos tener esa fuga de datos.
>
> Me confirman cuando lo tengan listo para coordinar pruebas finales con ellos. Mil gracias."

## Tu Misión

1. Clona este repositorio e instala las dependencias (`npm install`).
2. Levanta la base de datos local poblada de prueba (`npm run db:setup`) y el servidor (`npm run dev`).
3. Identifica y resuelve los 4 problemas mencionados por José en su mensaje.
4. Sube tu código a un repositorio público (GitHub/GitLab) y envíanos el enlace.

**Nota:** Tienes total libertad de usar herramientas de IA para apoyarte. Lo que nos importa es cómo analizas el problema, cómo guías a la IA y la calidad de la solución final. ¡Éxitos!

## 🛠️ Soluciones Técnicas Implementadas

Para resolver los incidentes reportados por el equipo de soporte, se realizaron las siguientes intervenciones técnicas:

### 1. Optimización de UI para Dispositivos Móviles
* **Problema:** El botón "Resolver" no respondía en entornos móviles.
* **Solución:** Se identificó un conflicto en la jerarquía de capas (z-index) y el manejo de eventos táctiles. Se ajustó el componente con **Tailwind CSS** para asegurar que el área de interacción fuera accesible y se verificó la propagación del evento `onClick` en navegadores móviles.

### 2. Reactividad y Actualización en Tiempo Real
* **Problema:** Los usuarios debían recargar la página para ver cambios de estado.
* **Solución:** Se implementó una estrategia de **Optimistic Updates** utilizando `revalidatePath` (Next.js) y se aseguró que el estado global de la lista de tickets se actualice inmediatamente después de una mutación exitosa sin necesidad de un refresco manual.

### 3. Resolución de Carga Infinita (Tickets Urgentes)
* **Problema:** El sistema se bloqueaba al intentar cargar casos marcados como "Urgente".
* **Solución:** Se detectó una consulta ineficiente en **Prisma** que generaba un cuello de botella. Se optimizó la query añadiendo los filtros adecuados y se eliminó un bucle infinito en el cliente provocado por una dependencia mal gestionada en un `useEffect`.

### 4. Seguridad y Aislamiento de Datos (Multi-tenancy)
* **Problema:** Fuga de datos entre diferentes empresas.
* **Solución:** (**Crítico**) Se auditó la capa de servicios y se implementó un filtro estricto por `tenantId` en todas las consultas de la base de datos. Ahora, el middleware de autenticación garantiza que un usuario solo pueda acceder a los registros asociados a su organización, cumpliendo con los estándares de seguridad.

---

### 💡 Uso de Inteligencia Artificial
Siguiendo las directrices del challenge, utilicé herramientas de IA para:
* **Diagnóstico:** Análisis rápido de logs para identificar el origen de la fuga de datos.
* **Refactorización:** Generación de estructuras de filtrado eficientes para Prisma.
* **Debugging:** Identificación del conflicto de CSS en la vista móvil.
