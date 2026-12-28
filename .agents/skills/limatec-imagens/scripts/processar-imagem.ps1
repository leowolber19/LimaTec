<#
.SYNOPSIS
  Normaliza imagens da LimaTec para as dimensoes exatas de Instagram, Status do WhatsApp e Banners,
  com opcao de sobrepor (carimbar) o logotipo oficial transparente em alta nitidez — sem dependencias npm ou Python.

.PARAMETER Entrada
  Caminho de um arquivo de imagem (.png/.jpg/.jpeg) ou pasta contendo imagens.

.PARAMETER Saida
  Caminho do arquivo final (.jpg ou .png) ou pasta de destino.

.PARAMETER Formato
  feed     -> 1080x1350 (4:5 - Instagram Feed e Carrossel)
  story    -> 1080x1920 (9:16 - Instagram Story, Reels e Status do WhatsApp)
  quadrado -> 1080x1080 (1:1 - Post quadrado, Avatar ou Capa de Destaque)
  banner   -> 1200x630  (1.91:1 - Open Graph, previa de link e banner horizontal)

.PARAMETER Modo
  estender -> (Padrao) Redimensiona sem cortar nenhum texto/elemento e estende as bordas linha a linha (edge-clamp),
              preservando o fundo #141213 e barras horizontais #FFF212 continuas.
  cortar   -> Preenche todo o quadro cortando o excesso centralizado (ideal para fotografias reais de obras).

