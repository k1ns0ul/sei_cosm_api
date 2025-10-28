RPC_SEI=https://sei-m.rpc.n0ok.net:443
RPC_COSMOS=https://cosmos-rpc.publicnode.com

SEI
1. Получить блок по номеру
Endpoint: GET /evm/block/:height

curl -X GET "http://localhost:3000/evm/block/175579871"

Пример ответа:

{
  "height": 175579871,
  "hash": "0xfc7eeeca34e84e75a8c729aa744c4e229f6a1e32c80e67c1c58897fc2bbe4116",
  "parentHash": "0x00962ee5d5adbb9658e93b68fe510c241a226f06d7e85274b743101af2acc352",
  "gasLimit": "10000000",
  "gasUsed": "1033213",
  "size": 19
}

Параметры:

  height (number, required) - Номер блока

Возможные ошибки:

  400 Bad Request - Неверный формат номера блока

  404 Not Found - Блок не найден или недоступен (pruned)

  502 Bad Gateway - Ошибка подключения к RPC

2. Получить транзакцию по хешу
Endpoint: GET /evm/transactions/:hash

Пример запроса:

curl -X GET "http://localhost:3000/evm/transactions/0x77d8a0f110018246c77a6c500ce06c18ce583407a4b4f89a592260b9350240fb"


Пример ответа: 

{
  "hash": "0x77d8a0f110018246c77a6c500ce06c18ce583407a4b4f89a592260b9350240fb",
  "to": "0xCd2152e728Ecc1A10C27e59674E02C2184FB85a2",
  "from": "0x5369a901E761815db753951A687c8a6913adC977",
  "value": "0",
  "input": "0xa6f2ae3a",
  "maxFeePerGas": "3000000000",
  "maxPriorityFeePerGas": "1000000000",
  "gasPrice": "2000388237"
}

Параметры:

  hash (string, required) - Хеш транзакции (формат: 0x + 64 hex символа)

Возможные ошибки:

  400 Bad Request - Неверный формат хеша

  404 Not Found - Транзакция не найдена

  502 Bad Gateway - Ошибка подключения к RPC


Cosmos 

3. Получить блок по номеру
Endpoint: GET /cosmos/block/:height

Пример запроса:

curl -X GET "http://localhost:3000/cosmos/block/28157640"

{
  "height": 28157640,
  "time": "2025-10-27T22:57:23.294233941Z",
  "hash": "474D3B1FB41D71FA42F6AD56FD9630B55FDC7CE9A3C96A60F02785195DBD9BA0",
  "proposedAddress": "31920f9bc3a39b66876cc7d6d5e589e10393bf0e"
}

Параметры:

  height (number, required) - Номер блока

Возможные ошибки:

  400 Bad Request - Неверный формат номера блока
  
  404 Not Found - Блок не найден

  502 Bad Gateway - Ошибка подключения к RPC

4. Получить транзакцию по хешу
Endpoint: GET /cosmos/transactions/:hash

curl -X GET "http://localhost:3000/cosmos/transactions/FDD653017F10E206651585FE2F07C808397D64C3A09A803950CF20FA476FE8B0"

Пример ответа:

{
  "hash": "FDD653017F10E206651585FE2F07C808397D64C3A09A803950CF20FA476FE8B0",
  "height": 28157640,
  "time": "2025-10-27T22:57:23.294233941Z",
  "gasUsed": "712254",
  "gasWanted": "900906",
  "fee": "4505 uatom",
  "sender": "cosmos1w39k8aln2kfkj2h7v2hjee8s47yh22064n525j"
}

Параметры:

  hash (string, required) - Хеш транзакции (64 hex символа, автоматически конвертируется в uppercase)

Возможные ошибки:

  400 Bad Request - Неверный формат хеша

 404 Not Found - Транзакция не найдена

  502 Bad Gateway - Ошибка подключения к RPC