# Changelog

## v7.0
- Usunięto WebLLM i WebGPU z głównej ścieżki działania.
- Dodano Transformers.js 3.8.1 i Qwen2.5-0.5B-Instruct przez ONNX Runtime WebAssembly.
- Wymuszono CPU/WASM i pojedynczy wątek dla większej zgodności.
- Przeniesiono model do dedykowanego Web Workera, aby interfejs nie blokował się podczas generowania.
- Dodano czytelniejsze komunikaty dla błędów sieci i pamięci.
