# HumanText v6 — lokalny redaktor AI

## Co to jest?
HumanText v6 to redaktor językowy oparty na WebLLM i modelu Qwen2.5 3B. Model działa w przeglądarce użytkownika przez WebGPU. Nie wymaga konta OpenAI ani klucza API.

Funkcje:
- korekta gramatyki i interpunkcji,
- poprawa klarowności i płynności,
- skracanie tekstu bez celowego usuwania ważnych treści,
- zmiana tonu na bardziej formalny,
- porównanie oryginału i wyniku,
- kopiowanie i pobieranie TXT.

To nie jest detektor autorstwa i nie próbuje wpływać na wyniki ZeroGPT ani innych detektorów.

## Wymagania
- aktualny Chrome lub Edge na komputerze,
- działające WebGPU i odpowiednia pamięć GPU,
- dostęp do internetu przy pierwszym uruchomieniu, aby pobrać bibliotekę i model.
- model Qwen2.5-3B-Instruct q4f16_1: szacunkowo około 2,4 GB pamięci GPU według listy modeli WebLLM. Rzeczywiste wymagania zależą od sprzętu i przeglądarki.

Pierwsze uruchomienie pobiera pliki modelu i może potrwać. Przeglądarka może zachować model w cache na kolejne wizyty. Tekst użytkownika jest przetwarzany lokalnie przez model.

## Publikacja na Netlify
1. Rozpakuj ZIP.
2. Prześlij zawartość folderu `HumanText-v6` do głównego katalogu repozytorium GitHub.
3. W Netlify połącz repozytorium.
4. Ustaw Publish directory: `public`.
5. Build command pozostaw puste.
6. Wdróż projekt.

Układ repozytorium:
```
humantext/
├── netlify.toml
└── public/
    ├── index.html
    ├── favicon.svg
    └── robots.txt
```

## Koszty
- Brak płatnego API i brak klucza API.
- Hosting strony może działać w darmowym planie Netlify w granicach limitów planu.
- Model jest pobierany przez przeglądarkę z serwerów dostawcy. Użytkownik zużywa transfer i zasoby swojego komputera.
- To nie jest gwarancja bezkosztowej obsługi nieograniczonego ruchu — limity hostingu nadal obowiązują.

## Ograniczenia
Model może popełnić błędy lub zmienić niuans wypowiedzi. Użytkownik powinien sprawdzić rezultat. Jeśli urządzenie nie obsługuje WebGPU lub ma za mało pamięci, lokalny model może się nie uruchomić.

## Źródła techniczne
- WebLLM: https://github.com/mlc-ai/web-llm
- Lista modeli i szacunkowe wymagania: https://webllm.mlc.ai/models/
- WebGPU w przeglądarce: https://huggingface.co/docs/transformers.js/en/guides/webgpu
