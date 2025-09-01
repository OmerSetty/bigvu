export type Lang = { code: string; language: string };

const STORAGE_KEY = "gt_langs";

export async function listLanguages(): Promise<Lang[]> {
  const cached = sessionStorage.getItem(STORAGE_KEY);
  if (cached) return JSON.parse(cached);

  const url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/support-languages';
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'bc04e1b35amshc949376ab164e8ep137971jsn3445b199c6f6',
      'x-rapidapi-host': 'google-translate113.p.rapidapi.com'
    }
  };
  const res = await fetch(url, options);
	// const res = await response.text();
  
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const jsonObj = await res.json();
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(jsonObj));
  return jsonObj as Lang[];
}
