export async function fetchText(url, options = {}, timeoutMs = 12000){
  return Promise.race([
    fetch(url, options).then(async r => ({ r, text: await r.text() })),
    new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')), timeoutMs))
  ]);
}
export async function fetchJSON(url, options = {}, timeoutMs = 12000){
  const { r, text } = await fetchText(url, options, timeoutMs);
  let json = null; try { json = JSON.parse(text); } catch(e) {}
  return { response: r, json, text };
}
