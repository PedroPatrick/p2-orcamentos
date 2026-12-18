# Orçamentos P2 Elétrica

Aplicativo de orçamentos elétricos para o celular. Funciona sem internet depois de instalado.

## Instalar no iPhone
1. Abra o endereço do aplicativo no **Safari**.
2. Toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.
3. Abra sempre pelo ícone. A partir daí funciona sem internet.

Os dados (preços, clientes, aprovados e agenda) ficam só no telefone.
Use a aba **Backup** para exportar e importar.

## Publicar uma nova versão
Mude o número da versão nos dois arquivos, sempre juntos:
- `sw.js`: `const VERSION = '...'`
- `index.html`: `var APP_VER='...'`

Quando o telefone tiver internet, o aplicativo mostra "Nova versão do aplicativo disponível".
