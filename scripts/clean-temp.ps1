Write-Output "Cleaning temp files..."
$tempPath = $env:TEMP

$beforeCount = 0
$afterCount = 0

if (Test-Path $tempPath) {
    $beforeCount = (Get-ChildItem -Path $tempPath -Recurse -Force -ErrorAction SilentlyContinue | Measure-Object).Count

    Get-ChildItem -Path $tempPath -Recurse -Force -ErrorAction SilentlyContinue |
        Remove-Item -Force -Recurse -ErrorAction SilentlyContinue

    $afterCount = (Get-ChildItem -Path $tempPath -Recurse -Force -ErrorAction SilentlyContinue | Measure-Object).Count
}

$result = @{
    action = "clean-temp"
    beforeCount = $beforeCount
    afterCount = $afterCount
    removedEstimate = ($beforeCount - $afterCount)
    message = "Temp cleanup complete"
}

$result | ConvertTo-Json -Compress