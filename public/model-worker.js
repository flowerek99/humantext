import { pipeline, env } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1";

// Force ONNX Runtime WebAssembly on CPU. No WebGPU, GPU shaders, or cross-origin
// isolation requirement. One thread is the most compatible setting for static hosting.
env.backends.onnx.wasm.numThreads = 1;

const MODEL_ID = "onnx-community/Qwen2.5-0.5B-Instruct";
let generatorPromise = null;
let busy = false;

async function getGenerator() {
  if (!generatorPromise) {
    generatorPromise = pipeline("text-generation", MODEL_ID, {
      device: "wasm",
      dtype: "int8",
      progress_callback: (info) => {
        self.postMessage({ type: "progress", info });
      }
    }).catch((error) => {
      generatorPromise = null;
      throw error;
    });
  }
  return generatorPromise;
}

self.addEventListener("message", async (event) => {
  const data = event.data || {};

  if (data.type === "load") {
    try {
      await getGenerator();
      self.postMessage({ type: "loaded" });
    } catch (error) {
      self.postMessage({
        type: "load-error",
        message: explainError(error)
      });
    }
    return;
  }

  if (data.type === "rewrite") {
    if (busy) {
      self.postMessage({ type: "job-error", id: data.id, message: "Silnik już redaguje poprzedni tekst. Poczekaj na zakończenie." });
      return;
    }
    busy = true;
    try {
      const pipe = await getGenerator();
      const messages = [
        {
          role: "system",
          content: "Jesteś starannym redaktorem języka polskiego. Wykonujesz rzeczywistą redakcję tekstu, zachowujesz sens i fakty. Odpowiadasz wyłącznie gotową, zredagowaną wersją."
        },
        { role: "user", content: data.prompt }
      ];

      const output = await pipe(messages, {
        max_new_tokens: 650,
        do_sample: false,
        repetition_penalty: 1.04
      });

      const generated = output?.[0]?.generated_text;
      let text = "";
      if (Array.isArray(generated)) {
        const last = generated[generated.length - 1];
        text = typeof last === "string" ? last : (last?.content || "");
      } else if (typeof generated === "string") {
        text = generated;
      }

      text = String(text)
        .replace(/<\|im_end\|>|<\|endoftext\|>/g, "")
        .trim();

      if (!text) throw new Error("Model nie zwrócił tekstu. Spróbuj podzielić tekst na krótsze fragmenty.");
      self.postMessage({ type: "result", id: data.id, text });
    } catch (error) {
      self.postMessage({
        type: "job-error",
        id: data.id,
        message: explainError(error)
      });
    } finally {
      busy = false;
    }
  }
});

function explainError(error) {
  const raw = String(error?.message || error || "Nieznany błąd");
  if (/fetch|network|failed to load|connection/i.test(raw)) {
    return "Nie udało się pobrać biblioteki lub modelu. Sprawdź połączenie z internetem, odśwież stronę i spróbuj ponownie.";
  }
  if (/memory|allocation|oom|wasm memory/i.test(raw)) {
    return "Urządzenie nie ma wystarczającej ilości wolnej pamięci dla modelu CPU. Zamknij inne karty lub spróbuj na komputerze.";
  }
  return `Silnik CPU/WASM zgłosił błąd: ${raw}`;
}
