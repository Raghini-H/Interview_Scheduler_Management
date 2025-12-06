#!/bin/bash
echo "Installing dependencies and starting React Frontend on port 8081..."
cd reactapp
npm install
PORT=8081 npm start