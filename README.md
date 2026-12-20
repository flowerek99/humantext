# HumanText — wersja z opcjonalną redakcją AI

## Co znajduje się w projekcie
- `public/` — strona statyczna (HTML, CSS, JS i pliki SEO).
- `netlify/functions/revise.mjs` — bezpieczny pośrednik serwerowy do OpenAI Responses API.
- `netlify.toml` — konfiguracja publikacji strony i funkcji.

## Ważne ograniczenie
HumanText jest narzędziem redakcyjnym. AI poprawia gramatykę, przejrzystość lub zwięzłość, zachowując sens i informacje. Nie jest detektorem autorstwa i nie próbuje obchodzić detektorów AI. Wskaźnik Pattern Recognition w aplikacji oznacza udział zdań z dopasowanymi wzorcami, a nie „procent AI”.

## Jak uruchomić lokalne czyszczenie
Możesz otworzyć `public/index.html` w przeglądarce. Podstawowe czyszczenie i analiza wzorców działają bez API. Przycisk „Redaguj z AI” zadziała dopiero po wdrożeniu funkcji na Netlify i skonfigurowaniu klucza.

## Wdrożenie na Netlify z funkcją AI
Funkcje Netlify wymagają wdrożenia projektu z katalogiem `netlify/functions`. Najprościej połączyć repozytorium GitHub z Netlify:

1. Rozpakuj ZIP na komputerze.
2. Utwórz nowe repozytorium GitHub, np. `humantext`.
3. Prześlij do repozytorium zawartość folderu projektu: `public`, `netlify` i `netlify.toml` (nie sam ZIP).
4. W Netlify wybierz dodanie nowej aplikacji/projektu przez import z Git, połącz GitHub i wskaż repozytorium `humantext`.
5. Ustaw publikowany katalog `public`. Plik `netlify.toml` zawiera już tę konfigurację; polecenie build może pozostać puste.
6. Po wdrożeniu otwórz ustawienia projektu Netlify → Environment variables.
7. Dodaj zmienną `OPENAI_API_KEY` z kluczem API. Zapisz ją jako sekret, jeśli interfejs pokazuje taką opcję. Nie wpisuj klucza w `index.html`, GitHub ani w wiadomościach.
8. Opcjonalnie dodaj `OPENAI_MODEL`, jeśli chcesz wskazać inny model dostępny w Twoim projekcie API. Domyślna wartość w funkcji to `gpt-6.3-astra`; dostępność modeli zależy od konta i ustawień API.
9. Uruchom ponowne wdrożenie (redeploy), aby funkcja otrzymała aktualne zmienne środowiskowe.
10. Otwórz adres Netlify, wklej krótki tekst testowy i kliknij „Redaguj z AI”.

## Klucz API i koszty
Korzystanie z API jest rozliczane oddzielnie od subskrypcji ChatGPT. Użycie może generować opłaty. Konfigurację konta API, metody płatności i limity wydatków powinien nadzorować rodzic/opiekun. Nie udostępniaj nikomu klucza API. Jeśli klucz wycieknie, unieważnij go i utwórz nowy.

## Zabezpieczenia przed publikacją publiczną
Funkcja ma limit 12 000 znaków na pojedyncze żądanie i ogranicza dostępne tryby. To nie jest pełna ochrona przed nadużyciami. Zanim udostępnisz publicznie przycisk AI, dodaj ochronę przed automatycznymi żądaniami (np. CAPTCHA i limit żądań), ustaw limit wydatków/alerty w panelu API oraz sprawdź logi użycia. Nie uruchamiaj automatycznego doładowania bez kontroli.

## Prywatność
Zwykłe czyszczenie i analiza wzorców odbywają się w przeglądarce. Po kliknięciu „Redaguj z AI” tekst jest przesyłany do dostawcy modelu przez Netlify Function. Nie wklejaj danych poufnych. Przed publicznym uruchomieniem uzupełnij dane administratora i przejrzyj politykę prywatności oraz warunki dostawców.

## Dokumentacja
- Netlify Functions: https://docs.netlify.com/build/functions/overview/
- Netlify environment variables: https://docs.netlify.com/build/functions/environment-variables/
- OpenAI Responses API: https://developers.openai.com/api/reference/resources/responses/methods/create
- OpenAI API key safety: https://help.openai.com/articles/5112595-best-practices-for-api-key-safety
