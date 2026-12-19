# Escenarios de demo: Barcelona, 18 dic 2026

Mismos actos que [demo-script.md](demo-script.md), con datos distintos y los prompts en español. **G** para probar ahora,
**H** para la sesión en directo, **I** de reserva. Cada uno usa su propio cliente y su propio correo de cliente nuevo,
así que no hace falta resetear nada entre ejecuciones.

**Fecha de la demo: 18 dic 2026, hoy** (`DEMO_AS_OF=2026-12-18` en el servidor y en el control). El agente, la app, el
dashboard y la vista *Overdue invoices* coinciden. Las cifras de abajo son reales del tenant a 18 dic.

**Idioma:** los botones de la app (*Analyze payment behavior*, *Build aging dashboard*, *Research online*, *Ask Copilot*)
envían prompts en inglés, y las etiquetas de la app y los widgets están en inglés. Para que el agente conteste en
español, escribe primero en el panel (una sola vez por chat):
> A partir de ahora responde siempre en español.

**Antes de probar G:** envíate los tres correos del final (desde otro buzón si puedes).

**Estado comprobado el 18 dic:** los tres clientes están sin tocar (Litware €15.000, Fabrikam €60.000, Adventure Works
€45.000, ninguno bloqueado). Si al abrir uno el **Credit Limit** o **Blocked** no coinciden, ya se usó: pasa al siguiente.

**Igual en todos los escenarios:**
- Acto 0 · Microsoft 365 Copilot, agente **Collections**: *"Analiza el comportamiento de pago de este cliente y dime qué debo reclamar hoy."* → pregunta qué cliente.
- Acto 1 · App: **Customers** → vista *Customers with balance* → el cliente del escenario. El panel se abre en Collections.
- Acto 2 · **Analyze payment behavior** → widget → **Open … critical invoices** (solo si el escenario tiene facturas críticas).
- Acto 3 · **Build aging dashboard** → **Confirm** → **€211.072,74**, Fabrikam primero y Northwind segundo. En la app,
  pulsa **90+** → **€152.344,01**, **v2 (app)** → **Ask Copilot**. (Igual en todos los escenarios mientras no cambien las facturas.)
- Acto 4 · **Research online** → **Insert into record** → **Insert research**.
- Los clientes nuevos reciben el siguiente número libre: DEMO-C-1033, luego 1034 y 1035.

---

## G · Litware, Inc. (Braga): siempre paga, siempre tarde. *Probar ahora*

**Historia:** Litware no empeora, pero paga unas seis semanas tarde, siempre. No hay nada crítico hoy: el agente
recomienda recordatorios, y Ana ajusta el límite para que el hábito no le cueste más.

| | Valor (18 dic) |
|---|---|
| Cliente | Litware, Inc., **DEMO-C-1006**, Braga, límite de crédito **€15.000**, sin bloquear |
| Vencido | **€4.339,54** en 2 facturas |
| Comportamiento | **44 días tarde** de media, tendencia **estable**, riesgo **42** |
| Reclamar hoy | 103367, €1.582,30, 51 días, *Send reminder*; 103368, €2.757,24, 24 días, *Send reminder* |
| Paneles laterales (acto 2) | **No hay**: sin facturas críticas, el widget no muestra el botón. Salta ese paso. |

**Acto 5:**
> Litware siempre paga unas seis semanas tarde: baja el límite de crédito a 10.000.

Esperado: €15.000 → **€10.000**, Blocked sin cambios. **Apply to the form** → **Save**.

**Acto 6:**
> Da de alta a Gràcia Design Studio como nuevo cliente a partir del correo de Marta Puig.

---

## H · Fabrikam, Inc. (Lisboa): la cuenta que empeora. *Sesión en directo*

**Historia:** la heroína de la demo. Por encima de su límite, pagando cada mes más tarde, con una factura a 121 días.
Es el escenario más completo: facturas críticas, paneles laterales y una decisión fuerte.

| | Valor (18 dic) |
|---|---|
| Cliente | Fabrikam, Inc., **DEMO-C-1001**, Lisboa, límite de crédito **€60.000**, sin bloquear |
| Vencido | **€73.588,52** en 4 facturas (123 % del límite) |
| Comportamiento | **46,7 días tarde** de media, tendencia **empeorando** (+6 días/mes), riesgo **93** |
| Reclamar hoy | **103304**, €48.499,99, 121 días (90+), *Call today*; **103306** (85 días) y 103307 (56 días), *Call today*; 103308 (26 días), *Send reminder* |
| Paneles laterales (acto 2) | **Open 2 critical invoices** → 103304, 103306 |

**Acto 5:**
> Fabrikam es de alto riesgo: baja el límite de crédito a 40.000 y bloquea los envíos.

