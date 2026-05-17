# Corrigir JWT que Aceita Algoritmo 'none'

## Objetivo

Verificação de JWT sem especificar algoritmo aceito, permitindo que atacante envie token com alg:none sem assinatura. Corrija especificando algorithms:['HS256'] no verify.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