.PARAMETER CarimbarLogo
  nenhum   -> (Padrao) Mantem a imagem como esta.
  escuro   -> Sobrepoe resources/logo-escuro.png (hexagono grafite com contorno claro + raio #FFF212, para fundos escuros).
  claro    -> Sobrepoe resources/logo.png (hexagono grafite sem contorno externo + raio #FFF212, para fundos claros).

.PARAMETER PosicaoLogo
  Posicao do carimbo quando CarimbarLogo != 'nenhum':
  topo-esquerdo (padrao), topo-direito, topo-centro, rodape-esquerdo, rodape-direito.
  Em formato 'story', aplica automaticamente margem segura de 260px no topo e 310px no rodape.

.PARAMETER AlturaLogo
  Altura em pixels do logotipo carimbado (padrao: 88).

.PARAMETER Qualidade
  Qualidade JPEG de 1 a 100 quando o arquivo de saida for .jpg/.jpeg (padrao: 93). Se a saida terminar em .png, salva em PNG.
#>
param(
  [Parameter(Mandatory = $true)][string]$Entrada,
  [Parameter(Mandatory = $true)][string]$Saida,
  [ValidateSet('feed', 'story', 'quadrado', 'banner')][string]$Formato = 'feed',
  [ValidateSet('estender', 'cortar')][string]$Modo = 'estender',
  [ValidateSet('nenhum', 'escuro', 'claro')][string]$CarimbarLogo = 'nenhum',
  [ValidateSet('topo-esquerdo', 'topo-direito', 'topo-centro', 'rodape-esquerdo', 'rodape-direito')][string]$PosicaoLogo = 'topo-esquerdo',
  [ValidateRange(24, 500)][int]$AlturaLogo = 88,
  [ValidateRange(50, 100)][int]$Qualidade = 93
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

if (-not ('LimaTecEdgeClamp' -as [type])) {
  $cs = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class LimaTecEdgeClamp {
    public static void ClampHorizontal(Bitmap canvas, Bitmap scaled, int offX, int offY) {
        int cw = canvas.Width;
        int ch = canvas.Height;
        int sw = scaled.Width;
        int sh = scaled.Height;

        BitmapData cData = canvas.LockBits(new Rectangle(0, 0, cw, ch), ImageLockMode.ReadWrite, PixelFormat.Format24bppRgb);
        BitmapData sData = scaled.LockBits(new Rectangle(0, 0, sw, sh), ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);

        int cStride = Math.Abs(cData.Stride);
        int sStride = Math.Abs(sData.Stride);
        byte[] cBuf = new byte[cStride * ch];
        byte[] sBuf = new byte[sStride * sh];

        Marshal.Copy(cData.Scan0, cBuf, 0, cBuf.Length);
        Marshal.Copy(sData.Scan0, sBuf, 0, sBuf.Length);

        int inset = Math.Min(6, Math.Max(0, (sw / 2) - 1));

        for (int y = 0; y < sh; y++) {
            int py = offY + y;
            if (py < 0 || py >= ch) continue;
            int sRow = y * sStride;
            int cRow = py * cStride;

            int leftSample = sRow + inset * 3;
            byte bL = sBuf[leftSample], gL = sBuf[leftSample + 1], rL = sBuf[leftSample + 2];
            int rightSample = sRow + (sw - 1 - inset) * 3;
            byte bR = sBuf[rightSample], gR = sBuf[rightSample + 1], rR = sBuf[rightSample + 2];

            for (int x = 0; x < offX + inset; x++) {
                int ci = cRow + x * 3;
                cBuf[ci] = bL; cBuf[ci + 1] = gL; cBuf[ci + 2] = rL;
            }
            for (int x = offX + sw - inset; x < cw; x++) {
                int ci = cRow + x * 3;
                cBuf[ci] = bR; cBuf[ci + 1] = gR; cBuf[ci + 2] = rR;
            }
        }

        if (offY > 0 && offX > 0) {
            int tl = inset * 3;
            byte bTL = sBuf[tl], gTL = sBuf[tl + 1], rTL = sBuf[tl + 2];
            int tr = (sw - 1 - inset) * 3;
            byte bTR = sBuf[tr], gTR = sBuf[tr + 1], rTR = sBuf[tr + 2];
            int bl = (sh - 1) * sStride + inset * 3;
            byte bBL = sBuf[bl], gBL = sBuf[bl + 1], rBL = sBuf[bl + 2];
            int br = (sh - 1) * sStride + (sw - 1 - inset) * 3;
            byte bBR = sBuf[br], gBR = sBuf[br + 1], rBR = sBuf[br + 2];

            for (int y = 0; y < offY; y++) {
                int cRow = y * cStride;
                for (int x = 0; x < offX + inset; x++) { int ci = cRow + x * 3; cBuf[ci] = bTL; cBuf[ci + 1] = gTL; cBuf[ci + 2] = rTL; }
                for (int x = offX + sw - inset; x < cw; x++) { int ci = cRow + x * 3; cBuf[ci] = bTR; cBuf[ci + 1] = gTR; cBuf[ci + 2] = rTR; }
            }
            for (int y = offY + sh; y < ch; y++) {
                int cRow = y * cStride;
                for (int x = 0; x < offX + inset; x++) { int ci = cRow + x * 3; cBuf[ci] = bBL; cBuf[ci + 1] = gBL; cBuf[ci + 2] = rBL; }
                for (int x = offX + sw - inset; x < cw; x++) { int ci = cRow + x * 3; cBuf[ci] = bBR; cBuf[ci + 1] = gBR; cBuf[ci + 2] = rBR; }
            }
        }

        Marshal.Copy(cBuf, 0, cData.Scan0, cBuf.Length);
        scaled.UnlockBits(sData);
        canvas.UnlockBits(cData);
    }
}
"@
  Add-Type -TypeDefinition $cs -ReferencedAssemblies System.Drawing
}

$dimensoes = switch ($Formato) {
  'feed'     { @{ W = 1080; H = 1350 } }
  'story'    { @{ W = 1080; H = 1920 } }
  'quadrado' { @{ W = 1080; H = 1080 } }
  'banner'   { @{ W = 1200; H = 630 } }
}

$targetW = $dimensoes.W
$targetH = $dimensoes.H

$pastaSkill = Split-Path -Parent $PSScriptRoot
$arquivoLogo = switch ($CarimbarLogo) {
  'escuro' { Join-Path $pastaSkill 'resources\logo-escuro.png' }
  'claro'  { Join-Path $pastaSkill 'resources\logo.png' }
  default  { $null }
}

if ($arquivoLogo -and -not (Test-Path $arquivoLogo)) {
  throw "Arquivo de logo nao encontrado em: $arquivoLogo"
}

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' } | Select-Object -First 1
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$Qualidade)

function Processar-Arquivo {
  param([string]$Origem, [string]$Destino)

  $pastaDestino = Split-Path -Parent $Destino
  if ($pastaDestino -and -not (Test-Path $pastaDestino)) {
    New-Item -ItemType Directory -Force -Path $pastaDestino | Out-Null
  }

  $src = [System.Drawing.Bitmap]::new($Origem)
  $canvas = [System.Drawing.Bitmap]::new($targetW, $targetH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
  $scaled = $null

  try {
    if ($Modo -eq 'cortar') {
      $scale = [Math]::Max($targetW / $src.Width, $targetH / $src.Height)
      $drawW = [int][Math]::Ceiling($src.Width * $scale)
      $drawH = [int][Math]::Ceiling($src.Height * $scale)
      $offX = [int][Math]::Floor(($targetW - $drawW) / 2)
      $offY = [int][Math]::Floor(($targetH - $drawH) / 2)

      $g = [System.Drawing.Graphics]::FromImage($canvas)
      try {
        $g.Clear([System.Drawing.Color]::FromArgb(20, 18, 19))
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.DrawImage($src, $offX, $offY, $drawW, $drawH)
      } finally {
        $g.Dispose()
      }
    } else {
      $scale = [Math]::Min($targetW / $src.Width, $targetH / $src.Height)
      $drawW = [Math]::Min($targetW, [int][Math]::Round($src.Width * $scale))
      $drawH = [Math]::Min($targetH, [int][Math]::Round($src.Height * $scale))
      $offX = [int][Math]::Floor(($targetW - $drawW) / 2)
      $offY = [int][Math]::Floor(($targetH - $drawH) / 2)

      $scaled = [System.Drawing.Bitmap]::new($drawW, $drawH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
      $gs = [System.Drawing.Graphics]::FromImage($scaled)
      try {
        $gs.Clear([System.Drawing.Color]::FromArgb(20, 18, 19))
        $gs.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $gs.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $gs.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $gs.DrawImage($src, 0, 0, $drawW, $drawH)
      } finally {
        $gs.Dispose()
      }

      $gc = [System.Drawing.Graphics]::FromImage($canvas)
      try {
        $gc.Clear([System.Drawing.Color]::FromArgb(20, 18, 19))
        if ($offY -gt 0) {
          $topStrip = New-Object System.Drawing.Rectangle(0, 0, $drawW, 1)
          $gc.DrawImage($scaled, (New-Object System.Drawing.Rectangle($offX, 0, $drawW, $offY)), $topStrip, [System.Drawing.GraphicsUnit]::Pixel)
          $botY = $offY + $drawH
          $botH = $targetH - $botY
          if ($botH -gt 0) {
            $botStrip = New-Object System.Drawing.Rectangle(0, ($drawH - 1), $drawW, 1)
            $gc.DrawImage($scaled, (New-Object System.Drawing.Rectangle($offX, $botY, $drawW, $botH)), $botStrip, [System.Drawing.GraphicsUnit]::Pixel)
          }
        }
        $gc.DrawImageUnscaled($scaled, $offX, $offY)
      } finally {
        $gc.Dispose()
      }

      if ($offX -gt 0) {
        [LimaTecEdgeClamp]::ClampHorizontal($canvas, $scaled, $offX, $offY)
      }
    }

    if ($arquivoLogo) {
      $logoBmp = [System.Drawing.Bitmap]::new($arquivoLogo)
      $gl = [System.Drawing.Graphics]::FromImage($canvas)
      try {
        $gl.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $gl.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $gl.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

        $logoH = $AlturaLogo
        $logoW = [int][Math]::Round($logoBmp.Width * ($logoH / [double]$logoBmp.Height))
        $margemX = 64
        $margemTopo = if ($Formato -eq 'story') { 260 } else { 56 }
        $margemBase = if ($Formato -eq 'story') { 310 } else { 56 }

        $lx = switch ($PosicaoLogo) {
          'topo-esquerdo'   { $margemX }
          'rodape-esquerdo' { $margemX }
          'topo-direito'    { $targetW - $margemX - $logoW }
          'rodape-direito'  { $targetW - $margemX - $logoW }
          'topo-centro'     { [int][Math]::Round(($targetW - $logoW) / 2) }
        }
        $ly = switch ($PosicaoLogo) {
          'topo-esquerdo'   { $margemTopo }
          'topo-direito'    { $margemTopo }
          'topo-centro'     { $margemTopo }
          'rodape-esquerdo' { $targetH - $margemBase - $logoH }
          'rodape-direito'  { $targetH - $margemBase - $logoH }
        }

        $gl.DrawImage($logoBmp, $lx, $ly, $logoW, $logoH)
      } finally {
        $gl.Dispose()
        $logoBmp.Dispose()
      }
    }

    $ext = [System.IO.Path]::GetExtension($Destino).ToLowerInvariant()
    if ($ext -eq '.png') {
      $canvas.Save($Destino, [System.Drawing.Imaging.ImageFormat]::Png)
      $arqSalvo = $Destino
    } else {
      $arqSalvo = [System.IO.Path]::ChangeExtension($Destino, '.jpg')
      $canvas.Save($arqSalvo, $jpegCodec, $encParams)
    }

    Write-Output ("OK | {0} -> {1} ({2}x{3}, modo={4}, logo={5})" -f (Split-Path -Leaf $Origem), $arqSalvo, $targetW, $targetH, $Modo, $CarimbarLogo)
  } finally {
    if ($scaled) { $scaled.Dispose() }
    $canvas.Dispose()
    $src.Dispose()
  }
}

if (-not (Test-Path $Entrada)) {
  throw "Entrada nao encontrada: $Entrada"
}

$item = Get-Item $Entrada
if ($item.PSIsContainer) {
  if (-not (Test-Path $Saida)) {
    New-Item -ItemType Directory -Force -Path $Saida | Out-Null
  }
  $arquivos = Get-ChildItem -Path $Entrada -File | Where-Object { $_.Extension -match '^\.(jpg|jpeg|png)$' } | Sort-Object Name
  if (-not $arquivos) {
    throw "Nenhuma imagem .jpg/.jpeg/.png encontrada em $Entrada"
  }
  foreach ($arq in $arquivos) {
    $destArq = Join-Path $Saida ([System.IO.Path]::ChangeExtension($arq.Name, '.jpg'))
    Processar-Arquivo -Origem $arq.FullName -Destino $destArq
  }
} else {
  $destFinal = if ((Test-Path $Saida) -and (Get-Item $Saida).PSIsContainer) {
    Join-Path $Saida ([System.IO.Path]::ChangeExtension($item.Name, '.jpg'))
  } else {
    $Saida
  }
  Processar-Arquivo -Origem $item.FullName -Destino $destFinal
}
