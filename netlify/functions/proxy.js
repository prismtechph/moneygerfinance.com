// netlify/functions/proxy.js
export async function handler(event, context) {
  const scriptURL = "https://script.google.com/macros/s/AKfycbzyB90WWi53NjW8vs2BDlCnM_Na9PtGkV3bcnMWZraB5QElHc_Lvr5Bokvd8xftWgko/exec";

  // Forward query string (e.g., ?action=getDropdowns)
  const targetURL = scriptURL + (event.rawQueryString ? "?" + event.rawQueryString : "");

  const response = await fetch(targetURL, {
    method: event.httpMethod,
    headers: { "Content-Type": "application/json" },
    body: event.httpMethod === "POST" ? event.body : undefined
  });

  const text = await response.text();

  return {
    statusCode: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",   // ✅ Fixes CORS
      "Access-Control-Allow-Headers": "Content-Type"
    },
    body: text
  };
}
