$urls = @{
    "hero-bg.jpg" = "https://image.pollinations.ai/prompt/dark%20luxury%20whisky%20bar%20cinematic%20lighting%20texture%20wood%20leather%20bokeh?width=1920&height=1080&nologo=true&seed=42"
    "whisky-1.jpg" = "https://image.pollinations.ai/prompt/bottle%20of%20lagavulin%2016%20whisky%20dark%20moody%20lighting%20wood%20texture%20cinemetic?width=800&height=1000&nologo=true&seed=101"
    "whisky-2.jpg" = "https://image.pollinations.ai/prompt/bottle%20of%20macallan%2025%20whisky%20dark%20moody%20lighting%20wood%20texture%20cinematic?width=800&height=1000&nologo=true&seed=102"
    "whisky-3.jpg" = "https://image.pollinations.ai/prompt/bottle%20of%20glenfiddich%2021%20whisky%20dark%20moody%20lighting%20wood%20texture%20cinematic?width=800&height=1000&nologo=true&seed=103"
    "whisky-4.jpg" = "https://image.pollinations.ai/prompt/bottle%20of%20ardbeg%20whisky%20dark%20smoky%20lighting%20wood%20texture%20cinematic?width=800&height=1000&nologo=true&seed=104"
    "whisky-5.jpg" = "https://image.pollinations.ai/prompt/bottle%20of%20yamazaki%20whisky%20dark%20elegant%20lighting%20wood%20texture%20cinematic?width=800&height=1000&nologo=true&seed=105"
    "whisky-6.jpg" = "https://image.pollinations.ai/prompt/bottle%20of%20highland%20park%20whisky%20dark%20moody%20lighting%20wood%20texture%20cinematic?width=800&height=1000&nologo=true&seed=106"
    "event-1.jpg" = "https://image.pollinations.ai/prompt/whisky%20tasting%20event%20glasses%20on%20table%20dark%20moody%20lighting%20cinematic?width=800&height=500&nologo=true&seed=201"
    "event-2.jpg" = "https://image.pollinations.ai/prompt/japanese%20whisky%20tasting%20event%20dark%20moody%20lighting%20cinematic?width=800&height=500&nologo=true&seed=202"
    "event-3.jpg" = "https://image.pollinations.ai/prompt/whisky%20chocolate%20pairing%20event%20dark%20moody%20lighting%20cinematic?width=800&height=500&nologo=true&seed=203"
    "store-1.jpg" = "https://image.pollinations.ai/prompt/luxury%20whisky%20boutique%20interior%20dark%20moody%20lighting%20cinematic?width=800&height=500&nologo=true&seed=301"
    "store-2.jpg" = "https://image.pollinations.ai/prompt/classic%20whisky%20boutique%20interior%20dark%20moody%20lighting%20cinematic?width=800&height=500&nologo=true&seed=302"
    "store-3.jpg" = "https://image.pollinations.ai/prompt/modern%20whisky%20boutique%20interior%20dark%20moody%20lighting%20cinematic?width=800&height=500&nologo=true&seed=303"
}

$dest = "d:\renderbyte\peatwhisky\images"
if (-not (Test-Path $dest)) { New-Item -ItemType Directory -Path $dest }

foreach ($name in $urls.Keys) {
    try {
        $url = $urls[$name]
        $path = Join-Path $dest $name
        Write-Host "Downloading $name..."
        Invoke-WebRequest -Uri $url -OutFile $path -UseBasicParsing
    } catch {
        Write-Error "Failed to download $name : $_"
    }
}
Write-Host "Download script finished."
