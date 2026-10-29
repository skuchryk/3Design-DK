# MultiExporter — warianty licencji w Gumroad

Ceny potwierdzone przez właściciela: Individual 29 USD, Team 99 USD, Studio 249 USD.
Archiwalna promocja: 50% na wszystkie warianty zakończyła się 20.10.2026 czasu polskiego. Poniższe kroki rabatowe opisują historyczną konfigurację, nie polecenie ponownego uruchomienia promocji.

| Nazwa wariantu | Cena regularna | Cena po rabacie 50% | Additional amount przy cenie bazowej 29 USD | Limit aktywacji |
|---|---:|---:|---:|---|
| Individual | 29 USD | 14,50 USD | 0 USD | 2 |
| Team | 99 USD | 49,50 USD | 70 USD | 5 |
| Studio | 249 USD | 124,50 USD | 220 USD | Bez limitu w obrębie jednego studia |

## Ustawienia produktu

1. Otwórz produkt MultiExporter w panelu Gumroad i przejdź do Product → Versions.
2. Ustaw cenę bazową 29 USD i wariant Individual z dopłatą 0 USD.
3. Ustaw wariant **Team**, Additional amount **70 USD**.
4. Ustaw wariant **Studio**, Additional amount **220 USD**.
5. Przypisz ten sam aktualny ZIP do wszystkich trzech wariantów. Jeżeli edytor treści jest ustawiony na konkretny wariant, sprawdź zawartość każdego osobno.
6. Zachowaj generowanie kluczy licencyjnych dla produktu. Liczbę aktywacji ustala plugin na podstawie nazwy wariantu. Nie zastępuj wariantów opcją kupowania dowolnej liczby miejsc.
7. Obejmij wszystkie warianty automatycznym rabatem **50%**. Ustaw zakończenie na **20.10.2026, 23:59:59 CEST**, czyli pierwszy moment bez rabatu **20.10.2026, 22:00 UTC**.
8. Przed publikacją sprawdź podgląd koszyka: 14,50 / 49,50 / 124,50 USD przed podatkami lub innymi mechanizmami cen lokalnych. Nie wpisuj cen promocyjnych jako regularnych i nie nakładaj rabatu drugi raz.

Gdy pole w edytorze nazywa się „Additional amount”, podaje się dopłatę do 29 USD, a nie pełną cenę wariantu. Układ panelu może się zmienić — sprawdź cenę końcową w podglądzie.

## Opisy do wklejenia

**Individual**

For one artist. Activate on up to 2 machines, such as a desktop and a laptop. Includes all MultiExporter features.

**Team**

For one team. Activate on up to 5 machines. Includes all MultiExporter features.

**Studio**

For one studio. Unlimited activations within your studio. Includes all MultiExporter features.

## Co już działa

Handler MultiExportera rozpoznaje Individual, Team i Studio: 2, 5 i bez limitu aktywacji. Akceptuje również nazwy pokazane przez właściciela: `Team License (up to 5 seats)` i `Studio License (unlimited)`. Te warianty korzystają z tego samego produktu, Product ID i paczki. Ponowne uruchomienie Maxa lub innej jego wersji w tym samym profilu Windows nie powinno zużywać kolejnej aktywacji. Zmiana komputera/profilu może wymagać wsparcia.

Strona zawiera wszystkie trzy warianty, ich ceny i automatyczne zakończenie promocji. Przy potwierdzonej cenie bazowej 29 USD dopłaty 70 i 220 USD ze zrzutu właściciela są prawidłowe: dają ceny końcowe 99 i 249 USD. Zrzut edytora nie potwierdza zapisania zmian ani zawartości pobieranej przez każdy wariant. Po zapisaniu należy sprawdzić po jednym testowym zakupie Team i Studio oraz nazwę wariantu zwracaną podczas aktywacji.

## Opis produktu — aktualizacja 2026-10-29

Pełny angielski opis: `F:\Multiexporter\docs\GUMROAD_COPY_EN.md`.
Zawiera zasady pracy na dwóch komputerach oraz sekcję „Coming in the next update”
o domyślnych ścieżkach absolutnych. Tę samą zapowiedź dodano do `multiexporter.html`.
Nie przedstawiać tej funkcji jako już dostępnej, dopóki poprawiona paczka nie
przejdzie testu w Maxie i nie zostanie udostępniona kupującym.
