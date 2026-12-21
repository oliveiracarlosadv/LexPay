<div align="center">

<img src="icons/icon-512.png" alt="Lex Pay" width="128">

# Lex Pay

### Boletos de cobrança pagos somente via Pix. Gratuito, de código aberto e sem servidor.

<br>

<a href="https://oliveiracarlosadv.github.io/LexPay/app/">
  <img src="docs/botao-acesse.svg" alt="Acesse o Lex Pay aqui" width="520">
</a>

<br><br>

**App:** https://oliveiracarlosadv.github.io/LexPay/app/ · **Página do projeto:** https://oliveiracarlosadv.github.io/LexPay/

Funciona no computador e no celular · Não precisa de cadastro · Instala como aplicativo

<br>

🔒 **Nada fica on-line. Seus dados ficam só no seu dispositivo.**

</div>

---

## O que é

O **Lex Pay** é um emissor de **boletos de cobrança via Pix** para quem presta serviços e parcela o pagamento: advogados, contadores, consultores, profissionais de saúde, prestadores em geral.

Você informa o cliente, o valor total e o número de parcelas. O Lex Pay calcula os vencimentos, gera **um boleto em PDF para cada parcela, todos de uma vez**, e cada boleto já traz o **QR Code Pix e o Pix copia e cola com o valor da parcela**. O dinheiro cai direto na sua chave Pix, sem intermediários e sem taxa por boleto.

<div align="center">
  <img src="docs/boleto-exemplo.png" alt="Exemplo de boleto de cobrança Pix gerado pelo Lex Pay" width="620">
  <br><sub>Exemplo de boleto gerado (dados fictícios). <a href="docs/boleto-exemplo.pdf">Ver o PDF</a>.</sub>
</div>

## Seus dados não saem do seu dispositivo

> [!IMPORTANT]
> O Lex Pay **não tem servidor, banco de dados, cadastro nem login**. Ele é só uma página que roda inteira no seu navegador.

- **Perfil, clientes, carnês e histórico** ficam guardados apenas no navegador do aparelho que você usa.
- **Nada é enviado para a internet**: nem para o criador do sistema, nem para o GitHub, nem para terceiros.
- **Os boletos em PDF** são gerados no próprio aparelho e salvos onde você escolher.
- A internet só é usada para abrir o app pela primeira vez. Depois de instalado, ele funciona até sem conexão.

**Por isso, você é o dono e o responsável pelas cópias.** Veja abaixo como fazer backup.

## Como usar em 4 passos

| Passo | O que fazer |
|:---:|---|
| **1** | **Abra o Lex Pay** pelo botão dourado acima. Na primeira vez aparece uma apresentação rápida. |
| **2** | **Preencha o Perfil**: razão social, responsável, CPF/CNPJ, conselho de classe e número, logo, chave Pix, QR Code do Pix (opcional) e endereço do escritório. |
| **3** | **Cadastre o cliente** em *Clientes*: nome, CPF/CNPJ, WhatsApp e endereço. |
| **4** | **Gere a cobrança** em *Cobranças › Nova cobrança*: serviço, valor total, nº de parcelas e 1º vencimento. Clique em **Gerar carnê e emitir boletos em PDF**. Pronto: todos os boletos saem de uma vez. |

Depois é só enviar os PDFs ao cliente (há um botão de **WhatsApp** e um de **Copiar mensagem** com o Pix copia e cola) e marcar cada parcela como **paga** quando o dinheiro entrar.

## Recursos

