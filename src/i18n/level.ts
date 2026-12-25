// Stations of the home level, in the order they happened. Every line summarizes work
// already described in ui.ts and professional.ts; keep them in step.
import type { Lang } from '.';

export type Station = { machine: Machine; year: string; title: string; body: string; where: string };

/** Drawings of src/scripts/level.ts */
export type Machine = 'queue' | 'servers' | 'printer' | 'bank' | 'warehouse' | 'monitor';

type LevelCopy = { name: string; start: string; previous: string; next: string; stations: Station[] };

export const LEVEL: Record<Lang, LevelCopy> = {
  en: {
    name: 'What I have built, as a level',
    start: 'Start walking',
    previous: 'Previous',
    next: 'Next',
    stations: [
      {
        machine: 'queue',
        year: '2023',
        title: 'Queues that pay in bulk',
        body: 'Laravel APIs for a benefits platform in more than five countries. Payment files are validated, cleaned of duplicates and processed in a queue.',
        where: 'SEREMPRE. Laravel, MySQL, queues.',
      },
      {
        machine: 'servers',
        year: '2024',
        title: 'Production, back on its feet',
        body: 'I trace L2/L3 incidents through SQL, code and Sentry until the cause is clear, and leave it written down.',
        where: 'SEREMPRE. SQL, Sentry, Docker.',
      },
      {
        machine: 'printer',
        year: '2025',
        title: 'Invoices that resend themselves',
        body: 'Electronic invoicing connectors for three providers. When one rejects an invoice, a queue sends it again and every request can be traced.',
        where: 'PARQ. Laravel, NestJS, PostgreSQL.',
      },
      {
        machine: 'bank',
        year: '2025',
        title: 'Banks that understand each other',
        body: 'SWIFT MT103 and MT202 messages, validated and converted to ISO 20022 inside an interbank gateway.',
        where: 'TotalDev. Java, Apache Camel.',
      },
      {
        machine: 'warehouse',
        year: '2025',
        title: 'Inventories out of the spreadsheet',
        body: 'Bulk imports that check row by row for an electoral operation, and an app that reads QR codes inside an industrial plant.',
        where: 'TotalDev. Laravel, React, PWA.',
      },
      {
        machine: 'monitor',
        year: '2026',
        title: 'Effort, estimated from the files',
        body: 'An internal Django application that analyzes files in the background and tells the team how much work is ahead.',
        where: 'Keyrus. Django, Celery, PostgreSQL.',
      },
    ],
  },
  es: {
    name: 'Lo que he construido, como un nivel',
    start: 'Empezar a caminar',
    previous: 'Anterior',
    next: 'Siguiente',
    stations: [
      {
        machine: 'queue',
        year: '2023',
        title: 'Colas que pagan en lote',
        body: 'APIs en Laravel para una plataforma de beneficios en más de cinco países. Los archivos de pago se validan, se limpian de duplicados y se procesan en cola.',
        where: 'SEREMPRE. Laravel, MySQL, colas.',
      },
      {
        machine: 'servers',
        year: '2024',
        title: 'Producción, otra vez en pie',
        body: 'Rastreo incidentes N2/N3 con SQL, código y Sentry hasta que la causa queda clara, y la dejo por escrito.',
        where: 'SEREMPRE. SQL, Sentry, Docker.',
      },
      {
        machine: 'printer',
        year: '2025',
        title: 'Facturas que se reenvían solas',
        body: 'Conectores de facturación electrónica con tres proveedores. Si uno rechaza la factura, una cola la reenvía y cada solicitud se puede rastrear.',
        where: 'PARQ. Laravel, NestJS, PostgreSQL.',
      },
      {
        machine: 'bank',
        year: '2025',
        title: 'Bancos que por fin se entienden',
        body: 'Mensajes SWIFT MT103 y MT202, validados y convertidos a ISO 20022 dentro de una pasarela interbancaria.',
        where: 'TotalDev. Java, Apache Camel.',
      },
      {
        machine: 'warehouse',
        year: '2025',
        title: 'Inventarios fuera del Excel',
        body: 'Cargas masivas que revisan fila por fila para una operación electoral, y una app que lee códigos QR dentro de una planta industrial.',
        where: 'TotalDev. Laravel, React, PWA.',
      },
      {
        machine: 'monitor',
        year: '2026',
        title: 'Esfuerzo estimado desde los archivos',
        body: 'Una aplicación interna en Django que analiza archivos en segundo plano y le dice al equipo cuánto trabajo viene.',
        where: 'Keyrus. Django, Celery, PostgreSQL.',
      },
    ],
  },
};
