$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$chrome = Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'
$folder = Join-Path $env:TEMP ("toeic-check-" + [guid]::NewGuid())
New-Item -Type Directory -Path $folder | Out-Null
Copy-Item -Path "$root\*.js","$root\*.css","$root\index.html","$root\assets","$PSScriptRoot\check.js" -Destination $folder -Recurse
$source = Get-Content -LiteralPath "$folder\index.html" -Raw -Encoding UTF8
function Write-TestPage($name,$html) {
    $source.Replace('</head>', $html + '</head>') | Set-Content -LiteralPath "$folder\$name.html" -Encoding UTF8
}
Write-TestPage 'test' '<script src="check.js" defer></script>'
Write-TestPage 'quiz' '<script>document.addEventListener("DOMContentLoaded",()=>launch("challenge"))</script>'
Write-TestPage 'photos' '<script>document.addEventListener("DOMContentLoaded",()=>{document.body.style.cssText="display:grid;grid-template-columns:repeat(5,1fr)";document.body.innerHTML=byPart(1).map(id=>photoMarkup(bank[id])).join("")})</script>'
Write-TestPage 'feedback' '<script>document.addEventListener("DOMContentLoaded",()=>{launch("daily");answer(0);moveTo(1);answer(2)})</script>'
@'
<!DOCTYPE html><style>body{margin:0;display:flex;gap:10px}iframe{border:0;height:950px;flex:none}</style>
<iframe width="390" src="index.html"></iframe>
<iframe width="390" src="quiz.html"></iframe>
<iframe width="320" src="feedback.html"></iframe>
'@ | Set-Content -LiteralPath "$folder\mobile.html" -Encoding UTF8
function Invoke-BrowserCheck($page,$width,$height,$capture) {
    $url = ([System.Uri]"$folder\$page.html").AbsoluteUri
    $profile = Join-Path $folder "browser-$page-$width"
    $arguments = @('--headless=new','--disable-background-networking','--disable-gpu','--no-first-run','--no-default-browser-check',('--user-data-dir="' + $profile + '"'),"--window-size=$width,$height")
    if ($capture) {
        $arguments += '--screenshot="' + $folder + "\$page-$width.png" + '"'
    } else {
        $arguments += '--dump-dom'
    }
    $process = Start-Process -WindowStyle Hidden -FilePath $chrome -ArgumentList ($arguments + $url) -RedirectStandardOutput "$folder\result.txt" -Wait -PassThru
    if ($process.ExitCode -ne 0) {throw "Chrome exited with code $($process.ExitCode)"}
    if (-not $capture) {
        $dom = Get-Content "$folder\result.txt" -Raw -Encoding UTF8
        [regex]::Match($dom,'(?s)<title>(.*?)</title>').Groups[1].Value
        if ($dom -notmatch '<title>PASS') {throw 'Check failed'}
    }
}
$folder
Invoke-BrowserCheck mobile 1120 950 $true
Invoke-BrowserCheck photos 1000 1205 $true
Invoke-BrowserCheck index 1280 860 $true
Invoke-BrowserCheck test 540 844 $false