- **Boleto no padrão de boleto de cobrança**: recibo do pagador, linha de corte e ficha de pagamento com beneficiário, vencimento, nº do documento, instruções, valores e pagador. No lugar do código de barras, o **QR Code Pix**.
- **Emissão em lote, sempre em PDF**: 10 parcelas geram 10 boletos de uma vez, um arquivo por parcela, e o app pergunta onde salvar.
- **Vencimentos automáticos em dia útil**: se a data cair em sábado, domingo ou feriado, ela é **antecipada** para o dia útil anterior. Já considera os feriados nacionais e bancários (incluindo Carnaval, Sexta-feira Santa, Corpus Christi e Consciência Negra) e aceita **feriados locais** cadastrados no Perfil.
- **Pix com valor**: o QR Code é gerado no padrão do Banco Central (BR Code), com o valor da parcela e um identificador único. Se preferir, use a imagem do QR Code fixo do seu banco.
- **Multa e juros** informados nas instruções do boleto.
- **Tributos na cobrança**: ao lançar o valor, o Lex Pay mostra os tributos estimados (no Perfil você informa se é CPF técnico; se for, calcula a alíquota do carnê-leão pela tabela progressiva sobre a sua renda mensal) calculados sobre o montante inteiro, e permite **repassá-los ao cliente**, somando-os à cobrança. O termo de confissão de dívida traz a cláusula do repasse.
- **Aba Tributação**: CBS + IBS, IRPF/IRPJ, INSS e ISS por cliente, conforme o Perfil (CPF técnico ou CNPJ e regime), com as mesmas alíquotas nas cobranças e no Balanço. Exporta planilha para o contador (Excel / CSV).
- **Editar cobrança**: muda cliente, descrição, multa, juros e tributação (com repasse ao cliente) e refaz as parcelas em aberto, sem mexer nas pagas.
- **Saldo devedor com parcela fixa**: ex.: deve R$ 3.242, paga R$ 500 por mês e a última parcela quita o restante (R$ 742). Cada boleto mostra a parcela paga, o saldo devedor e o saldo após o pagamento.
- **Cliente fixo (mensalista)**: cadastre a mensalidade e o dia de vencimento; o app gera os boletos mês a mês e, quando acabar, gera mais 12 com um clique.
- **Atualizar valor em atraso**: calcula multa e juros proporcionais aos dias de atraso até a nova data e emite um boleto atualizado, com o Pix já no novo valor.
- **Recibo de pagamento em PDF**: com valor por extenso, parcela, data do Pix, saldo remanescente e assinatura, em duas vias.
- **Contrato (termo de confissão de dívida) editável, em .docx** (Word, Google Docs, LibreOffice): papel timbrado com o logo e os dados do escritório, qualificação das partes, valor contratado, parcelas, vencimentos, multa, juros e cláusula de título executivo extrajudicial, em uma ou no máximo duas páginas.
- **Balanço financeiro**: entradas, saídas (despesas que você lança), impostos estimados pelo regime tributário e parcelas em atraso, mês a mês, com **planilha para o contador** (abre no Excel) e PDF.
- **Mensagem pronta para o WhatsApp** com a chave Pix cadastrada no perfil.
- **Manual completo dentro do app** (aba Manual): todas as rotinas passo a passo, com busca, impressão e o guia para usar os mesmos dados no PC e no celular por meio do backup.
- **Atualizações automáticas**: ao abrir o Lex Pay com internet, ele já carrega a versão mais nova.
- **Painel**: quanto há a receber, o que está vencido e o que foi recebido no mês.
- **Histórico completo**: cadastros, carnês, boletos emitidos e pagamentos, com busca e filtro.
- **Cópias automáticas numa pasta sua** (Chrome ou Edge no computador).
- **Instala como aplicativo** no celular e no computador, com ícone próprio e funcionamento sem internet.

## Backup e cópias automáticas

Como os dados ficam só no aparelho, **faça backup**. Há duas formas, ambas em **Perfil › Cópias automáticas e backup**:

**1. Pasta de cópias automáticas (computador, Chrome ou Edge)**
Clique em **Escolher pasta** e selecione uma pasta do seu computador. Uma dica: escolha uma pasta já sincronizada com Google Drive, OneDrive ou Dropbox. A partir daí o Lex Pay salva sozinho:

```
Sua pasta/
├── Boletos/
│   └── Nome do Cliente/
│       ├── Boleto 01 de 10 - venc 08-01-2027 - Nome do Cliente.pdf
│       ├── Boleto 02 de 10 - venc 10-02-2027 - Nome do Cliente.pdf
│       └── ...
└── Dados/
    ├── lexpay-backup.json   ← backup completo (perfil, clientes, carnês, histórico)
    ├── clientes.csv         ← abre no Excel
    ├── parcelas.csv
    └── historico.csv
```

Por segurança, o navegador pede para **reconectar a pasta** cada vez que o app é aberto. É só um clique em *Reconectar pasta*.

**2. Backup manual (qualquer aparelho, inclusive celular)**
Clique em **Baixar backup (.json)** e guarde o arquivo. Para levar os dados para outro aparelho, ou recuperá-los, use **Restaurar backup** e escolha esse arquivo.

> [!WARNING]
> Se você limpar os dados do navegador, desinstalar o navegador ou trocar de aparelho **sem backup**, as informações se perdem. Cada aparelho guarda os próprios dados: o que você cadastra no computador não aparece no celular, a não ser que restaure o backup.

