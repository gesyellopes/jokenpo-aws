# Pedra, Papel e Tesoura API

Jogo simples via API REST. Preparado para AWS SAM.

## Rota
- `POST /play` com body `{ "jogada": "pedra" }`

## Retorno
```json
{
  "resultado": "Você ganhou",
  "jogada_bot": "tesoura"
}
```

## Deploy na AWS
```bash
sam build
sam deploy --guided
```
