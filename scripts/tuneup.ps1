Write-Output "Starting Vystix tune-up..."
Write-Output "--------------------------------"

# TEMP CLEANUP
Write-Output "Cleaning temp files..."
$tempPath = $env:TEMP

if (Test-Path $tempPath) {
    Get-ChildItem -Path $tempPath -Recurse -Force -ErrorAction SilentlyContinue |
    Remove-Item -Force -Recurse -ErrorAction SilentlyContinue
    Write-Output "Temp files cleaned."
} else {
    Write-Output "Temp folder not found."
}

# DNS FLUSH
Write-Output "Flushing DNS cache..."
ipconfig /flushdns | Out-Null
Write-Output "DNS cache flushed."

# DISK INFO
Write-Output "Checking disk space..."
$disk = Get-CimInstance Win32_LogicalDisk -Filter "DeviceID='C:'"
if ($disk) {
    $freeGB = [math]::Round($disk.FreeSpace / 1GB, 2)
    $sizeGB = [math]::Round($disk.Size / 1GB, 2)
    Write-Output "Drive C: Free Space: $freeGB GB / $sizeGB GB"
}

# PROCESS COUNT
Write-Output "Checking running processes..."
$processCount = (Get-Process | Measure-Object).Count
Write-Output "Running processes: $processCount"

Write-Output "--------------------------------"
Write-Output "Vystix tune-up COMPLETE."