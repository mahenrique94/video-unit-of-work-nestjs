## Descrição

<!-- O que este PR faz e por quê? -->

## Mudanças

<!-- Liste as principais mudanças. -->

-

## Tipo de mudança

- [ ] Nova funcionalidade
- [ ] Correção de bug
- [ ] Refatoração
- [ ] Documentação
- [ ] Configuração, CI ou dependências

## Como testar

<!-- Passos, requisições e resultados esperados (status HTTP, resposta e dados no banco). -->

1.

## Impactos e riscos

<!-- Mudanças no contrato da API, migrations, transações, novas variáveis de ambiente etc. Se não houver, escreva "Nenhum". -->

## Checklist

- [ ] O lint passa sem erros (`npx eslint "{src,apps,libs,test}/**/*.ts"`)
- [ ] O build passa (`npm run build`)
- [ ] O type check passa (`npx tsc --noEmit`)
- [ ] Testei as mudanças manualmente
- [ ] Adicionei ou atualizei testes, ou expliquei por que não são necessários
- [ ] Escritas que precisam ser atômicas usam o `UnitOfWork`, ou não se aplica
- [ ] Atualizei o `README.md`, ou não se aplica
