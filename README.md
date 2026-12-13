# AktivPhysio Güstrow

Statische Astro-Migration der Praxiswebsite. Die bisherigen .html-Pfade bleiben erreichbar. Die Inhalte und Bilder stammen aus der öffentlich ausgelieferten Website. Die STRATO-Sicherung ist ein eigener Ordner außerhalb dieses Projekts.

Die Unterseiten werden als Markdown in `src/content/` gepflegt. Der Titel steht im YAML-Frontmatter der jeweiligen Datei. Für die Teamseite bearbeite `src/content/team.md`.

## Lokal starten

Im iCloud-Arbeitsordner startet das Skript die Produktionsvorschau aus einem temporären lokalen Build-Verzeichnis. Das vermeidet Probleme mit den von npm benötigten Symlinks auf FUSE.

```sh
bash scripts/local-preview.sh
```

Auf einem normalen lokalen Dateisystem mit Node 24.18.0 und npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Produktionsbuild und Vorschau.

```sh
npm run build
npm run preview -- --host 127.0.0.1
```

## Buchung und Praxis-Infos

Kopieren Sie .env.example als .env und tragen Sie die freigegebenen öffentlichen HTTPS-Links ein. Doctolib ist für Physiotherapie vorgesehen, das Praxisportal für Osteopathie und Selbstzahlerangebote. Ohne Link erscheint die Telefonnummer der Praxis. WhatsApp, Gruppe oder Kanal und Instagram erscheinen erst mit eingetragener URL. Externe Dienste werden erst durch Anklicken geöffnet. Zugangsdaten gehören nicht in diese Variablen.

## Veröffentlichung

Cloudflare Workers Static Assets kann das Verzeichnis dist mit der vorhandenen Wrangler-Konfiguration ausliefern. Vor einer Veröffentlichung benötigt die Praxis eine inhaltliche Freigabe für Team, Fotos, Öffnungszeiten, Impressum und Datenschutz. Die Datenschutzerklärung wurde aus dem Bestand übernommen und muss den tatsächlichen Betrieb und die freigegebenen Dienste abbilden. DNS und E-Mail separat inventarisieren und bei einer späteren Umstellung prüfen.
