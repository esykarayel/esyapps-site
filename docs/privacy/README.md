# Mağaza metinleri · 12 Aralık 2026

Onay bekleyen sayfalar. Bu dal yayın yapmaz. Kaynaklar docs/privacy ve docs/terms altında. İlgili HTML kopyaları public altında. Metin eşleşmesi için `node scripts/privacy-pages.mjs --check`, yapısal testler için `node --test tests/legal.test.mjs` kullanılır.

| Uygulama | Bu dalın site yolu | Doğrulanacak sürüm |
|---|---|---|
| Annura | /annura/terms/ ve /annura/privacy/ | Pro tek seferlik. Ücretsiz sürümde LevelPlay, Unity Ads, Meta Audience Network ve Google UMP |
| Hilalia | /hilalia/privacy/ | Android 1.1 adayında LevelPlay, Unity Ads ve Meta Audience Network. iOS ve eski Android’de AdMob |
| Marpesia | /marpesia/app-privacy/ | Yalnız Unity Ads, Meta kapalı. Sağlık ve döngü verisi reklam ortaklarına gönderilmez. 16+ hedefi yalnız mağaza taslağında. Mevcut hukuki yaş sınırı burada korundu |
| Yumika | /yumika/app-privacy/ | LevelPlay, Unity Ads, Meta Audience Network, Meta ölçümü ve UMP |
| HyAthlete | /hyathlete/app-privacy/ | 1.0.4 adayındaki LevelPlay başlatma ve Meta ölçümü. İsteğe bağlı AdMob yerleşimleri ayrı |
| Winkway | /winkway/app-privacy/ | LevelPlay, Unity Ads, Meta Audience Network ve UMP. Reklam tercihleri ve iOS izni |

Son dört sayfanın önceki adresleri ayrı sitelere yönleniyor. Yeni yollar stüdyo sayfalarından bağlanır. Harici siteler, eski yönlendirmeler ve uygulama içindeki adresler değiştirilmedi. Onaydan sonra mağaza ve uygulama bağlantılarıyla aynı metnin kullanılması gerekiyor. Eski sürümler için açıklamaları koruyun. QILTO iOS kaynağında AdMob var, ortak değişikliği görülmedi.

**Gönderim engelleri** — Marpesia için 16+ sözleşme, yaş doğrulama ve gençlere yönelik izin koşulları ayrıca onaylanmalı. Uygulama içeriğinin reklam hizmetlerine gitmediği cihazda doğrulanmadan reklamı etkinleştirmeyin. Her sağlayıcı için veri alıcıları, aktarımın yasal dayanağı, saklama ve silme süreleri, güncellemenin gerçek yürürlük tarihi ve yayındaki sürümle eşleşme konusunda EMİN DEĞİLİM. Hukuki onay öncesi metinleri yayımlamayın.
