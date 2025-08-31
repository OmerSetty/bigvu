export async function translate({text, to}: { text: string; to: string }) {
  const url = "https://google-translate113.p.rapidapi.com/api/v1/translator/text";
  const options = {
    method: 'POST',
    headers: {
      'x-rapidapi-key': 'ccefae3548msh1b68b841b6ca9f7p1a7a77jsn99cbf13f6f4c',
      'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: 'auto',
      to,
      text
    })
  };
  const res = await fetch(url, options);

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();

  return json.trans ?? json.translation ?? "";
}
