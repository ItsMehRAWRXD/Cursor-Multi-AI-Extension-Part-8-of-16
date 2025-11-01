# OpenSSL Decoder: OENL2C5A6M2E5L6L2I0ASSEP
$input = "OENL2C5A6M2E5L6L2I0ASSEP"

# Extract hex pairs
$bytes = @()
for($i = 0; $i -lt $input.Length - 1; $i++) {
    $char1 = $input[$i]
    $char2 = $input[$i+1]
    
    if($char1 -match '[0-9A-F]' -and $char2 -match '[0-9A-F]') {
        $bytes += [Convert]::ToByte("$char1$char2", 16)
        $i++ # Skip next char since we used it
    }
}

$hexArray = $bytes | ForEach-Object { "0x{0:X2}" -f $_ }

Write-Output "unsigned char openssl_data[] = { $($hexArray -join ', ') };"
Write-Output "// Bytes: $($bytes -join ' ')"