param(
    [string]$PdfPath = 'D:\Gemini Folder\Spektrum Deutsch B2 - 2021.pdf',
    [string]$OutDir  = "$env:GEMINI_WORKSPACE_DIR\ocr_output",
    [int]$StartPage  = 1,
    [int]$EndPage    = 0,
    [int]$Workers    = 6,
    [int]$RenderWidth = 1600
)

$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$jsonlPath   = Join-Path $OutDir 'pages_ocr.jsonl'
$trackerPath = Join-Path $OutDir 'ingestion_tracker.json'

# Load WinRT assemblies in main thread to check PageCount
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function AwaitOpMain($WinRtTask, $ResultType) {
    $netTask = $asTaskGeneric.MakeGenericMethod($ResultType).Invoke($null, @($WinRtTask))
    $netTask.Wait(-1) | Out-Null
    return $netTask.Result
}
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
$fs0 = [System.IO.File]::OpenRead($PdfPath)
$ras0 = [System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($fs0)
$pdf0 = AwaitOpMain ([Windows.Data.Pdf.PdfDocument]::LoadFromStreamAsync($ras0)) ([Windows.Data.Pdf.PdfDocument])
$totalPages = [int]$pdf0.PageCount
$fs0.Dispose()

if ($EndPage -le 0 -or $EndPage -gt $totalPages) { $EndPage = $totalPages }
Write-Output "PDF_TOTAL_PAGES=$totalPages | TARGET_RANGE=$StartPage..$EndPage | WORKERS=$Workers"

# Load already completed pages if resuming
$donePages = @{}
if (Test-Path $jsonlPath) {
    foreach ($ln in [System.IO.File]::ReadAllLines($jsonlPath, [System.Text.Encoding]::UTF8)) {
        if (-not [string]::IsNullOrWhiteSpace($ln)) {
            try {
                $obj = $ln | ConvertFrom-Json
                if ($obj.status -eq 'ok' -or $obj.status -eq 'empty') {
                    $donePages[[int]$obj.page] = $obj
                }
            } catch {}
        }
    }
}

$pending = @()
for ($p = $StartPage; $p -le $EndPage; $p++) {
    if (-not $donePages.ContainsKey($p)) { $pending += $p }
}
Write-Output "ALREADY_DONE=$($donePages.Count) | PENDING=$($pending.Count)"

if ($pending.Count -gt 0) {
    # Split pending pages into $Workers contiguous chunks so each worker opens the PDF once
    $chunkSize = [math]::Ceiling($pending.Count / [math]::Max(1, $Workers))
    $chunks = @()
    for ($i = 0; $i -lt $pending.Count; $i += $chunkSize) {
        $endIdx = [math]::Min($i + $chunkSize - 1, $pending.Count - 1)
        $chunks += ,@($pending[$i..$endIdx])
    }

    $workerScript = {
        param($PdfPath, $PageNums, $RenderWidth)
        Add-Type -AssemblyName System.Runtime.WindowsRuntime
        $asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
        $asTaskAction  = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
        function AwaitOp($WinRtTask, $ResultType) {
            $netTask = $asTaskGeneric.MakeGenericMethod($ResultType).Invoke($null, @($WinRtTask))
            $netTask.Wait(-1) | Out-Null
            return $netTask.Result
        }
        function AwaitAct($WinRtTask) {
            $netTask = $asTaskAction.Invoke($null, @($WinRtTask))
            $netTask.Wait(-1) | Out-Null
        }

        $null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
        $null = [Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf, ContentType = WindowsRuntime]
        $null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]
        $null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType = WindowsRuntime]
        $null = [Windows.Graphics.Imaging.SoftwareBitmap, Windows.Graphics.Imaging, ContentType = WindowsRuntime]
        $null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
        $null = [Windows.Globalization.Language, Windows.Globalization, ContentType = WindowsRuntime]

        $fs = [System.IO.File]::OpenRead($PdfPath)
        $ras = [System.IO.WindowsRuntimeStreamExtensions]::AsRandomAccessStream($fs)
        $pdf = AwaitOp ([Windows.Data.Pdf.PdfDocument]::LoadFromStreamAsync($ras)) ([Windows.Data.Pdf.PdfDocument])
        $lang = New-Object Windows.Globalization.Language("de-DE")
        $ocr  = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage($lang)

        $results = New-Object System.Collections.ArrayList
        foreach ($pNum in $PageNums) {
            $attempt = 0
            $rec = $null
            while ($attempt -lt 3 -and ($null -eq $rec -or $rec.status -eq 'failed')) {
                $attempt++
                try {
                    $page = $pdf.GetPage([uint32]($pNum - 1))
                    $stream = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
                    $opts = New-Object Windows.Data.Pdf.PdfPageRenderOptions
                    $opts.DestinationWidth = [uint32]$RenderWidth
                    AwaitAct ($page.RenderToStreamAsync($stream, $opts))
                    $decoder = AwaitOp ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
                    $bmp = AwaitOp ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
                    $res = AwaitOp ($ocr.RecognizeAsync($bmp)) ([Windows.Media.Ocr.OcrResult])
                    $linesArr = @($res.Lines | ForEach-Object { $_.Text })
                    $fullText = ($linesArr -join "`n").Trim()
                    $bmp.Dispose(); $stream.Dispose(); $page.Dispose()

                    $words = if ($fullText.Length -gt 0) { ($fullText -split '\s+').Count } else { 0 }
                    $umlauts = ([regex]::Matches($fullText, '[äöüßÄÖÜ]')).Count
                    $st = if ($fullText.Length -gt 0) { 'ok' } else { 'empty' }
                    $rec = [PSCustomObject]@{
                        page      = [int]$pNum
                        status    = $st
                        attempts  = $attempt
                        chars     = $fullText.Length
                        words     = $words
                        lineCount = $linesArr.Count
                        umlauts   = $umlauts
                        text      = $fullText
                        error     = $null
                    }
                } catch {
                    $rec = [PSCustomObject]@{
                        page      = [int]$pNum
                        status    = 'failed'
                        attempts  = $attempt
                        chars     = 0
                        words     = 0
                        lineCount = 0
                        umlauts   = 0
                        text      = ''
                        error     = $_.Exception.Message
                    }
                }
            }
            [void]$results.Add($rec)
        }
        $fs.Dispose()
        return $results
    }

    $pool = [runspacefactory]::CreateRunspacePool(1, [math]::Min($Workers, $chunks.Count))
    $pool.Open()
    $handles = @()
    foreach ($chunk in $chunks) {
        $ps = [powershell]::Create()
        $ps.RunspacePool = $pool
        [void]$ps.AddScript($workerScript).AddArgument($PdfPath).AddArgument($chunk).AddArgument($RenderWidth)
        $handles += [PSCustomObject]@{ PS = $ps; Async = $ps.BeginInvoke() }
    }

    foreach ($h in $handles) {
        $resList = $h.PS.EndInvoke($h.Async)
        foreach ($r in $resList) {
            $donePages[[int]$r.page] = $r
        }
        $h.PS.Dispose()
    }
    $pool.Close()
    $pool.Dispose()
}

