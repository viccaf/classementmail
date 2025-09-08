{
  "name": "Agent Gmail avec LLaMA",
  "nodes": [
    {
      "parameters": {
        "operation": "getAll",
        "resource": "message",
        "returnAll": true
      },
      "name": "Gmail Get Mails",
      "type": "n8n-nodes-base.gmail",
      "typeVersion": 1,
      "credentials": {
        "gmailApi": {
          "user": "={{$env.GMAIL_USER}}",
          "password": "={{$env.GMAIL_APP_PASSWORD}}"
        }
      }
    },
    {
      "parameters": {
        "functionCode": "const { classifyMail } = require('/app/llama-classifier.js');\nconst labels = JSON.parse(process.env.LABELS);\n\nreturn Promise.all(items.map(async (item) => {\n  const mail = item.json;\n  const label = await classifyMail(mail.snippet, labels);\n  return { json: { ...mail, classification: label } };\n}));"
      },
      "name": "Classify Mails",
      "type": "n8n-nodes-base.function",
      "typeVersion": 1
    },
    {
      "parameters": {
        "operation": "modify",
        "resource": "message",
        "messageId": "={{$json[\"id\"]}}",
        "addLabelIds": "={{$json[\"classification\"]}}"
      },
      "name": "Gmail Add Label",
      "type": "n8n-nodes-base.gmail",
      "typeVersion": 1,
      "credentials": {
        "gmailApi": {
          "user": "={{$env.GMAIL_USER}}",
          "password": "={{$env.GMAIL_APP_PASSWORD}}"
        }
      }
    },
    {
      "parameters": {
        "functionCode": "const { generateExcel } = require('/app/excel-writer.js');\nconst mails = items.map(i => i.json);\nconst outputPath = generateExcel(mails);\nreturn [{ json: { excelPath: outputPath } }];"
      },
      "name": "Generate Excel",
      "type": "n8n-nodes-base.function",
      "typeVersion": 1
    }
  ],
  "connections": {
    "Gmail Get Mails": {
      "main": [
        [{ "node": "Classify Mails", "type": "main", "index": 0 }]
      ]
    },
    "Classify Mails": {
      "main": [
        [{ "node": "Gmail Add Label", "type": "main", "index": 0 }]
      ]
    },
    "Gmail Add Label": {
      "main": [
        [{ "node": "Generate Excel", "type": "main", "index": 0 }]
      ]
    }
  }
}
