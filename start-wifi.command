#!/bin/sh
# Double-click on a Mac to start Tapeloft for your Wi-Fi. Needs Node.js from https://nodejs.org
cd "$(dirname "$0")" || exit 1
node wifi/server.mjs
