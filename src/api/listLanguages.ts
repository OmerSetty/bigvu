export type Lang = { code: string; language: string };

const STORAGE_KEY = "gt_langs";

export async function listLanguages(): Promise<Lang[]> {
  const cached = sessionStorage.getItem(STORAGE_KEY);
  if (cached) return JSON.parse(cached);

  const url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/support-languages';
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': 'ccefae3548msh1b68b841b6ca9f7p1a7a77jsn99cbf13f6f4c',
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
