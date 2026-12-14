# Jak uruchomić prezentację PupilFit Catering

## Praca ze slajdami

Potrzebujesz Node.js w wersji **23.6.0 lub nowszej** oraz npm. W terminalu, z głównego katalogu projektu, wykonaj:

```sh
cd prezentacja
npm ci
npm run dev
```

Otwórz adres podany przez Vite przy **Local**. Zwykle jest to [http://127.0.0.1:5173](http://127.0.0.1:5173). Podczas pracy zostaw terminal otwarty. Po zapisaniu zmian przeglądarka odświeży podgląd. Kolejnym razem wystarczy `npm run dev` w tym samym folderze. Serwer zakończysz przez **Ctrl+C**.

## Sterowanie podczas wystąpienia

| Sterowanie | Działanie |
| --- | --- |
| → i ← lub przyciski na dole | Kolejny lub poprzedni krok. Na slajdach 4 i 6–9 strzałki przechodzą także przez animowane etapy. |
| F | Włącza lub wyłącza pełny ekran. |
| Home i End | Pierwszy i ostatni slajd. |
| „Pokaż cały formularz” na slajdzie 8 | Otwiera trzy strony deklaracji PCC-3. Esc lub „Zamknij” przywraca slajd. |

## Gdzie wprowadzać zmiany

- [index.html](index.html) zawiera kolejno slajd tytułowy i skład zespołu, slajdy 2–4 osoby 1, slajdy 5–10 osoby 2 i wspólny slajd dla osób 3 i 4.
- [skrypt_do_prez_dla_osoby1.md](skrypt_do_prez_dla_osoby1.md) i [skrypt_do_prez_dla_osoby2.md](skrypt_do_prez_dla_osoby2.md) zawiera wypowiedzi, instrukcje kliknięć i pytania do próby. Po dodaniu slajdów uaktualnij numery w skrypcie.
- [src/styl.css](src/styl.css) odpowiada za układ i animacje. Folder `materialy` zawiera lokalne obrazy i czcionki.
