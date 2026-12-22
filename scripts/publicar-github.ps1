param([string]$Mensagem = "chore: atualizar CardapIo")
$ErrorActionPreference = "Stop"
git branch -M main
git add .
if (git status --porcelain) {
git commit -m $Mensagem
if ($LASTEXITCODE -ne 0) { throw "Falha no git commit" }
}
git push -u origin main
if ($LASTEXITCODE -ne 0) { throw "Falha no git push" }
