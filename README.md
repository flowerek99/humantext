# HumanText v7 — WebAssembly CPU

## Co zmieniono
Wersja 7 rezygnuje z WebLLM i WebGPU. Model uruchamia się przez Transformers.js + ONNX Runtime WebAssembly na CPU. Powinno to ominąć błędy kompilacji shaderów GPU.

## Silnik
- Model: `onnx-community/Qwen2.5-0.5B-Instruct`
- Backend: `device: "wasm"` (CPU)
- Kwantyzacja: `int8`
- Biblioteka: `@huggingface/transformers` 3.8.1
- Brak klucza API i brak płatnego endpointu.

Modelowy plik INT8 ma około 512 MB; pierwsze uruchomienie wymaga pobrania plików modelu. Przeglądarka może przechować je w cache. CPU będzie wolniejsze od GPU, a model 0.5B ma mniejsze możliwości redakcyjne niż 3B.

## Wdrożenie Netlify
Zastąp poprzednie pliki zawartością tego ZIP-a. Repozytorium powinno mieć:
```
humantext/
├── netlify.toml
└── public/
    ├── index.html
    ├── model-worker.js
    ├── favicon.svg
    └── robots.txt
```
W Netlify ustaw Publish directory `public`, Build command pozostaw pusty, a Base directory puste.

`model-worker.js` musi pozostać w tym samym folderze `public` co `index.html`, ponieważ strona ładuje go pod adresem `/model-worker.js`.

## Przeglądarki i ograniczenia
WebAssembly jest szeroko obsługiwane w nowoczesnych przeglądarkach i nie wymaga WebGPU. Nie można zagwarantować działania na każdej starej przeglądarce ani każdym telefonie. Wymagane są JavaScript modules, Web Workers, WebAssembly, HTTPS i odpowiednia ilość RAM. Urządzenie ze zbyt małą pamięcią może nie uruchomić modelu.

## Prywatność
Tekst jest przetwarzany przez model w przeglądarce na urządzeniu użytkownika. Biblioteka i model są pobierane z CDN / Hugging Face. Treść tekstu nie jest wysyłana do płatnego API.

## Dokumentacja
- Transformers.js pipeline API: https://huggingface.co/docs/transformers.js/en/pipelines
- Qwen2.5-0.5B-Instruct ONNX: https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct
- Quantization dtypes: https://huggingface.co/docs/transformers.js/en/guides/dtypes
- WebAssembly in browser AI: https://web.dev/learn/ai/client-side
