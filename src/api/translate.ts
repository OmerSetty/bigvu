export async function translate({text, to}: { text: string; to: string }) {
  const url = "https://google-translate113.p.rapidapi.com/api/v1/translator/text";
  const options = {
    method: 'POST',
    headers: {
      'x-rapidapi-key': 'bc04e1b35amshc949376ab164e8ep137971jsn3445b199c6f6',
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
