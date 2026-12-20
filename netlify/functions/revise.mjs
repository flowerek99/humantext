const MAX_CHARS = 12000;
const ALLOWED_MODES = new Set(["proofread", "clarity", "concise"]);

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export default async (request) => {
  if (request.method !== "POST") {
    return json({ error: "Dozwolone jest wyłącznie żądanie POST." }, 405);
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return json({ error: "Brak konfiguracji OPENAI_API_KEY w ustawieniach Netlify." }, 503);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Nieprawidłowe dane żądania." }, 400);
  }

  const text = typeof payload?.text === "string" ? payload.text.trim() : "";
  const mode = typeof payload?.mode === "string" ? payload.mode : "proofread";

  if (!text) return json({ error: "Pole tekstowe jest puste." }, 400);
  if (text.length > MAX_CHARS) {
    return json({ error: `Limit wynosi ${MAX_CHARS.toLocaleString("pl-PL")} znaków.` }, 413);
  }
  if (!ALLOWED_MODES.has(mode)) return json({ error: "Nieznany tryb redakcji." }, 400);

  const modeInstructions = {
    proofread: "Popraw wyłącznie gramatykę, ortografię, interpunkcję i oczywiste błędy składniowe. Nie zmieniaj znaczenia ani stylu bardziej, niż to konieczne.",
    clarity: "Popraw jasność, spójność i płynność wypowiedzi. Uprość niejasne zdania, ale zachowaj ton, poziom języka i sposób wypowiadania się autora.",
    concise: "Usuń zbędne powtórzenia i skróć rozwlekłe fragmenty, ale zachowaj wszystkie istotne informacje, argumenty i zastrzeżenia. Nie spłaszczaj tekstu."
  };

  const instructions = [
    "Jesteś asystentem redakcyjnym języka polskiego.",
    "Twoim zadaniem jest poprawa jakości tekstu, a nie zmiana autorstwa ani ukrywanie sposobu jego powstania.",
    "Zachowuj sens, fakty, argumenty, cytaty, liczby, nazwy własne i odwołania do źródeł.",
    "Nie dodawaj nowych faktów ani wymyślonych źródeł. Jeśli fragment jest niejasny, popraw go możliwie zachowawczo.",
    "Zachowuj język oryginału oraz zbliżony ton i poziom formalności.",
    "Nie oceniaj, czy tekst napisał człowiek, czy model. Nie próbuj dostosowywać tekstu do wyników detektorów AI.",
    modeInstructions[mode],
    "Zwróć wyłącznie pełną, zredagowaną wersję tekstu — bez wstępu, komentarzy, cudzysłowów i listy zmian."
  ].join("\n");

  const model = process.env.OPENAI_MODEL || "gpt-6.3-astra";

  let apiResponse;
  try {
    apiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        instructions,
        input: text,
        max_output_tokens: 3000,
        store: false
      })
    });
  } catch {
    return json({ error: "Nie udało się połączyć z usługą redakcji. Sprawdź konfigurację i spróbuj ponownie." }, 502);
  }

  const result = await apiResponse.json().catch(() => ({}));
  if (!apiResponse.ok) {
    // Do not return provider diagnostics or credentials to the browser.
    const status = apiResponse.status === 401 || apiResponse.status === 403 ? 502 : 502;
    return json({ error: "Usługa AI odrzuciła żądanie. Sprawdź klucz API, nazwę modelu i ustawienia rozliczeń." }, status);
  }

  const outputText = (result.output || [])
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content || [])
    .filter((item) => item.type === "output_text" && typeof item.text === "string")
    .map((item) => item.text)
    .join("\n")
    .trim();

  if (!outputText) return json({ error: "Model nie zwrócił poprawnego tekstu." }, 502);
  return json({ text: outputText });
};
