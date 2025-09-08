import fetch from "node-fetch";

export async function classifyMail(mailSnippet, labels) {
  const llamaEndpoint = process.env.LLAMA_API_URL;

  const response = await fetch(llamaEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: `Classe ce mail parmi ces catégories: ${labels.join(", ")}. Contenu du mail : ${mailSnippet}`
    }),
  });

  const data = await response.json();
  return data.label; // Le modèle renvoie le label choisi
}