# Write sorted JSONL (UTF-8 without BOM) and ingestion_tracker.json
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$sortedKeys = @($donePages.Keys | Sort-Object)
$sw = New-Object System.IO.StreamWriter($jsonlPath, $false, $utf8NoBom)
$okCount = 0; $emptyCount = 0; $failCount = 0; $totalChars = 0; $totalUmlauts = 0
$failedList = @(); $emptyList = @()
foreach ($k in $sortedKeys) {
    $r = $donePages[$k]
    $sw.WriteLine(($r | ConvertTo-Json -Compress))
    if ($r.status -eq 'ok') { $okCount++; $totalChars += $r.chars; $totalUmlauts += $r.umlauts }
    elseif ($r.status -eq 'empty') { $emptyCount++; $emptyList += $k }
    else { $failCount++; $failedList += $k }
}
$sw.Close()

$tracker = [PSCustomObject]@{
    sourceFile    = $PdfPath
    totalPages    = $totalPages
    processed     = $sortedKeys.Count
    okPages       = $okCount
    emptyPages    = $emptyCount
    failedPages   = $failCount
    emptyList     = $emptyList
    failedList    = $failedList
    totalChars    = $totalChars
    totalUmlauts  = $totalUmlauts
    coveragePct   = [math]::Round(($sortedKeys.Count / [math]::Max(1, $totalPages)) * 100, 2)
    completedAt   = (Get-Date).ToString("o")
}
[System.IO.File]::WriteAllText($trackerPath, ($tracker | ConvertTo-Json -Depth 4), $utf8NoBom)
Write-Output ($tracker | ConvertTo-Json -Compress)
