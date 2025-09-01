export async function detectLanguage(text: string) {
  const url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/detect-language';
  const options = {
      method: 'POST',
      headers: {
          'x-rapidapi-key': 'bc04e1b35amshc949376ab164e8ep137971jsn3445b199c6f6',
          'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
          'Content-Type': 'application/json'
      },
      body: JSON.stringify({text})
  };
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const res = await response.text();
  const jsonObj = JSON.parse(res);

  return jsonObj['source_lang'];
}
