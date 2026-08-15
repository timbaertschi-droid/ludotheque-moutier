$racine = "C:\Users\Tim Baertschi\Desktop\Création de sites Web\ludotheque-moutier"
$prefixe = "http://localhost:8123/"
$types = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".png"  = "image/png"
  ".svg"  = "image/svg+xml"
  ".woff2" = "font/woff2"
  ".json" = "application/json"
}
$ecouteur = New-Object System.Net.HttpListener
$ecouteur.Prefixes.Add($prefixe)
$ecouteur.Start()
Write-Output "Serveur demarre sur $prefixe"
while ($ecouteur.IsListening) {
  $ctx = $ecouteur.GetContext()
  $chemin = [System.Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
  if ($chemin -eq "/" -or $chemin -eq "") { $chemin = "/index.html" }
  if ($chemin -eq "/__stop") { $ctx.Response.Close(); break }
  $fichier = Join-Path $racine ($chemin.TrimStart("/").Replace("/", "\"))
  if (Test-Path -LiteralPath $fichier -PathType Leaf) {
    $ext = [System.IO.Path]::GetExtension($fichier).ToLower()
    $ctx.Response.ContentType = if ($types.ContainsKey($ext)) { $types[$ext] } else { "application/octet-stream" }
    $octets = [System.IO.File]::ReadAllBytes($fichier)
    $ctx.Response.ContentLength64 = $octets.Length
    $ctx.Response.OutputStream.Write($octets, 0, $octets.Length)
  } else {
    $ctx.Response.StatusCode = 404
    $msg = [System.Text.Encoding]::UTF8.GetBytes("404 " + $chemin)
    $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
  }
  $ctx.Response.OutputStream.Close()
}
$ecouteur.Stop()
