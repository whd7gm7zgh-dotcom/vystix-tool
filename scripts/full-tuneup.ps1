$tempPath = $env:TEMP
$beforeCount = 0
$afterCount = 0

if (Test-Path $tempPath) {
    $beforeCount = (Get-ChildItem -Path $tempPath -Recurse -Force -ErrorAction SilentlyContinue | Measure-Object).Count

    Get-ChildItem -Path $tempPath -Recurse -Force -ErrorAction SilentlyContinue |
        Remove-Item -Force -Recurse -ErrorAction SilentlyContinue

    $afterCount = (Get-ChildItem -Path $tempPath -Recurse -Force -ErrorAction SilentlyContinue | Measure-Object).Count
}

ipconfig /flushdns | Out-Null

$disk = Get-CimInstance Win32_LogicalDisk -Filter "DeviceID='C:'"
$freeGB = 0
$totalGB = 0

if ($disk) {
    $freeGB = [math]::Round($disk.FreeSpace / 1GB, 2)
    $totalGB = [math]::Round($disk.Size / 1GB, 2)
}

$processCount = (Get-Process | Measure-Object).Count

$score = 100

if ($afterCount -gt 1000) { $score -= 15 }
elseif ($afterCount -gt 500) { $score -= 8 }

if ($freeGB -lt 50) { $score -= 20 }
elseif ($freeGB -lt 100) { $score -= 10 }

if ($processCount -gt 300) { $score -= 15 }
elseif ($processCount -gt 220) { $score -= 8 }

if ($score -lt 0) { $score = 0 }

$result = @{
    action = "full-tuneup"
    beforeCount = $beforeCount
    afterCount = $afterCount
    removedEstimate = ($beforeCount - $afterCount)
    freeGB = $freeGB
    totalGB = $totalGB
    processCount = $processCount
    healthScore = $score
    message = "Full tune-up complete"
}

$result | ConvertTo-Json -Compress