Projekt-Mission: Miele Spine-IoT Dashboard (Local Network Webhook Edition)

1. Vision & Ziel
   Entwicklung eines performanten Web-Dashboards zur Überwachung von Miele-Geräten via Spine-IoT API. Die Applikation agiert als lokaler Server im Netzwerk (192.168.1.252) und verarbeitet sowohl aktive Status-Abfragen (GET) als auch eingehende Event-Daten (Webhooks).

2. Technischer Stack & Umgebung
   Host-IP: 192.168.1.252 (Statische IP im LAN).

Framework: Next.js (App Router) für Frontend und Webhook-API.

Styling: Tailwind CSS & shadcn/ui für moderne Datenvisualisierung.

Data Fetching: TanStack Query für Initial-Load und Cache-Management.

Deployment: Docker Compose (Node.js Container).

3. Spine-IoT Webhook-Architektur
   Inbound: Die App stellt unter http://192.168.1.252:3000/api/webhook einen Endpunkt bereit.

Processing: Eingehende POST-Requests der Spine-API aktualisieren den lokalen State (Zustand der Geräte-Ressourcen).

Visualisierung: GET-Inhalte der unterschiedlichen Spine-Ressourcen werden in thematischen Kacheln (z.B. Energie, Status, Timer) dargestellt.

4. Arbeitsweise
   Schrittweises Vorgehen: Tracking via TODO.md.

Entwicklung: Win11; Produktion: Ubuntu Docker Stack.