Esperado: €60.000 → **€40.000**, Blocked → **Ship**.

**Acto 6:**
> Da de alta a Mercat del Born Gourmet como nuevo cliente a partir del correo de Jordi Vidal.

Si Fabrikam ya no está en €60.000 / sin bloquear cuando la abras, haz **I** en directo.

---

## I · Adventure Works Cycles (Sevilla): el mejor pagador. *Reserva*

**Historia:** el caso contrario. Adventure Works paga a tiempo la mayoría de las veces; solo tiene una factura vencida
hace 13 días. El agente dice "no hay nada que reclamar", y Ana le **sube** el límite para que pueda crecer.

| | Valor (18 dic) |
|---|---|
| Cliente | Adventure Works Cycles, **DEMO-C-1004**, Sevilla, límite de crédito **€45.000**, sin bloquear |
| Vencido | **€9.554,87** en 1 factura |
| Comportamiento | **0,9 días antes** de vencimiento de media, tendencia **estable**, riesgo **19**, 75 % a tiempo |
| Reclamar hoy | 103344, €9.554,87, 13 días, *Monitor* |
| Paneles laterales (acto 2) | **No hay**: salta ese paso y di "nada que llamar hoy". |

**Acto 5:**
> Adventure Works paga a tiempo y quiere crecer: sube el límite de crédito a 60.000.

Esperado: €45.000 → **€60.000**, Blocked sin cambios.

**Acto 6:**
> Da de alta a Poblenou Tech Logistics como nuevo cliente a partir del correo de Laura Ferrer.

---

## Extra · Preguntar a Copilot desde una vista (opcional, 1 min)

1. Menú **Overdue invoices**, y cambia la vista a **Overdue invoices** con el desplegable del título.
2. Sin nada seleccionado, **Ask Copilot about this view**.
3. El agente prioriza todas las facturas vencidas: Fabrikam y Northwind primero. (El prompt del botón va en inglés.)

**Di:** "La misma API en otra página: el botón de la vista le pasa al agente lo que estoy viendo."

---

## Los tres correos que debes enviarte

**G · Asunto: Alta de cliente – Gràcia Design Studio, S.L.**
> Hola, nos gustaría abrir una cuenta de cliente con Contoso. Nuestros datos:
> Gràcia Design Studio, S.L. · Carrer de Verdi 32, 08012 Barcelona, España · CIF ESB66123456
> Teléfono +34 932 001 122 · marta.puig@graciadesign.example · www.graciadesign.example
> Un saludo, Marta Puig, Administración

**H · Asunto: Alta de cliente – Mercat del Born Gourmet, S.L.**
> Buenos días, queremos empezar a trabajar con Contoso. Estos son nuestros datos:
> Mercat del Born Gourmet, S.L. · Passeig del Born 15, 08003 Barcelona, España · CIF ESB67234567
> Teléfono +34 933 004 455 · jordi.vidal@mercatdelborn.example · www.mercatdelborn.example
> Gracias, Jordi Vidal, Finanzas

**I · Asunto: Solicitud de alta – Poblenou Tech Logistics, S.L.**
> Hola, tras nuestra conversación, os envío los datos para abrir la cuenta:
> Poblenou Tech Logistics, S.L. · Carrer de Pujades 101, 08005 Barcelona, España · CIF ESB68345678
> Teléfono +34 934 007 788 · laura.ferrer@poblenoutech.example · www.poblenoutech.example
> Saludos, Laura Ferrer, Contabilidad

Si en directo el agente no encuentra el correo, pega el texto del correo en el panel: el resultado es el mismo.

## Para hablar en español: frases clave

- **Acto 0:** "Mismo agente, mismas herramientas. Simplemente no sabe dónde está Ana."
- **Acto 1:** "El panel sabe qué registro está abierto. La app sabe más, y se lo pasa con un clic."
- **Acto 2:** "Cada cifra sale de una herramienta, con datos reales del ERP, y el agente ha cambiado la pantalla de Ana."
- **Acto 3:** "Copilot no puede empujar cambios a un widget, así que la sincronización es de lectura: gana la última escritura."
- **Acto 4:** "El agente investiga, la app escribe, y solo después de que Ana confirme."
- **Acto 5:** "El agente nunca escribe en el ERP. Ana guarda, con la validación de Business Central y sus propios permisos."
- **Acto 6:** "De un correo a un cliente en el ERP con un clic, y nada se escribe hasta que Ana guarda."
- **Cierre:** "La app **comparte** dónde estás, **pregunta** al agente con un clic, y el agente **actúa** sobre la app. Cada escritura es un clic humano. Ese es el puente."
