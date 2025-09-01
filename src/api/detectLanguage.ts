export async function detectLanguage(text: string) {
  const url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/detect-language';
  const options = {
      method: 'POST',
      headers: {
          'x-rapidapi-key': 'ccefae3548msh1b68b841b6ca9f7p1a7a77jsn99cbf13f6f4c',
          'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
          'Content-Type': 'application/json'
      },
      body: JSON.stringify({text})
  };
  const response = await fetch(url, options);
  console.log({response});
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const res = await response.text();
  console.log({res});
  const jsonObj = JSON.parse(res);
  console.log({jsonObj});
  console.log(jsonObj['source_lang']);

  return jsonObj['source_lang'];
}
