# Jamera

Jam + Kamera: Drums, Melodien und Akkorde spielen, indem man die Hände vor der Kamera bewegt. Läuft im Browser, ohne Installation.

## Starten

Live: https://mystergo.github.io/jamera/

Oder `index.html` in Chrome öffnen. Beim ersten Start wird die Handerkennung aus dem Netz geladen.

## Spielen

- **Mitte berühren:** Die Zeigefingerspitze löst in der Feldmitte aus (Voreinstellung für Drums).
- **Finger schließen:** Daumen und Zeigefinger schließen. Der Ton klingt, solange sie zusammen sind (Voreinstellung für Töne).
- **Einzeltöne / Akkorde:** schaltet alle Synth-Felder um, passend zu Tonart und Tonleiter.
- **Bearbeiten:** Felder verschieben, vergrößern, hinzufügen, Klang und Auslöser wählen. Alles wird im Browser gespeichert.

## Aufbau des Codes

Alles steht in `index.html`. Je Kamerabild: Kamera → Hände → Auslöser → `ausgabe()` → Klang. In `ausgabe()` docken später Looper und MIDI an.

## Datenschutz

Das Kamerabild wird nur im Browser ausgewertet und weder gespeichert noch verschickt. Bibliothek und Modell (MediaPipe) kommen von jsDelivr und Google, dabei wird wie bei jedem Abruf die IP-Adresse übertragen. Die Nutzungsstatistik, die MediaPipe sonst an Google schickt, ist per Content-Security-Policy gesperrt.

## Als Nächstes

10-Finger-Modus · Effekte und Looper · Körpermodus · MIDI-Ausgang
