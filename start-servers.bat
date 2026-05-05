@echo off
echo Starting Asaan dev servers...
start cmd /k "cd frontend && npm run dev"
start cmd /k "cd backend && npm run dev"
echo Servers are starting in new windows!
