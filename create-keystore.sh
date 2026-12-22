#!/bin/bash
# Crea la llave con la que se firma Mochi para Google Play.
# Se guarda FUERA del proyecto para que nunca llegue a GitHub.
set -euo pipefail
umask 077

CARPETA="$HOME/Mochi-llave-android"
LLAVE="$CARPETA/mochi-upload.jks"

if [ -e "$LLAVE" ] || [ -e "$CARPETA/keystore.properties" ]; then
  echo "Ya existe una llave en $CARPETA. No se cambió nada."
  exit 1
fi

mkdir -p "$CARPETA"
CLAVE="$(openssl rand -hex 24)"
export CLAVE

keytool -genkeypair -keystore "$LLAVE" -storetype PKCS12 -alias mochi \
  -keyalg RSA -keysize 4096 -validity 10000 \
  -storepass:env CLAVE -keypass:env CLAVE \
  -dname "CN=Mochi, O=Mochi, C=MX"

cat > "$CARPETA/keystore.properties" <<EOF
storeFile=$LLAVE
storePassword=$CLAVE
keyAlias=mochi
keyPassword=$CLAVE
EOF

cat > "$CARPETA/LEEME.txt" <<EOF
Llave para firmar Mochi en Google Play. Creada: $(date)

Guarda una copia de toda esta carpeta en un lugar privado
(por ejemplo, tu administrador de contraseñas o una USB).
No la compartas ni la metas al proyecto: el repositorio está en GitHub.
La contraseña está en keystore.properties.
EOF

echo "Listo. La llave está en $CARPETA"
