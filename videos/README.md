# Video súbory pre hero sekciu

## Kde nahrať video

Nahrajte vaše background video súbory do tohto adresára (`videos/`) s nasledujúcimi názvami:

- `hero-background.mp4` (hlavný formát)
- `hero-background.webm` (alternatívny formát pre lepšiu kompatibilitu)

## Odporúčané špecifikácie videa

### Technické požiadavky:
- **Rozlíšenie**: Minimálne 1920x1080 (Full HD)
- **Pomer strán**: 16:9 (pre landscape) alebo 9:16 (pre portrait na mobiloch)
- **Dĺžka**: 10-30 sekúnd (video sa bude opakovať v slučke)
- **Formát**: MP4 (H.264) a WEBM (VP9) pre najlepšiu kompatibilitu
- **Veľkosť súboru**: Odporúčané max 5-10MB pre rýchle načítanie

### Obsah videa:
- **Atmosféra**: Temná, energická, party/event atmosféra
- **Bez textu**: Video bude na pozadí, takže nepoužívajte text v samotnom videu
- **Stabilné**: Minimal camera shake, smooth movements
- **Kontrast**: Dostatočný kontrast aby text v popredí bol čitateľný

## Ako video funguje

- Video sa automaticky spustí (autoplay)
- Bude stlmené (muted) kvôli browser politikám
- Bude sa opakovať v nekonečnej slučke (loop)
- Na pozadí bude tmavý overlay pre lepšiu čitateľnosť textu

## Ak nemáte video súbory

Ak momentálne nemáte video súbory, hero sekcia bude používať fallback tmavý gradient pozadie až dokým video nenahrájete.

## Testovanie

Po nahratí video súborov:
1. Obnovte stránku v prehliadači
2. Video by sa malo automaticky spustiť na pozadí hero sekcie
3. Skontrolujte či text je stále dobre čitateľný