## Instalar no celular ou no computador

O Lex Pay é um *web app*: dá para instalar direto do navegador, sem loja de aplicativos. No app, toque em **Instalar no dispositivo** para ver o passo a passo do seu aparelho.

| Aparelho | Como instalar |
|---|---|
| **iPhone / iPad** | Abra no **Safari** › botão **Compartilhar** (quadrado com seta) › **Adicionar à Tela de Início** › **Adicionar** |
| **Android** | Abra no **Chrome** › menu **⋮** › **Instalar app** (ou *Adicionar à tela inicial*) › **Instalar** |
| **Computador** | Abra no **Chrome** ou **Edge** › ícone de instalar no fim da barra de endereço › **Instalar** |

## Perguntas frequentes

<details>
<summary><b>O documento é um boleto bancário?</b></summary>

Não. É um **boleto de cobrança emitido pelo próprio prestador**, com o layout que todo mundo conhece, mas **sem código de barras e sem registro em banco**. O pagamento é feito **somente via Pix**, pelo QR Code ou pelo Pix copia e cola. O próprio documento traz esse aviso, para que o cliente não tente pagar em lotérica ou caixa.
</details>

<details>
<summary><b>O app cobra alguma taxa?</b></summary>

Não. O Lex Pay é gratuito e de código aberto. O Pix vai direto da conta do cliente para a sua chave Pix.
</details>

<details>
<summary><b>Como sei que o cliente pagou?</b></summary>

Confira no extrato do seu banco. Cada QR Code leva um identificador (TXID) com o número do carnê e da parcela, que costuma aparecer no comprovante. Depois marque a parcela como **paga** no Lex Pay.
</details>

<details>
<summary><b>Posso usar no celular e no computador ao mesmo tempo?</b></summary>

Pode, mas cada aparelho guarda os próprios dados, já que nada fica na internet. Para passar os dados de um para o outro, use **Baixar backup** em um e **Restaurar backup** no outro.
</details>

<details>
<summary><b>Os feriados do meu município são considerados?</b></summary>

Os nacionais e bancários já são. Os estaduais e municipais você cadastra em **Perfil › Regras das cobranças › Feriados locais**, no formato `dd/mm` (todo ano) ou `dd/mm/aaaa` (só naquele ano).
</details>

## Para desenvolvedores

O Lex Pay é um único arquivo HTML com JavaScript puro, sem etapa de build.

```
LexPay/
├── index.html            ← o aplicativo inteiro (interface, regras, Pix, PDF)
├── sw.js                 ← funcionamento sem internet (cache dos arquivos do app)
├── manifest.webmanifest  ← instalação como web app
├── favicon.svg           ← ícone (moeda dourada com $)
├── icons/                ← ícones PNG para celular e área de trabalho
└── docs/                 ← imagens e exemplo usados neste README
```

- **Estrutura**: `index.html` é a página de apresentação (landing page com SEO: meta tags, Open Graph, dados estruturados e `sitemap.xml`); o aplicativo fica em `app/index.html`.
- **Rodar localmente**: abra o `app/index.html` no navegador ou sirva a pasta com `python3 -m http.server`.
- **Bibliotecas**: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (QR Code) e [jsPDF](https://github.com/parallax/jsPDF) (PDF), carregadas do cdnjs.
- **Armazenamento**: `localStorage` do navegador e, opcionalmente, a [File System Access API](https://developer.mozilla.org/docs/Web/API/File_System_API) para a pasta de cópias.
- **Pix**: BR Code estático (EMV QRCPS) com valor, TXID e CRC16-CCITT, conforme o Manual de Padrões para Iniciação do Pix do Banco Central.
- **Publicação**: GitHub Pages, servindo a raiz da branch `main`.

Contribuições são bem-vindas: abra uma *issue* ou envie um *pull request*.

## Licença e criador

Desenvolvido por **Lex Tecnologias** · [github.com/oliveiracarlosadv](https://github.com/oliveiracarlosadv)

Distribuído sob a [licença MIT](LICENSE): use, copie, modifique e distribua livremente.

<div align="center">
<br>
<a href="https://oliveiracarlosadv.github.io/LexPay/app/">
  <img src="docs/botao-acesse.svg" alt="Acesse o Lex Pay aqui" width="420">
</a>
</div>
