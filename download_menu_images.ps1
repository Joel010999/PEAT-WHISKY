$urls = @{
    "jw-red.png"         = "https://image.pollinations.ai/prompt/bottle%20of%20johnnie%20walker%20red%20label%20whisky%20white%20background%20studio%20shot?width=800&height=1000&nologo=true&seed=501"
    "jw-black.png"       = "https://image.pollinations.ai/prompt/bottle%20of%20johnnie%20walker%20black%20label%20whisky%20white%20background%20studio%20shot?width=800&height=1000&nologo=true&seed=502"
    "chivas-12.png"      = "https://image.pollinations.ai/prompt/bottle%20of%20chivas%20regal%2012%20whisky%20white%20background%20studio%20shot?width=800&height=1000&nologo=true&seed=503"
    "jack-daniels.png"   = "https://image.pollinations.ai/prompt/bottle%20of%20jack%20daniels%20old%20no%207%20whisky%20white%20background%20studio%20shot?width=800&height=1000&nologo=true&seed=504"
    "jameson.png"        = "https://image.pollinations.ai/prompt/bottle%20of%20jameson%20irish%20whiskey%20white%20background%20studio%20shot?width=800&height=1000&nologo=true&seed=505"
    "ballantines.png"    = "https://image.pollinations.ai/prompt/bottle%20of%20ballantines%20finest%20whisky%20white%20background%20studio%20shot?width=800&height=1000&nologo=true&seed=506"
    "glenfiddich-12.png" = "https://image.pollinations.ai/prompt/bottle%20of%20glenfiddich%2012%20whisky%20white%20background%20studio%20shot?width=800&height=1000&nologo=true&seed=507"
    "macallan-12.png"    = "https://image.pollinations.ai/prompt/bottle%20of%20macallan%20double%20cask%2012%20whisky%20white%20background%20studio%20shot?width=800&height=1000&nologo=true&seed=508"
}

$dest = "d:\renderbyte\peatwhisky\images"
if (-not (Test-Path $dest)) { New-Item -ItemType Directory -Path $dest }

foreach ($name in $urls.Keys) {
    try {
        $url = $urls[$name]
        $path = Join-Path $dest $name
        Write-Host "Downloading $name..."
        Invoke-WebRequest -Uri $url -OutFile $path -UseBasicParsing
    }
    catch {
        Write-Error "Failed to download $name : $_"
    }
}
Write-Host "Menu images download finished."
