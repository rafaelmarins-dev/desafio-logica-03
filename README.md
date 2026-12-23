# ⚔️ Escrevendo as Classes de um Jogo
 
Desafio de projeto da [DIO](https://www.dio.me/) feito em JavaScript. Uma classe genérica `Hero` representa os heróis de uma aventura, e cada um ataca de um jeito conforme o seu tipo. O tema é O Senhor dos Anéis, na Batalha do Abismo de Helm.
 
> As mensagens, os tipos de herói e a propriedade `level` foram personalizados, com o aval do professor.
 
## Conceitos usados
 
- Variáveis e operadores
- Estruturas de decisão (`if` / `else if` / `else`)
- Laço de repetição (`for...of`)
- Funções e métodos
- Classes e objetos
- Arrays e template literals
 
## Como funciona
 
Cada herói tem `name`, `age`, `type` e `level`. O método `attack()` exibe a ação do herói, seguida do seu nível e idade.
 
| Tipo | Ataque |
|---|---|
| `mage` | lança um feitiço com a varinha |
| `warrior` | golpeia com a espada |
| `archer` | dispara uma flecha com o arco |
| `dwarf` | ataca das sombras com o machado |
| outros | ataca com os punhos |
 
## Como executar
 
É preciso ter o [Node.js](https://nodejs.org/) instalado.
 
```bash
node index.js
```
 
## Exemplo de saída
 
```text
Battle at Helm's Deep!
 
 
Gandalf the mage casts a spell with his wand.
Gandalf is level 99 and is 2019 years old.
 
Aragorn the warrior swings his sword.
Aragorn is level 85 and is 87 years old.
```
 
## O que aprendi
 
- A classe é o molde: os objetos e o laço ficam fora dela.
- No `constructor`, cada parâmetro precisa ser guardado na propriedade certa.
 
## Autor
 
**Rafael de Oliveira Marins** · [LinkedIn](https://www.linkedin.com/in/raphadesigner)
 