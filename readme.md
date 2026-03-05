# Atividade Aula 02 - Tipos Primitivos e Escopo Léxico

## 📋 Descrição

Este projeto contém uma atividade prática sobre conceitos fundamentais de JavaScript, incluindo **tipos primitivos**, **operadores**, **escopo léxico** e **assincronismo**.

## 📁 Estrutura

```
unifaat2026-dw-02-node-tipos-primitivos-escopo-lexico/
├── atividade-aula02.js
└── README.md
```

## 📚 Conteúdo da Atividade

O arquivo `atividade-aula02.js` contém 8 seções principais:

### 1) **Tipos Primitivos**
- Declaração de variáveis para cada tipo: `string`, `number`, `boolean`, `undefined`, `null`, `bigint`, `symbol`
- Uso do operador `typeof` em cada tipo
- Observação especial: `typeof null` retorna `"object"` (bug histórico do JavaScript)

### 2) **BigInt e Symbol**
- Criação de números grandes com `n`
- Criação e comparação de `Symbol`
- Demonstração que dois `Symbol` com mesmo nome são diferentes

### 3) **Operadores Matemáticos, Lógicos e Comparação**
- Operadores matemáticos: `+`, `-`
- Operadores lógicos: `&&`, `||`
- Operadores de comparação: `==`, `===`, `>`
- Comparação entre `==` (com conversão) e `===` (sem conversão)

### 4) **Concatenação e Conversão Dinâmica**
- Concatenação automática: `2 + "2"` = `"22"`
- Conversão de tipo: `2 + (+"2")` = `4`
- Exemplos adicionais de concatenação

### 5) **Escopo Léxico e Blocos**
- Blocos isolados `{}` sem função
- Variáveis não acessam de dentro para fora
- Variáveis de fora acessam de dentro
- `var` vaza do escopo de bloco (permissividade)

### 6) **Shadowing com const**
- Demonstração de variável externa
- Shadowing dentro de um bloco (redeclaração)
- Confirmação que a variável externa não foi alterada

### 7) **Imutabilidade**
- Strings são imutáveis em JavaScript
- `toUpperCase()` sem reatribuição não muda a original
- Com reatribuição, cria nova string

### 8) **Assincronismo com setTimeout**
- Exemplo clássico: `A` → `setTimeout(B)` → `C`
- Ordem de execução: A, C, B (B entra na fila de eventos)
- Exemplo com múltiplos timeouts (0ms e 100ms)

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado (versão 12 ou superior)

### Passos

1. Abra o terminal na pasta do projeto:

```bash
cd c:\Users\wesll\unifaat2026-dw-02-node-tipos-primitivos-escopo-lexico
```

2. Execute o arquivo:

```bash
node atividade-aula02.js
```

3. A saída mostrará todas as 8 seções com:
   - Títulos explicativos
   - Valores impressos no console
   - Comentários com resultados esperados

## 💡 Exemplos de Saída

```
== 1) Tipos primitivos ==
string
number
boolean
undefined
object
bigint
symbol

== 2) BigInt e Symbol ==
BigInt: 999999999999999999999n
Tipo do BigInt: bigint
simbolo1 === simbolo2: false
Tipo do Symbol: symbol

...
```

## 📝 Notas Importantes

- **typeof null retorna "object"**: Este é um bug histórico do JavaScript que nunca foi corrigido por questões de compatibilidade
- **var vs let/const**: `var` tem escopo de função, enquanto `let` e `const` têm escopo de bloco
- **Symbol é único**: Cada `Symbol` criado é único, mesmo com o mesmo parâmetro
- **setTimeout não bloqueia**: As callbacks de `setTimeout` entram na fila de eventos e são executadas após o código síncrono

## 🎓 Objetivo da Atividade

Esta atividade visa consolidar o conhecimento sobre:
- Tipos de dados primitivos em JavaScript
- Comportamento de operadores
- Escopo léxico e block scope
- Imutabilidade de strings
- Assincronismo básico com callbacks

## ✅ Checklist

- [x] Todos os 8 tópicos implementados
- [x] Arquivo único (atividade-aula02.js)
- [x] Comentários explicativos em cada saída
- [x] Sem bibliotecas externas (apenas Node.js + JavaScript)
- [x] Código em português
- [x] README.md documentado

## 📞 Autor

Atividade proposta para a disciplina de Desenvolvimento Web - UNIFAAT 2026# Unifaat 2026 — Desenvolvimento Web

## Aula 02 — Node.js: Tipos primitivos, escopo léxico e imutabilidade  
Exemplos práticos para rodar no terminal com `node`.

### Estrutura do projeto

    .
    ├─ 01-escopo.js
    ├─ 02-tipos.js
    ├─ 03-operadores.js
    └─ 04-event-loop.js

Cada arquivo é independente e pode ser executado sozinho.

### Requisitos

- Node.js 24

Para conferir:

    node -v

### Como executar

Na pasta do projeto:

    node 01-escopo.js
    node 02-tipos.js
    node 03-operadores.js
    node 04-event-loop.js

### Objetivo da aula

- Entender escopo léxico e como `{}` define blocos
- Ver diferenças entre `var`, `let` e `const`
- Reconhecer tipos primitivos e usar `typeof`
- Entender `bigint` e `symbol`
- Praticar operadores matemáticos, lógicos e de comparação
- Visualizar assincronismo no Node com `setTimeout` e a ideia de fila no event loop
