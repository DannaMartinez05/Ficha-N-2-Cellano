# Script para crear el archivo .env
$envContent = @"
SUPABASE_URL=https://ztsykzbdlqyejzqydvcz.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0c3lremJkbHF5ZWp6cXlkdmN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTU1OTEsImV4cCI6MjA3ODk5MTU5MX0.pfCQzpgqNlwhlWIWB6cDSqFXdpnvZClNX27Nmaw0jK8
"@

$envContent | Out-File -FilePath ".env" -Encoding utf8
Write-Host "Archivo .env creado exitosamente!" -ForegroundColor Green

