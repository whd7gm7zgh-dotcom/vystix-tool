ipconfig /flushdns | Out-Null

$result = @{
    action = "flush-dns"
    success = $true
    message = "DNS cache flushed successfully"
}

$result | ConvertTo-Json -Compress