## English

**Privacy**
Last updated 2026-12-12

What the app holds, where it is kept, and what you can do about it.

### Deletion across devices

Deletion receipts store record identifiers, deletion time and revision in your private account until account erasure. They contain no workout, meal or conversation content and prevent older device copies from restoring deleted entries. Other devices apply deletion when they reconnect. Day logs and programs can be deliberately created again in the same day. A server-owned generation counter remains until account erasure, so older copies still cannot overwrite them. Device time does not grant permission to restore.

### Pending account changes

Active phone GPS and race results are stored separately for each signed-in account. Changing accounts stops the previous phone GPS receiver and retires pending AI requests; a request already received by a server cannot be recalled. Saved changes waiting for sync are kept in an account-specific local queue and retried when the app reconnects. Deletion identifiers are retained locally to prevent an older account backup from restoring deleted entries, until an explicit re-save or account deletion. Clearing coach chat also retires pending replies. Unknown-owner legacy temporary recordings are not assigned to a new account.

### Unsaved race results

The race timer keeps a temporary result on this phone, including splits and available heart-rate summary. Finishing the timer does not delete it: it stays until the result is saved to your training log or you explicitly discard it. If phone storage fails, a warning is shown and closing the app may lose the in-memory result. Unsaved notes and RPE drafts are not part of this recovery record.

### Meal estimates

When you save an estimated meal, its estimate flag and any model-reported confidence are kept with the meal on this phone and in your account copy after successful sync. Model confidence is not a measured accuracy score. For older records whose origin is unknown, the app does not invent this information.

### What the app holds

Everything you log: sessions, times, splits, RPE, notes, sleep, meals, water and weight. If you connect Apple Health or Health Connect, also what your watch recorded: workouts with their distance, energy and GPS route, heart rate as a series of samples through each workout, sleep, resting heart rate, heart-rate variability (HRV), steps and weight. That heart-rate series is stored with the workout, on the phone and in your account. On Android, if you connect Samsung Health, the app reads three kinds from it, read only: workouts (exercise sessions with their location data), heart rate and sleep. If you create an account, your email address.

### Your email address

We use your account’s email address to run your account (sign-in, confirmation, password reset) and to write to you about HyAthlete: app updates, questions about feedback you sent, and important changes to the app or this notice. We may occasionally send HyAthlete news; you can stop these at any time by replying or writing to hyathlete@esyapps.com. We never sell your email address or share it for other companies’ advertising.

### Signing in with Apple or Google

If you choose Sign in with Apple or Google, that company only confirms who you are. We receive your email address (with Apple it can be a private relay address that forwards to you), your name if you share it (Apple sends it only on the first sign-in, and you can leave it out) and an ID for your account with that provider. Nothing else: no contacts, no calendar, no health or fitness data from Google. We use these only to run your account, as with an email sign-in. When you delete your account on an iPhone, we also ask Apple to revoke HyAthlete’s access; on Android you can remove it yourself under Apple ID → Password & Security → Sign in with Apple.

### Accounts on this phone

Local app collections are kept separately for each account. Signing out hides that account’s data; signing back in reopens its local copy. Existing data is migrated using its saved owner, never assigned to the next person who signs in. Unattributed older records are retained on the phone for recovery and are not automatically uploaded to a new account. This change cannot identify data that an older version already mixed into an account backup.

### Where it is kept

On your phone first — that is the copy the app reads and it works with no connection at all. If you sign in, a copy is also kept in your account on our server so your training survives a lost phone and reaches your other devices. Without an account, nothing of your training goes to an account on our server (what still leaves the phone without one — ads, app events on iPhone, the coach and the food camera — is described in the sections below). If you add your plan or a race to the phone’s calendar, those entries go into a HyAthlete calendar on that phone and belong to the phone’s calendar app; the app reads nothing from your calendar and only changes or removes entries it created itself — including taking a plan’s upcoming entries off when you leave or replace it. Your account copy is stored with Supabase. That account copy is kept row by row — each session, meal, day, race and coach message you write or receive — plus a whole-app backup snapshot taken from the phone (your settings and chat included), and, for the coach and the food camera, a per-day count of how many times you used them, kept as a number only. Nothing in it is deleted on a schedule: it stays until you delete the record, clear the chat or delete the account.

### Pending recordings

A finished phone recording stays in local recovery storage until its workout has been saved successfully. Retrying uses the same workout identifier. If storage fails, newer data may exist only in memory: keep the app open and retry; it may be lost if the process closes. Editing or retrying an existing workout does not create another Health entry; edits are not mirrored back to Health.

### Resuming phone recording

When you reopen an unfinished recording screen, the app attempts to restore foreground location recording if permission remains available. It cannot recover locations the phone did not record while stopped or suspended. If restoration fails, the session is kept and you are asked to check permission and retry. Simplified route points also travel with the workout row in account sync, alongside the existing backup copy.

### Location

The app reads your location only while a run or a walk you started in the app is recording. That recording continues with your screen off and while you are in another app — that is the point of it — and it stops the moment you finish or discard the session. Nothing is read between sessions, and while a session is recording your iPhone shows a blue indicator and Android shows a notification, so it never happens invisibly. The route is kept with that session: on your phone, and in your own cloud backup if you have connected an account. It is not sent anywhere else. Drawing your route on a map loads map tiles from Apple on iPhone and from Google on Android, so those companies can see roughly where the route is while the map is on screen; the plain drawn track needs no network at all; a share card with the map fetches that one map picture when you make it (see “Share cards”). You can withdraw the permission at any time in your phone settings, under HyAthlete. Each point of a stored route keeps the time it was recorded, so the app can show your pace for every kilometre; routes imported from Apple Health keep the times Health provides. While a session is recording, the app also keeps a short log of when recording was running, went to the background, was interrupted or restarted — times and event names only, never a position — and saves it with the session, so a gap in the route can be explained. If you pause for more than ten minutes, or leave a recording behind, the app switches location off by itself; when you come back it asks whether to keep or delete what was recorded.

### Lock screen

While a run, a walk or the race timer you started is recording, the app can show it on the lock screen and, on newer iPhones, in the Dynamic Island: the kind of session, the running time, the distance and pace, or the current race segment and how you stand against your goal or your best. Never a position and never a map. The buttons there — Pause, Resume, Next split, Finish — do exactly what the same buttons in the app do; Finish opens the app and asks first. Anyone who can see your locked phone can read these numbers, so you can turn this off in Profile under “Show on the lock screen”. It disappears the moment you finish or discard the session. On Android the same numbers and buttons sit on the recording’s notification.

### Optional cycle data

Optional cycle entry remains closed until screen-capture protection is verified. The private cycle store, when enabled, is separate from settings, exports, sharing and the general AI coach. It stores the dates and choices you provide in an owner-only account record. Deletion clears health values and retains only a revision receipt to reject old-device writes; an offline deletion remains pending until the server confirms it. Account deletion removes that record. This release sends no cycle context to AI.

### Health and watch data

The app reads Apple Health or Health Connect only after you grant permission, only the kinds named above, and only to show them back to you and work out your training load — and, when you use the online coach, a summary of them (heart rate, sleep, HRV, weight) goes to Anthropic as described under “The coach, the food camera and food search”. You can withdraw that permission in your phone’s settings at any time, and the app keeps working without it. Health data is never used for advertising and is never sold. The app’s watch app writes each workout it records to Apple Health on the watch, with its GPS route when one was recorded; that is your data in Health, under your control there. If you pair a Garmin watch, the app exchanges messages with it through the Garmin Connect app on your phone (the race plan to the watch, segment times back); those messages stay on your phone and the watch, and nothing goes to us.

### Health data is special

We read Apple Health and Health Connect only with your explicit consent and system permission. Automatic imports wait until we confirm your current account decision, including when offline. We use these data for your training history and load. With separate AI consent, a health summary may go to Anthropic. We never sell health data or use it for advertising. Apple Watch can save a workout and its route to Apple Health. Your Garmin watch and phone can exchange plans, lap times and results. Imported swims and rides are stored like other workouts. Samsung Health (Android) is read the same way, through Samsung’s Health Data SDK: only after you allow it in Samsung’s own permission screen, only those three kinds, and nothing is written to it; disconnecting it in Connected devices deletes the workouts read from it, on the phone and in your account. Like workouts from Apple Health or Health Connect, they are part of the coach’s summary to Anthropic only if you use the coach after giving your AI consent; they are never used for ads or analytics and never sold.

### Transfers abroad

The services we use are outside Turkey and partly outside the EU/EEA. Supabase (Supabase, Inc., United States) keeps your account copy on servers. Anthropic (Anthropic, PBC, United States) receives the coach summary and food photos described above, only to answer that request. Vercel (Vercel Inc., United States) hosts hyathlete.esyapps.com, including the page that confirms your sign-up e-mail, and sees your IP address and browser when you open it. Under the KVKK (Art. 9) these transfers rest on your explicit consent; under the GDPR, on the European Commission’s Standard Contractual Clauses in each provider’s data-processing agreement (Art. 46). If you don’t want health data to leave your phone, don’t sign in, don’t connect a health app and don’t use the coach or the food camera — the rest of the app works on your phone without them.

### Recovery readings

Nearby sleep stages are grouped into a session and attributed to its final waking day. A gap of up to 90 minutes is a grouping heuristic; the gap itself is not counted as sleep. Reported awake intervals are excluded and overlapping intervals are counted once. Without stages, a Health Connect sleep session provides its reported interval, not measured sleep quality. Sleep quality derived from stages remains an estimate. Failed reads are reported separately from empty results; iOS does not disclose whether an empty result means denied read permission or no data.

### The coach, the food camera and food search

Online AI requires separate consent. You can withdraw it under Profile → Account. Depending on your request, our server may send Anthropic (Claude) recent messages, your training profile, age group, goals, races, plans, workout and nutrition summaries, sleep, heart rate, HRV, weight and recovery information. Injuries, medical conditions, diet or allergies you enter may be included. This covers plan creation, weekly reviews, note editing, imported PDFs or photos, and food images or text for estimates. Chat messages are stored in your account. Packaged food searches send your query to Open Food Facts.

### Garmin Connect

Only if you connect it, in Profile → Watches → Garmin Connect. Garmin then sends HyAthlete what you allow on Garmin’s own page: your activities (type, time, distance, heart rate, calories, elevation and, for an outdoor session, the GPS track), your daily summary (resting heart rate, steps, stress level), your sleep and your HRV. Why: to show them in your training log and on the Recovery screen, to count each session once (a session Garmin also wrote to Apple Health or Health Connect is kept from Garmin and its copy is set aside), and to work out your training load. If you switch on “Send my plan to Garmin”, the days of your plan you confirm go to your Garmin Connect calendar; nothing is sent without that confirmation. Who handles it: Supabase keeps it in your account on our server, like the rest of your account (see “Where it is kept”); Garmin’s sign-in keys are stored there encrypted, never on your phone and never in a log. AI: the coach is an AI — Anthropic’s Claude model. Your Garmin data reaches it only if you turn on “Coach may use my Garmin data” (off by default, with an explanation before it turns on); then the coach summary described above includes your Garmin sessions, sleep, HRV and resting heart rate, sent to Anthropic only to answer that request. Garmin data is never used to train AI models — not by us and not by Anthropic — and it is never sold, rented or shared with anyone else. You can switch the coach off again at any time; from then on no Garmin data goes to it. Disconnecting (same place) tells Garmin to stop sending and deletes everything that came from Garmin: activities, sleep, HRV, resting heart rate, daily summaries and the record of workouts sent to Garmin. Deleting your account does the same. You can ask us for a copy of your Garmin data, have it corrected or deleted, or withdraw your consent at any time, by writing to hyathlete@esyapps.com; your Garmin sessions are also in the backup file you can export.

### Other watches and fitness services

Only if you connect one, in Profile → Connected devices. Polar, Withings and Google Health (Fitbit, Pixel Watch) connect directly; COROS, Suunto, Wahoo and Huawei connect directly once their programmes approve the app. Samsung, Amazfit and Xiaomi watches are never connected to us: the app only shows how to let their own app write to Apple Health or Health Connect. A connected service sends HyAthlete your completed workouts: sport, start time, duration, distance, a heart-rate summary and, where the service provides them, calories, laps and the GPS route. Sleep is not read in this version. Google Health and Huawei are read when you open the app; the others send new workouts to our server as they arrive. Why: to show them in your training log, to count a session that arrives from several sources only once, and to work out your training load. These sessions are part of your training log like any other, so when you use the coach, its summary includes them (see the coach section above). Who handles it: Supabase keeps them in your account on our server; each service's sign-in keys are stored there encrypted, never on your phone and never in a log. This data is never used for advertising or to train AI models, and it is never sold or shared. Disconnecting (same place) tells the service to stop and deletes everything that came from it; deleting your account does the same.

### Strava

Only if you use Strava, and there are two ways. First: Strava can write your activities to Apple Health or Health Connect on your phone. HyAthlete then reads them as Health workouts, as the Health section above says, and we exchange nothing with Strava. Second: you connect your Strava account directly, in Profile → Connected devices. Strava then sends HyAthlete your activities: name, sport, start time, duration, distance, elevation gain, a heart-rate summary and calories. Not your route, not your photos, not your followers or comments. Why: to show them in your training log and to count a session that arrives from several sources only once. What is different for these activities: what comes through the Strava connection is never sent to the AI coach, the plan writer or any other AI, is never used to train AI models, and is shown only to you. If the same session also arrived from your watch or from Health, that copy is the one the coach may use. Who handles it: Supabase keeps them in your account on our server; Strava's sign-in keys are stored there encrypted, never on your phone and never in a log. This data is never used for advertising, and it is never sold or shared. Disconnecting (same place) withdraws HyAthlete's access at Strava and deletes everything that came through the connection. If you remove HyAthlete in Strava's own settings, or delete an activity on Strava, the same is deleted here. Deleting your account does the same.

### Swims

A swim you log by hand (pool or open water, with the time, distance and pool length, and heart rate and effort if you enter them) is kept like any other session: on your phone and in your account. If you allow it, the app also writes it to Apple Health or Health Connect as a swimming workout. On Apple Watch, the watch app records pool and open-water swims and writes them to Apple Health like its other workouts, with the GPS route of an open-water swim when one was recorded. Swims never count towards your running distance.

### Meal plan

If you make a meal plan, your account keeps your meal choices: diet, allergens and foods you leave out, meals per day, hot or cold and sweet or savoury preferences, and the plan itself. Allergens and the foods you leave out are applied on our server first: only recipes you may eat go any further. To write the plan, our server sends Anthropic's Claude model only the plan's dates, each day's type (training, rest or race week), each day's calorie range and protein target, your meal and taste preferences, and a list of recipe codes with their nutrients. No name, e-mail, weight, allergy or other health record goes with it, the model only picks recipes from that list, and it is not used to train AI models. If the model cannot answer, the plan is made by fixed rules on our server instead. The shopping list and its ticks stay on your phone. "I ate this" adds the meal to your nutrition log like a meal you log yourself. Deleting the plan or your account deletes it. Recipe nutrients come from USDA FoodData Central.

### Route video

A route video is made on your phone from a session's route and numbers; nothing is uploaded to us to make it. To draw the map, the app loads map pictures from OpenFreeMap (built from OpenStreetMap data) and elevation pictures from the public terrain tiles on Amazon Web Services, so while the video is being made those services see your IP address and which area is being drawn. The finished video is saved to your Photos, or handed to Instagram or another app, only when you choose to. On the Free plan a video can first need one rewarded ad (see Ads).

### The leaderboard

Off unless you turn it on. When it is on, other athletes see the name you chose, your division and the times you published — nothing else, and never your sleep, meals, weight, age group or notes. Your station times also count in the age-group comparison, only as part of an aggregate median.

### Feedback you send from the app

Only when you send it. A report carries what you wrote, the category you chose, a 1–5 rating if you gave one, and whether we may contact you (then we reply to your account email). To help us reproduce problems, the app adds its version and build number, the platform and OS version, the device model, the app language and the screen you sent it from. It never includes health, location, route or cycle data. It is linked to your account, read only by us to fix bugs and improve the app, and not shared or sold. If you are offline it waits on this phone until it can be sent. It is deleted when you delete your account. If you attach photos or screenshots, they are sent as you see them: shrunk on the phone to at most 1600 px and re-encoded, with camera and location metadata removed before upload. They are stored in a folder of your account that only you and we can open, used only to understand your report, never shared or sold. When you delete your account the app removes them first; if that fails, the deletion stops and asks you to try again. You can ask us to delete them earlier.

### Share cards

A share card shows the session’s numbers, the date and start time, and the route. With the map on (the default, changeable next to the Share button), the route is drawn on a real map: that one picture is fetched from Apple Maps on iPhone or Google Maps on Android when you make the card, so those companies learn roughly where you trained, and the card itself shows the place to anyone you send it to. With the map off, the plain drawn track is used and nothing is fetched. The card never names your division, gender or race format. When no route exists the lower part stays empty. Check the card before sharing.

### Ads (Free and Plus)

HyAthlete 1.0.4 integrates Unity LevelPlay and its Meta Audience Network adapter. Where enabled, Google AdMob can show non-personalized banners on Free and optional videos on Free or Plus after the consent check. Google may receive IP, device details and impressions. Rewards use one-time codes. Health and training data are never included. When configured, LevelPlay starts on Android and, on iPhone, only with tracking permission. During setup, Unity and its network partners may process the IP address, device and app identifiers, software versions and diagnostics. HyAthlete does not give them your account ID. On Android, Unity may use the IP address to estimate approximate location for measurement and fraud prevention. The app blocks the Android advertising ID permission. Unity’s privacy policy is at unity.com/legal/privacy-policy. Tracking permission does not grant consent to personalized ads. The app keeps personalization consent off in LevelPlay on launch and each return to the foreground, including when permission is revoked while the SDK is running.

### Meta

To measure installs from Facebook and Instagram ads, Meta Platforms Ireland Ltd. may receive automatic events on Android and, on iPhone, only after tracking permission. Events can include installs, opens and, depending on settings, purchases, event time, installation ID, IP address, app and device details. Without permission the iPhone app does not start the Meta SDK. Revoking permission in Settings → Privacy & Security → Tracking turns off tracking, advertising ID collection and automatic event logging. Android blocks advertising ID permission. See facebook.com/privacy/policy.

### Who else sees it

We never send health, cycle, nutrition or training records, email addresses or account IDs to ad networks. We never use these records to target or time ads.

### What you can do

You can export workouts, meals, daily logs, races and chats as JSON, restore the file or delete your account in Profile → Account. Account deletion also removes the server copy and feedback photos. Restoring a backup does not grant health or AI consent. You can manage your coach notes in your account. Restored notes can be used by the online coach with AI consent, along with meal preferences for meal plans. Keep JSON backups and Excel exports private.

How to delete your account, from the app or by e-mail: https://hyathlete.esyapps.com/delete-account

### Who runs this, and how to reach us

EsyApps — Elif Sara Yağmur Karayel

hyathlete@esyapps.com

---

## Türkçe

**Gizlilik**
Son güncelleme 2026-12-12

Uygulama neyi tutuyor, nerede tutuyor, sen ne yapabilirsin.

### Cihazlar arasında silme

Silme makbuzları, kayıt kimliklerini, silme zamanını ve sürümünü hesap silinene kadar özel hesabında tutar. Antrenman, öğün veya sohbet içeriği içermez; eski cihaz kopyalarının silinen kayıtları geri getirmesini engeller. Diğer cihazlar bağlandığında silme kararını uygular. Gün kayıtları ve programlar aynı gün bilinçli olarak yeniden oluşturulabilir. Eski kopyaların bunları ezmemesi için sunucunun tuttuğu sürüm sayacı hesap silinene kadar kalır. Cihaz saati yeniden oluşturma izni vermez.

### Bekleyen hesap değişiklikleri

Telefondaki aktif GPS ve yarış sonuçları giriş yapılan her hesap için ayrı saklanır. Hesap değiştirmek önceki telefon GPS alıcısını durdurur ve bekleyen AI isteklerini geçersiz kılar; sunucuya ulaşmış bir istek geri çağrılamaz. Senkron bekleyen kayıtlı değişiklikler hesaba özel yerel kuyrukta tutulur ve uygulama yeniden bağlandığında denenir. Eski hesap yedeğinin silinen kayıtları geri getirmemesi için silme kimlikleri, açıkça yeniden kayıt veya hesap silme işlemine kadar yerelde korunur. Koç sohbetini temizlemek bekleyen yanıtları da geçersiz kılar. Sahibi bilinmeyen eski geçici kayıtlar yeni hesaba atanmaz.

### Henüz kaydedilmemiş yarış sonuçları

Yarış sayacı split’leri ve varsa nabız özetini içeren geçici bir sonucu bu telefonda tutar. Sayacı bitirmek bunu silmez: sonuç antrenman günlüğüne kaydedilene veya sen açıkça atana kadar kalır. Telefon depolaması başarısız olursa uyarı gösterilir; uygulamayı kapatmak bellekteki sonucu kaybettirebilir. Kaydedilmemiş not ve RPE taslakları bu kurtarma kaydının parçası değildir.

### Öğün tahminleri

Tahmini bir öğünü kaydettiğinde tahmin etiketi ve varsa modelin bildirdiği güven değeri, öğünle birlikte bu telefonda ve başarılı senkrondan sonra hesabındaki kopyada tutulur. Model güveni, ölçülmüş bir doğruluk puanı değildir. Kaynağı bilinmeyen eski kayıtlar için bu bilgi uydurulmaz.

### Uygulama neyi tutuyor

Girdiğin her şey: seanslar, süreler, split’ler, RPE, notlar, uyku, öğünler, su ve kilo. Apple Health ya da Health Connect’i bağlarsan ayrıca saatinin kaydettikleri: mesafesi, enerjisi ve GPS rotasıyla antrenmanlar, her antrenman boyunca örnek örnek nabız serisi, uyku, dinlenik nabız, nabız değişkenliği (HRV), adım ve kilo. O nabız serisi antrenmanla birlikte saklanır; telefonunda ve hesabında. Android’de Samsung Health’i bağlarsan uygulama oradan yalnız okumak üzere üç tür veri alır: antrenmanlar (konum verileriyle egzersiz oturumları), nabız ve uyku. Hesap açarsan e-posta adresin.

### E-posta adresin

Hesabının e-posta adresini hesabını yürütmek (giriş, onay, şifre sıfırlama) ve sana HyAthlete hakkında yazmak için kullanırız: uygulama güncellemeleri, gönderdiğin geri bildirimle ilgili sorular, uygulamada ya da bu bildirimde önemli değişiklikler. Ara sıra HyAthlete haberleri de gönderebiliriz; bunları istediğin zaman, yanıtlayarak ya da hyathlete@esyapps.com adresine yazarak durdurabilirsin. E-posta adresini asla satmayız, başka şirketlerin reklamı için paylaşmayız.

### Apple veya Google ile giriş

Apple veya Google ile girişi seçersen o şirket yalnızca kim olduğunu doğrular. Biz e-posta adresini (Apple’da sana yönlendiren gizli bir aktarım adresi olabilir), paylaşırsan adını (Apple yalnızca ilk girişte gönderir, paylaşmayabilirsin) ve o sağlayıcıdaki hesabının kimliğini alırız. Başka bir şey almayız: rehber yok, takvim yok, Google’dan sağlık ya da fitness verisi yok. Bunları yalnızca, e-postayla girişte olduğu gibi, hesabını yürütmek için kullanırız. Hesabını iPhone’da sildiğinde Apple’dan HyAthlete’in erişimini iptal etmesini de isteriz; Android’de bunu Apple ID → Parola ve Güvenlik → Apple ile Giriş altından kendin kaldırabilirsin.

### Bu telefondaki hesaplar

Yerel uygulama koleksiyonları her hesap için ayrı tutulur. Çıkış yapmak o hesabın verilerini gizler; aynı hesapla giriş yerel kopyayı yeniden açar. Eski veriler kayıtlı sahipleriyle taşınır, sonraki giriş yapan kişiye atanmaz. Sahibi belirlenemeyen eski kayıtlar kurtarma için telefonda korunur ve yeni hesaba otomatik yüklenmez. Bu değişiklik, eski bir sürümün hesap yedeğine önceden karıştırdığı verilerin sahibini belirleyemez.

### Nerede duruyor

Önce telefonunda — uygulamanın okuduğu kopya o, ve internet olmadan da çalışır. Giriş yaparsan sunucudaki hesabında da bir kopya tutulur; böylece telefonunu kaybedersen antrenmanların kaybolmaz ve diğer cihazlarına da gelir. Hesap yoksa antrenmanlarından hiçbir şey sunucumuzdaki bir hesaba gitmez (hesap olmadan da telefondan çıkanlar — reklamlar, iPhone’da uygulama olayları, koç ve yemek kamerası — aşağıdaki bölümlerde anlatılıyor). Planını ya da bir yarışı telefonun takvimine eklersen bu kayıtlar o telefondaki HyAthlete takvimine yazılır ve telefonun takvim uygulamasına aittir; uygulama takviminden hiçbir şey okumaz, yalnız kendi oluşturduğu kayıtları değiştirir ya da kaldırır — planı bıraktığında ya da değiştirdiğinde gelecek kayıtlarını kaldırmak dahil. Hesap kopyan Supabase’de saklanır. Hesap kopyası satır satır tutulur — yazdığın ya da aldığın her seans, öğün, gün, yarış ve koç mesajı — ayrıca telefondan alınan tüm uygulamanın yedek anlık görüntüsü (ayarların ve sohbetin dahil) ve koç ile yemek kamerası için, günde kaç kez kullandığının yalnız sayı olarak tutulan bir sayacı. Hiçbiri belli bir süre sonra kendiliğinden silinmez: kaydı silene, sohbeti temizleyene ya da hesabı silene kadar kalır.

### Bekleyen kayıtlar

Bitirilen telefon kaydı, antrenman başarıyla kaydedilene kadar yerel kurtarma deposunda kalır. Yeniden deneme aynı antrenman kimliğini kullanır. Depolama hatasında yeni veriler yalnız bellekte kalabilir: uygulamayı açık tutup yeniden dene; süreç kapanırsa bu bölüm kaybolabilir. Mevcut antrenmanı düzenlemek veya yeniden kaydetmek Health’te yeni kayıt oluşturmaz; düzenlemeler Health’e geri aktarılmaz.

### Telefon kaydını sürdürme

Bitmemiş kayıt ekranını yeniden açtığında, izin hâlâ mevcutsa uygulama ön plan konum kaydını yeniden kurmayı dener. Telefon durmuş veya askıya alınmışken kaydedilmeyen konumları geri getiremez. Yeniden kurma başarısızsa oturum korunur; izni kontrol edip yeniden denemen istenir. Sadeleştirilmiş rota noktaları mevcut yedek kopyasına ek olarak hesap senkronundaki antrenman satırıyla da taşınır.

### Konum

Uygulama konumunu yalnızca uygulamadan başlattığın bir koşu ya da yürüyüş kaydı sürerken okur. Bu kayıt ekran kapalıyken ve sen başka bir uygulamadayken de sürer — zaten işe yaramasının sebebi bu — ve antrenmanı bitirdiğin ya da attığın anda durur. Kayıtlar arasında konumun okunmaz; kayıt sürerken iPhone mavi bir gösterge, Android ise bir bildirim gösterir, yani bu hiçbir zaman görünmeden olmaz. Rota o antrenmanla birlikte saklanır: telefonunda ve bir hesap bağladıysan kendi yedeğinde. Başka hiçbir yere gönderilmez. Rotanı harita üzerinde çizmek iPhone’da Apple’dan, Android’de Google’dan harita karesi yükler; yani harita ekrandayken bu şirketler rotanın kabaca nerede olduğunu görebilir. Düz çizilen rota hiç internet kullanmaz; haritalı paylaşım kartı ise o tek harita görüntüsünü kartı yaptığın anda alır (bkz. “Paylaşım kartları”). İzni istediğin zaman telefon ayarlarından HyAthlete altında geri alabilirsin. Saklanan rotanın her noktası kaydedildiği zamanı da tutar; böylece uygulama her kilometredeki temponu gösterebilir. Apple Health’ten gelen rotalar Health’in verdiği zamanları korur. Kayıt sürerken uygulama ayrıca kaydın ne zaman sürdüğünü, arka plana geçtiğini, kesildiğini ya da yeniden başladığını gösteren kısa bir günlük tutar — yalnız zaman ve olay adı, asla konum — ve bunu antrenmanla birlikte kaydeder; böylece rotadaki bir boşluk açıklanabilir. On dakikadan uzun duraklatırsan ya da bir kaydı yarım bırakırsan uygulama konumu kendiliğinden kapatır; geri döndüğünde kaydedileni tutmak mı silmek mi istediğini sorar.

### Kilit ekranı

Uygulamadan başlattığın bir koşu, yürüyüş ya da yarış saati kaydederken uygulama bunu kilit ekranında ve yeni iPhone’larda Dynamic Island’da gösterebilir: antrenmanın türü, geçen süre, mesafe ve tempo ya da yarışın o anki bölümü ve hedefine ya da en iyine göre durumun. Asla konum, asla harita yok. Oradaki düğmeler — Duraklat, Devam, Sonraki ara zaman, Bitir — uygulamadaki aynı düğmelerin yaptığını yapar; Bitir uygulamayı açar ve önce sorar. Kilitli telefonunu görebilen herkes bu sayıları okuyabilir; istersen Profil’de “Kilit ekranında göster” seçeneğinden kapatabilirsin. Antrenmanı bitirdiğin ya da attığın anda kaybolur. Android’de aynı sayılar ve düğmeler kaydın bildiriminde durur.

### İsteğe bağlı döngü verisi

İsteğe bağlı döngü girişi ekran yakalama koruması doğrulanana kadar kapalıdır. Etkinleştirildiğinde özel depo ayarlardan, dışa aktarımdan, paylaşımdan ve genel AI koçtan ayrıdır; verdiğin tarih ve seçimler yalnız sahibinin okuyabildiği hesap kaydında saklanır. Silme sağlık değerlerini temizler; eski cihaz yazımlarını reddetmek için yalnız sürüm makbuzu kalır. Çevrimdışı silme sunucu onayına kadar bekler. Hesap silme bu kaydı da kaldırır. Bu sürüm AI ile döngü bağlamı paylaşmaz.

### Sağlık ve saat verisi

Uygulama Apple Health ya da Health Connect’i yalnızca sen izin verdikten sonra, yalnızca yukarıda sayılan türler için ve yalnızca sana geri göstermek ve antrenman yükünü hesaplamak için okur; çevrimiçi koçu kullanırsan bunların bir özeti (nabız, uyku, HRV, kilo) “Koç, yemek kamerası ve yemek arama” bölümünde anlatıldığı gibi Anthropic’e gider. İzni telefonunun ayarlarından istediğin an geri alabilirsin; uygulama izinsiz de çalışmaya devam eder. Sağlık verisi hiçbir zaman reklam için kullanılmaz ve satılmaz. Uygulamanın saat uygulaması kaydettiği her antrenmanı, varsa GPS rotasıyla birlikte saatteki Apple Health’e yazar; bu Health’teki senin verindir, orada senin kontrolündedir. Garmin saat eşlersen, Garmin Connect uygulaması üzerinden saatle mesajlaşma (yarış planı saate, bölüm süreleri geri) yalnız telefonun ile saatin arasında kalır; bize hiçbir şey gelmez.

### Sağlık verisi özel nitelikli veridir

Apple Health ve Health Connect verilerini yalnızca açık onayın ve sistem izninle okuruz. Otomatik aktarım için hesabındaki güncel onayı da doğrularız. Bağlantı yoksa aktarım bekler. Verileri antrenman geçmişi ve yük hesabı için kullanırız. Çevrimiçi koça ayrıca izin verirsen sağlık özetin Anthropic’e gidebilir. Sağlık verilerini satmayız veya reklam için kullanmayız. Apple Watch kaydettiği antrenmanı ve varsa rotayı Apple Health’e yazabilir. Garmin saatle telefon arasında plan, tur süreleri ve seans sonuçları aktarılabilir. Yüzme ve bisiklet dahil içe aktarılan seanslar diğer antrenmanlar gibi saklanır. Samsung Health (Android) da aynı şekilde, Samsung’un Health Data SDK’sı üzerinden okunur: yalnız Samsung’un kendi izin ekranında izin verdikten sonra, yalnız o üç tür; oraya hiçbir şey yazılmaz. Bağlı cihazlar’dan bağlantıyı kesmek, oradan okunan antrenmanları telefonundan ve hesabından siler. Apple Health ya da Health Connect antrenmanları gibi, yalnız yapay zekâ onayını verip koçu kullanırsan koçun Anthropic’e gönderdiği özete girer; reklam ya da analiz için hiç kullanılmaz ve satılmaz.

### Yurt dışına aktarım

Kullandığımız hizmetler Türkiye dışında, bir kısmı AB/AEA dışındadır. Supabase (Supabase, Inc., ABD) hesap kopyanı sunucularda tutar. Anthropic (Anthropic, PBC, ABD) yukarıda anlatılan koç özetini ve yemek fotoğraflarını yalnız o isteği cevaplamak için alır. Vercel (Vercel Inc., ABD) hyathlete.esyapps.com’u, kayıt e-postanı doğrulayan sayfa dahil, barındırır ve sayfayı açtığında IP adresini ve tarayıcını görür. KVKK (m. 9) kapsamında bu aktarımlar açık rızana dayanır; GDPR kapsamında her sağlayıcının veri işleme sözleşmesindeki Avrupa Komisyonu Standart Sözleşme Maddelerine (m. 46). Sağlık verinin telefonundan çıkmasını istemiyorsan giriş yapma, sağlık uygulamanı bağlama, koçu ve yemek kamerasını kullanma; uygulamanın geri kalanı bunlar olmadan telefonunda çalışır.

### Toparlanma okumaları

Yakın uyku evreleri bir oturumda gruplandırılır ve son uyanış gününe atanır. En fazla 90 dakikalık aralık gruplama varsayımıdır; aralığın kendisi uyku sayılmaz. Bildirilen uyanıklık aralıkları çıkarılır, çakışan aralıklar bir kez sayılır. Evreler yoksa Health Connect uyku oturumu ölçülmüş uyku kalitesi değil, bildirilen aralığı sağlar. Evrelerden türetilen uyku kalitesi tahmindir. Okuma hataları boş sonuçlardan ayrı bildirilir; iOS boş sonucun reddedilen okuma izninden mi veri yokluğundan mı kaynaklandığını açıklamaz.

### Koç, yemek kamerası ve yemek arama

Çevrimiçi yapay zekâ için ayrı onay isteriz. Profil → Hesap bölümünden geri alabilirsin. İsteğine göre sunucumuz Anthropic’e (Claude) son sohbet mesajlarını, antrenman profilini, yaş grubunu, hedeflerini, yarış ve plan bilgilerini, seans ve beslenme özetlerini, uyku, nabız, HRV, kilo ve toparlanma bilgilerini iletebilir. Yazdığın sakatlık, sağlık durumu, diyet veya alerji de özete girebilir. Plan oluşturma, haftalık değerlendirme, not düzenleme, içe aktardığın PDF veya fotoğraf ve yemek tahmini için verdiğin görüntü ya da metin bu kapsamdadır. Sohbet mesajları hesabında saklanır. Paketli ürün araması sorgunu Open Food Facts’e gönderir.

### Garmin Connect

Yalnızca bağlarsan: Profil → Saatler → Garmin Connect. O zaman Garmin, kendi sayfasında izin verdiğin şeyleri HyAthlete’e gönderir: aktivitelerin (tür, saat, mesafe, nabız, kalori, tırmanış ve açık havadaki antrenmanda GPS rotası), günlük özetin (dinlenik nabız, adım, stres düzeyi), uykun ve HRV’n. Neden: bunları antrenman günlüğünde ve Toparlanma ekranında göstermek, her antrenmanı bir kez saymak (Garmin’in Apple Health ya da Health Connect’e de yazdığı bir antrenman Garmin’den tutulur, kopyası kenara alınır) ve antrenman yükünü hesaplamak için. “Planımı Garmin’e gönder”i açarsan, onayladığın plan günleri Garmin Connect takvimine gider; bu onay olmadan hiçbir şey gönderilmez. Kim işler: Supabase bunları, hesabının geri kalanı gibi sunucumuzdaki hesabında tutar (“Nerede duruyor”a bak); Garmin’in giriş anahtarları orada şifreli saklanır, asla telefonunda ya da bir kayıtta (log) durmaz. Yapay zekâ: koç bir yapay zekâdır — Anthropic’in Claude modeli. Garmin verin ona yalnızca “Koç Garmin verimi kullanabilir”i açarsan ulaşır (varsayılan olarak kapalı; açmadan önce açıklaması gösterilir); o zaman yukarıda anlatılan koç özetine Garmin antrenmanların, uykun, HRV’n ve dinlenik nabzın da girer ve yalnızca o isteği cevaplamak için Anthropic’e gönderilir. Garmin verisi hiçbir zaman yapay zekâ modeli eğitiminde kullanılmaz — ne bizim ne Anthropic’in tarafından — ve satılmaz, kiralanmaz, başka kimseyle paylaşılmaz. Koçu istediğin an yeniden kapatabilirsin; o andan sonra koça Garmin verisi gitmez. Bağlantıyı kesmek (aynı yerden) Garmin’e veri göndermeyi bırakmasını söyler ve Garmin’den gelen her şeyi siler: aktiviteler, uyku, HRV, dinlenik nabız, günlük özetler ve Garmin’e gönderilen antrenmanların kaydı. Hesabını silmek de aynısını yapar. Garmin verinin bir kopyasını istemek, düzeltilmesini ya da silinmesini istemek veya rızanı geri çekmek için istediğin an hyathlete@esyapps.com adresine yazabilirsin; Garmin antrenmanların dışa aktarabildiğin yedek dosyasında da yer alır.

### Diğer saatler ve spor servisleri

Yalnızca bağlarsan: Profil → Bağlı cihazlar. Polar, Withings ve Google Health (Fitbit, Pixel Watch) doğrudan bağlanır; COROS, Suunto, Wahoo ve Huawei, kendi programları uygulamayı onayladığında doğrudan bağlanır. Samsung, Amazfit ve Xiaomi saatleri bize hiç bağlanmaz: uygulama yalnızca kendi uygulamalarının Apple Sağlık'a ya da Health Connect'e nasıl yazacağını gösterir. Bağlı bir servis HyAthlete'e tamamladığın antrenmanları gönderir: spor, başlangıç saati, süre, mesafe, nabız özeti ve servis veriyorsa kalori, turlar ve GPS rotası. Bu sürümde uyku okunmaz. Google Health ve Huawei uygulamayı açtığında okunur; diğerleri yeni antrenmanları geldikçe sunucumuza gönderir. Neden: antrenman kaydında göstermek, birden çok kaynaktan gelen aynı antrenmanı bir kez saymak ve antrenman yükünü hesaplamak için. Bu antrenmanlar diğerleri gibi antrenman kaydının parçasıdır; bu yüzden koçu kullandığında koç özeti bunları da içerir (yukarıdaki koç bölümüne bak). Kim işler: Supabase bunları sunucumuzdaki hesabında tutar; her servisin giriş anahtarları orada şifreli saklanır, asla telefonunda ya da bir logda değil. Bu veriler asla reklam için ya da yapay zekâ modeli eğitmek için kullanılmaz, satılmaz, paylaşılmaz. Bağlantıyı kesmek (aynı yerde) servise göndermeyi bırakmasını söyler ve ondan gelen her şeyi siler; hesabını silmek de aynısını yapar.

### Strava

Yalnızca Strava kullanıyorsan; iki yolu var. Birincisi: Strava aktivitelerini telefonundaki Apple Sağlık'a ya da Health Connect'e yazabilir. HyAthlete bunları, yukarıdaki Sağlık bölümünde anlatıldığı gibi Sağlık antrenmanı olarak okur; Strava ile aramızda hiçbir veri alışverişi olmaz. İkincisi: Strava hesabını doğrudan bağlarsın: Profil → Bağlı cihazlar. O zaman Strava HyAthlete'e aktivitelerini gönderir: adı, spor, başlangıç saati, süre, mesafe, tırmanış, nabız özeti ve kalori. Rotan, fotoğrafların, takipçilerin ve yorumların gönderilmez. Neden: antrenman kaydında göstermek ve birden çok kaynaktan gelen aynı antrenmanı bir kez saymak için. Bu aktivitelerde farklı olan: Strava bağlantısından gelenler asla yapay zekâ koçuna, plan yazıcısına ya da başka bir yapay zekâya gönderilmez, yapay zekâ modeli eğitmek için kullanılmaz ve yalnızca sana gösterilir. Aynı antrenman saatinden ya da Sağlık'tan da geldiyse koçun kullanabildiği kopya odur. Kim işler: Supabase bunları sunucumuzdaki hesabında tutar; Strava'nın giriş anahtarları orada şifreli saklanır, asla telefonunda ya da bir logda değil. Bu veriler asla reklam için kullanılmaz, satılmaz, paylaşılmaz. Bağlantıyı kesmek (aynı yerde) HyAthlete'in Strava'daki erişimini geri alır ve bağlantıdan gelen her şeyi siler. HyAthlete'i Strava'nın kendi ayarlarından kaldırırsan ya da bir aktiviteyi Strava'da silersen, aynısı burada da silinir. Hesabını silmek de aynısını yapar.

### Yüzme

Elle kaydettiğin bir yüzme (havuz ya da açık su; süre, mesafe, havuz boyu ve girersen nabız ve zorluk) diğer antrenmanlar gibi tutulur: telefonunda ve hesabında. İzin verirsen uygulama bunu Apple Sağlık'a ya da Health Connect'e yüzme antrenmanı olarak da yazar. Apple Watch'ta saat uygulaması havuz ve açık su yüzmelerini kaydeder ve diğer antrenmanları gibi Apple Sağlık'a yazar; açık suda GPS rotası kaydedildiyse onunla birlikte. Yüzme asla koşu mesafene sayılmaz.

### Öğün planı

Bir öğün planı yaparsan hesabın öğün tercihlerini tutar: beslenme şekli, alerjenler ve çıkardığın yiyecekler, günlük öğün sayısı, sıcak ya da soğuk ve tatlı ya da tuzlu tercihi ve planın kendisi. Alerjenler ve çıkardığın yiyecekler önce sunucumuzda uygulanır: yalnızca yiyebileceğin tarifler devam eder. Planı yazmak için sunucumuz Anthropic'in Claude modeline yalnızca planın tarihlerini, her günün türünü (antrenman, dinlenme ya da yarış haftası), her günün kalori aralığını ve protein hedefini, öğün ve tat tercihlerini ve besin değerleriyle tarif kodlarından oluşan bir listeyi gönderir. Adın, e-postan, kilon, alerjilerin ya da başka bir sağlık kaydın gönderilmez; model yalnızca bu listeden tarif seçer ve bu veriler yapay zekâ modeli eğitmek için kullanılmaz. Model cevap veremezse plan sunucumuzda sabit kurallarla yapılır. Alışveriş listesi ve işaretlerin telefonunda kalır. "Yedim" öğünü, kendin kaydettiğin bir öğün gibi beslenme kaydına ekler. Planı ya da hesabını silmek planı da siler. Tarif besin değerleri USDA FoodData Central'dan gelir.

### Rota videosu

Rota videosu, bir antrenmanın rotası ve sayılarından telefonunda yapılır; bunun için bize hiçbir şey yüklenmez. Haritayı çizmek için uygulama harita görüntülerini OpenFreeMap'ten (OpenStreetMap verisiyle yapılır) ve yükselti görüntülerini Amazon Web Services'teki herkese açık arazi verisinden yükler; bu yüzden video yapılırken bu servisler IP adresini ve hangi bölgenin çizildiğini görür. Hazır video yalnızca sen seçersen Fotoğraflar'a kaydedilir ya da Instagram'a veya başka bir uygulamaya verilir. Free pakette bir video için önce bir ödüllü reklam gerekebilir (Reklamlar'a bak).

### Liderlik tablosu

Sen açmadıkça kapalı. Açıkken diğer sporcular yalnızca seçtiğin ismi, division’ını ve yayınladığın dereceleri görür — başka hiçbir şeyi, ve asla uykunu, öğünlerini, kilonu, yaş grubunu ya da notlarını değil. İstasyon sürelerin yaş grubu karşılaştırmasında da yalnız toplu medyan olarak sayılır.

### Uygulamadan gönderdiğin geri bildirim

Yalnızca sen gönderdiğinde. Bir geri bildirim yazdığın metni, seçtiğin kategoriyi, verdiysen 1–5 puanı ve seninle iletişime geçip geçemeyeceğimizi (izin verdiysen hesabının e-posta adresine yazarız) içerir. Sorunu yeniden üretebilmemiz için uygulama kendi sürümünü ve build numarasını, platformu ve işletim sistemi sürümünü, cihaz modelini, uygulama dilini ve gönderdiğin ekranı ekler. Sağlık, konum, rota ve döngü verisi asla eklenmez. Hesabına bağlıdır; yalnızca biz, hataları düzeltmek ve uygulamayı iyileştirmek için okuruz; paylaşılmaz, satılmaz. Çevrimdışıysan gönderilebilene kadar bu telefonda bekler. Hesabını sildiğinde silinir. Fotoğraf ya da ekran görüntüsü eklersen gördüğün gibi gönderilir: telefonda en fazla 1600 piksele küçültülür ve yeniden kodlanır, kamera ve konum bilgileri yüklemeden önce silinir. Yalnızca senin ve bizim açabildiğimiz, hesabına özel bir klasörde saklanır, yalnızca geri bildirimini anlamak için kullanılır, paylaşılmaz, satılmaz. Hesabını sildiğinde uygulama önce onları kaldırır; bu başarısız olursa silme durur ve tekrar denemeni ister. Daha önce silinmesini bizden isteyebilirsin.

### Paylaşım kartları

Paylaşım kartında antrenmanın sayıları, tarihi ve başlangıç saati ile rota var. Harita açıkken (varsayılan; Paylaş düğmesinin yanından değiştirilir) rota gerçek bir haritanın üstüne çizilir: o tek görüntü kartı yaptığın anda iPhone’da Apple Haritalar’dan, Android’de Google Haritalar’dan alınır; bu şirketler kabaca nerede antrenman yaptığını öğrenir ve kart, gönderdiğin herkese o yeri gösterir. Harita kapalıyken düz çizilen rota kullanılır, hiçbir şey alınmaz. Kart bölümünü, cinsiyetini ya da yarış formatını hiçbir zaman yazmaz. Rota yoksa alt kısım boş kalır. Paylaşmadan önce kartı kontrol et.

### Reklamlar (Free ve Plus)

HyAthlete 1.0.4, Unity LevelPlay ve Meta Audience Network adaptörünü içerir. Etkinse Google AdMob izin kontrolünden sonra Free’de kişiselleştirilmemiş banner, Free ve Plus’ta isteğe bağlı video gösterebilir. Google IP, cihaz ve gösterim bilgilerini alabilir. Ödüller tek kullanımlık kodla doğrulanır. Sağlık ve antrenman verileri gönderilmez. LevelPlay yapılandırıldığında Android’de başlar. iPhone’da başlaması için izlemeye izin vermen gerekir. Başlatma sırasında Unity ve ağ ortakları IP adresini, cihaz ve uygulama tanımlayıcılarını, yazılım sürümlerini ve tanılama verilerini işleyebilir. HyAthlete onlara hesap kimliğini vermez. Unity, Android’de ölçüm ve sahtekârlığı önleme amacıyla IP adresinden yaklaşık konum çıkarabilir. Uygulama Android reklam kimliği iznini engeller. Unity’nin gizlilik politikası unity.com/legal/privacy-policy adresindedir. Takip izni kişiselleştirilmiş reklam onayı sayılmaz. Uygulama her açılışta ve ön plana dönüşte LevelPlay kişiselleştirme onayını kapalı tutar. İzin geri alındığında çalışan SDK’ya da bu kısıtlama yeniden iletilir.

### Meta

Meta Platforms Ireland Ltd. Facebook ve Instagram reklamlarından gelen yüklemeleri ölçmek için otomatik olaylar alabilir. Bu özellik Android’de yapılandırıldığında, iPhone’da ise ayrıca takip izni verdiğinde çalışır. Bunlar yükleme, açılış ve ayarlara bağlı olarak satın alma, olay zamanı, kurulum kimliği, IP adresi, uygulama ve cihaz bilgilerini içerebilir. iPhone’da izin vermezsen Meta SDK başlamaz. Ayarlar → Gizlilik ve Güvenlik → Takip bölümünden izni geri aldığında takip, reklam kimliği toplama ve otomatik olay kaydı kapanır. Android’de reklam kimliği izni engellenir. Ayrıntılar facebook.com/privacy/policy adresinde.

### Başka kim görüyor

Sağlık, döngü, beslenme veya antrenman kayıtlarını, e-posta adresini ve hesap kimliğini reklam ağlarına asla göndermeyiz. Bu kayıtları reklam hedeflemek ya da zamanlamak için kullanmayız.

### Sen ne yapabilirsin

Antrenman, öğün, günlük kayıt, yarış ve sohbetlerini JSON dosyasına aktarabilir, bu dosyayı geri yükleyebilir veya Profil → Hesap bölümünden hesabını silebilirsin. Hesabı silmek sunucudaki kopyayı ve geri bildirim fotoğraflarını da siler. Yedek yüklemek sağlık veya yapay zekâ onayı vermez. Hesabındaki koç notlarını yönetebilirsin. Geri yüklenen notlar yapay zekâ onayınla koç tarafından, yemek tercihlerin de öğün planı için kullanılabilir. JSON yedeklerini ve Excel dosyalarını güvenli tut.

Hesabını uygulamadan ya da e-postayla nasıl silersin: https://hyathlete.esyapps.com/delete-account

### Bunu kim yürütüyor, bize nasıl ulaşırsın

EsyApps — Elif Sara Yağmur Karayel

hyathlete@esyapps.com

---

## Deutsch

**Datenschutz**
Zuletzt aktualisiert 2026-12-12

Was die App speichert, wo sie es speichert und was du dagegen tun kannst.

### Geräteübergreifendes Löschen

Löschbelege speichern Eintragskennungen, Löschzeit und Version in deinem privaten Konto bis zur Kontolöschung. Sie enthalten keine Trainings-, Essens- oder Gesprächsinhalte und verhindern die Wiederherstellung gelöschter Einträge aus alten Gerätekopien. Andere Geräte übernehmen Löschungen beim Wiederverbinden. Tageseinträge und Programme können am selben Tag bewusst neu erstellt werden. Ein serverseitiger Generationszähler bleibt bis zur Kontolöschung erhalten, damit alte Kopien sie nicht überschreiben. Die Gerätezeit erteilt keine Wiederherstellungsberechtigung.

### Ausstehende Kontoänderungen

Aktive GPS-Aufzeichnungen des Telefons und Rennergebnisse werden für jedes angemeldete Konto getrennt gespeichert. Ein Kontowechsel stoppt den bisherigen GPS-Empfänger und verwirft ausstehende KI-Anfragen; eine bereits vom Server empfangene Anfrage kann nicht zurückgerufen werden. Gespeicherte, noch nicht synchronisierte Änderungen bleiben in einer lokalen Warteschlange des Kontos und werden bei erneuter Verbindung wieder versucht. Löschkennungen bleiben lokal erhalten, damit eine ältere Sicherung gelöschte Einträge nicht wiederherstellt, bis zum ausdrücklichen erneuten Speichern oder zur Kontolöschung. Das Leeren des Coach-Chats verwirft auch ausstehende Antworten. Alte vorläufige Aufzeichnungen ohne bekannten Eigentümer werden keinem neuen Konto zugeordnet.

### Noch nicht gespeicherte Rennergebnisse

Der Renn-Timer behält ein vorläufiges Ergebnis mit Splits und vorhandener Herzfrequenz-Zusammenfassung auf diesem Telefon. Beim Beenden wird es nicht gelöscht: Es bleibt bis zum Speichern im Trainingsprotokoll oder zum ausdrücklichen Verwerfen. Bei einem Speicherfehler erscheint eine Warnung; das Schließen der App kann das Ergebnis im Arbeitsspeicher verlieren. Entwürfe für Notizen und RPE gehören nicht zu diesem Wiederherstellungsdatensatz.

### Mahlzeitenschätzungen

Wenn du eine geschätzte Mahlzeit speicherst, bleiben die Schätzungskennzeichnung und eine vom Modell gemeldete Konfidenz bei der Mahlzeit auf diesem Telefon und nach erfolgreicher Synchronisierung in deinem Konto. Die Modellkonfidenz ist keine gemessene Genauigkeit. Bei älteren Einträgen unbekannter Herkunft wird diese Information nicht erfunden.

### Was die App speichert

Alles, was du einträgst: Einheiten, Zeiten, Splits, RPE, Notizen, Schlaf, Mahlzeiten, Wasser und Gewicht. Wenn du Apple Health oder Health Connect verbindest, zusätzlich das, was deine Uhr aufgezeichnet hat: Trainings mit Distanz, Energie und GPS-Strecke, die Herzfrequenz als Reihe von Messwerten über jedes Training, Schlaf, Ruhepuls, Herzfrequenzvariabilität (HRV), Schritte und Gewicht. Diese Herzfrequenz-Reihe wird beim Training gespeichert, auf dem Telefon und in deinem Konto. Unter Android liest die App, wenn du Samsung Health verbindest, dort drei Arten, nur lesend: Trainings (Trainingseinheiten mit ihren Standortdaten), Herzfrequenz und Schlaf. Wenn du ein Konto anlegst, deine E-Mail-Adresse.

### Deine E-Mail-Adresse

Die E-Mail-Adresse deines Kontos nutzen wir, um dein Konto zu führen (Anmeldung, Bestätigung, Passwort zurücksetzen) und dir zu HyAthlete zu schreiben: Neuigkeiten zur App, Rückfragen zu deinem Feedback und wichtige Änderungen an der App oder diesem Hinweis. Gelegentlich senden wir auch HyAthlete-News; du kannst sie jederzeit beenden, indem du antwortest oder an hyathlete@esyapps.com schreibst. Wir verkaufen deine E-Mail-Adresse nie und geben sie nicht für Werbung anderer Unternehmen weiter.

### Anmelden mit Apple oder Google

Wenn du dich mit Apple oder Google anmeldest, bestätigt dieses Unternehmen nur, wer du bist. Wir erhalten deine E-Mail-Adresse (bei Apple kann es eine private Weiterleitungsadresse sein), deinen Namen, wenn du ihn teilst (Apple sendet ihn nur bei der ersten Anmeldung, und du kannst ihn weglassen), und eine Kennung deines Kontos bei diesem Anbieter. Sonst nichts: keine Kontakte, keinen Kalender, keine Gesundheits- oder Fitnessdaten von Google. Wir nutzen diese Angaben nur, um dein Konto zu führen, wie bei der Anmeldung per E-Mail. Wenn du dein Konto auf einem iPhone löschst, bitten wir Apple außerdem, den Zugriff von HyAthlete zu widerrufen; auf Android kannst du ihn selbst unter Apple-ID → Passwort & Sicherheit → Mit Apple anmelden entfernen.

### Konten auf diesem Telefon

Lokale App-Sammlungen werden für jedes Konto getrennt gespeichert. Abmelden blendet die Kontodaten aus; erneutes Anmelden öffnet die lokale Kopie. Vorhandene Daten werden anhand des gespeicherten Eigentümers übertragen, nie dem nächsten angemeldeten Nutzer zugeordnet. Ältere Daten ohne Zuordnung bleiben zur Wiederherstellung auf dem Telefon und werden nicht automatisch in ein neues Konto hochgeladen. Bereits von älteren Versionen vermischte Kontosicherungen lassen sich dadurch nicht zuordnen.

### Wo es liegt

Zuerst auf deinem Telefon — das ist die Kopie, die die App liest, und sie funktioniert ganz ohne Verbindung. Wenn du dich anmeldest, liegt zusätzlich eine Kopie in deinem Konto auf unserem Server, damit dein Training ein verlorenes Telefon übersteht und deine anderen Geräte erreicht. Ohne Konto geht nichts von deinem Training in ein Konto auf unserem Server (was das Telefon auch ohne Konto verlässt — Werbung, App-Ereignisse auf dem iPhone, der Coach und die Essens-Kamera — steht in den Abschnitten unten). Trägst du deinen Plan oder ein Rennen in den Telefonkalender ein, landen diese Einträge in einem HyAthlete-Kalender auf diesem Telefon und gehören der Kalender-App des Telefons; die App liest nichts aus deinem Kalender und ändert oder entfernt nur Einträge, die sie selbst angelegt hat – auch die anstehenden Einträge eines Plans, wenn du ihn verlässt oder ersetzt. Die Kopie in deinem Konto liegt bei Supabase. Diese Kontokopie liegt Zeile für Zeile vor — jede Einheit, Mahlzeit, jeder Tag, jedes Rennen und jede Coach-Nachricht, die du schreibst oder erhältst — dazu eine Sicherungskopie der ganzen App vom Telefon (deine Einstellungen und der Chat eingeschlossen) und, für den Coach und die Essens-Kamera, ein Tageszähler, wie oft du sie benutzt hast, nur als Zahl. Nichts davon wird nach einer Frist gelöscht: Es bleibt, bis du den Eintrag löschst, den Chat leerst oder das Konto löschst.

### Ausstehende Aufnahmen

Eine beendete Telefonaufnahme bleibt bis zur erfolgreichen Speicherung des Trainings lokal wiederherstellbar. Wiederholungen nutzen dieselbe Trainingskennung. Bei Speicherfehlern können neue Daten nur im Arbeitsspeicher liegen: App offen lassen und erneut versuchen; beim Prozessende können sie verloren gehen. Bearbeiten oder erneutes Speichern eines vorhandenen Trainings erzeugt keinen weiteren Health-Eintrag; Änderungen werden nicht an Health übertragen.

### Telefonaufzeichnung fortsetzen

Beim erneuten Öffnen einer unvollendeten Aufzeichnung versucht die App, die Standorterfassung im Vordergrund bei vorhandener Berechtigung wiederherzustellen. Nicht aufgezeichnete Positionen bei gestopptem oder ausgesetztem Telefon lassen sich nicht rekonstruieren. Bei Fehlern bleibt die Sitzung erhalten; prüfe die Berechtigung und versuche es erneut. Vereinfachte Routenpunkte werden zusätzlich zur bestehenden Sicherung mit der Trainingszeile synchronisiert.

### Standort

Die App liest deinen Standort nur, solange eine in der App gestartete Aufzeichnung läuft. Diese Aufzeichnung läuft auch bei ausgeschaltetem Bildschirm und in einer anderen App weiter — genau dafür ist sie da — und endet in dem Moment, in dem du die Einheit beendest oder verwirfst. Zwischen zwei Einheiten wird nichts gelesen, und während eine Aufzeichnung läuft, zeigt das iPhone einen blauen Hinweis und Android eine Benachrichtigung; unsichtbar geschieht das also nie. Die Route wird bei dieser Einheit gespeichert: auf deinem Handy und, wenn du ein Konto verbunden hast, in deiner eigenen Cloud-Sicherung. Weitergegeben wird sie nicht. Für die Darstellung auf einer Karte werden Kartenkacheln von Apple (iPhone) beziehungsweise Google (Android) geladen; diese Unternehmen können also grob sehen, wo die Route liegt, solange die Karte zu sehen ist. Die einfache gezeichnete Route kommt ganz ohne Netz aus; eine Teilen-Karte mit Karte lädt dieses eine Kartenbild beim Erstellen (siehe „Teilen-Karten“). Die Berechtigung kannst du jederzeit in den Handy-Einstellungen unter HyAthlete zurücknehmen. Jeder Punkt einer gespeicherten Strecke behält die Uhrzeit seiner Aufzeichnung, damit die App deine Pace für jeden Kilometer zeigen kann; aus Apple Health importierte Strecken behalten die Zeiten, die Health liefert. Während eine Aufzeichnung läuft, führt die App außerdem ein kurzes Protokoll darüber, wann sie lief, in den Hintergrund ging, unterbrochen oder neu gestartet wurde – nur Zeiten und Ereignisnamen, nie eine Position – und speichert es mit der Einheit, damit sich eine Lücke in der Strecke erklären lässt. Pausierst du länger als zehn Minuten oder lässt eine Aufzeichnung liegen, schaltet die App den Standort von selbst ab; wenn du zurückkommst, fragt sie, ob das Aufgezeichnete behalten oder gelöscht werden soll.

### Sperrbildschirm

Während ein Lauf, ein Spaziergang oder die Wettkampfuhr, die du gestartet hast, aufzeichnet, kann die App das auf dem Sperrbildschirm und auf neueren iPhones in der Dynamic Island zeigen: die Art der Einheit, die laufende Zeit, Distanz und Pace oder den aktuellen Wettkampfabschnitt und wie du gegenüber deinem Ziel oder deiner Bestzeit stehst. Nie eine Position und nie eine Karte. Die Tasten dort — Pause, Fortsetzen, Nächster Split, Beenden — tun genau das, was dieselben Tasten in der App tun; Beenden öffnet die App und fragt zuerst. Wer dein gesperrtes Handy sehen kann, kann diese Zahlen lesen; du kannst das im Profil unter „Auf dem Sperrbildschirm zeigen“ abschalten. Es verschwindet in dem Moment, in dem du die Einheit beendest oder verwirfst. Auf Android stehen dieselben Zahlen und Tasten in der Benachrichtigung der Aufzeichnung.

### Optionale Zyklusdaten

Die optionale Zykluseingabe bleibt bis zur geprüften Aufnahmesperre geschlossen. Der private Speicher ist getrennt von Einstellungen, Exporten, Teilen und allgemeinem KI-Coach. Daten und Angaben liegen in einem nur dem Kontoinhaber zugänglichen Datensatz. Löschen entfernt Gesundheitswerte; eine Revision verhindert alte Schreibzugriffe. Offline-Löschung wartet auf Serverbestätigung. Kontolöschung entfernt den Datensatz. Diese Version sendet keinen Zykluskontext an KI.

### Gesundheits- und Uhrdaten

Die App liest Apple Health oder Health Connect erst, nachdem du die Erlaubnis gegeben hast, nur die oben genannten Arten, und nur, um sie dir zu zeigen und deine Trainingsbelastung zu berechnen; nutzt du den Online-Coach, geht eine Zusammenfassung davon (Puls, Schlaf, HRV, Gewicht) an Anthropic, wie unter „Coach, Essens-Kamera und Essenssuche“ beschrieben. Du kannst die Erlaubnis jederzeit in den Einstellungen deines Telefons zurücknehmen; die App funktioniert auch ohne sie. Gesundheitsdaten werden nie für Werbung genutzt und nie verkauft. Die Uhr-App schreibt jedes aufgezeichnete Training in Apple Health auf der Uhr, mit seiner GPS-Strecke, wenn eine aufgezeichnet wurde; das sind deine Daten in Health, dort unter deiner Kontrolle. Wenn du eine Garmin-Uhr koppelst, tauscht die App über die Garmin-Connect-App auf deinem Telefon Nachrichten mit ihr aus (den Rennplan zur Uhr, die Abschnittszeiten zurück); diese Nachrichten bleiben auf deinem Telefon und der Uhr, nichts davon gelangt zu uns.

### Gesundheitsdaten sind besonders geschützt

Wir lesen Apple Health und Health Connect nur mit deiner ausdrücklichen Einwilligung und der Systemfreigabe. Der automatische Import wartet auch offline, bis wir deine aktuelle Entscheidung im Konto bestätigen können. Wir verwenden die Daten für deinen Trainingsverlauf und deine Belastung. Mit eigener KI-Einwilligung kann Anthropic eine Gesundheitsübersicht erhalten. Wir verkaufen keine Gesundheitsdaten und nutzen sie nie für Werbung. Die Apple Watch kann Training und Route in Apple Health speichern. Garmin-Uhr und Telefon können Pläne, Rundenzeiten und Ergebnisse austauschen. Importierte Schwimm- und Radeinheiten speichern wir wie andere Trainings. Samsung Health (Android) wird genauso gelesen, über Samsungs Health Data SDK: erst nachdem du es in Samsungs eigenem Berechtigungsbildschirm erlaubt hast, nur diese drei Arten, und es wird nichts hineingeschrieben; das Trennen unter Verbundene Geräte löscht die daraus gelesenen Trainings auf dem Telefon und in deinem Konto. Wie Trainings aus Apple Health oder Health Connect gehören sie nur dann zur Coach-Zusammenfassung an Anthropic, wenn du den Coach nach deiner KI-Einwilligung nutzt; sie werden nie für Werbung oder Analysen genutzt und nie verkauft.

### Übermittlung ins Ausland

Die Dienste, die wir nutzen, sitzen außerhalb der Türkei und teils außerhalb des EWR. Supabase (Supabase, Inc., USA) speichert deine Kontokopie auf Servern. Anthropic (Anthropic, PBC, USA) erhält die oben beschriebene Coach-Zusammenfassung und Essensfotos, nur um diese Anfrage zu beantworten. Vercel (Vercel Inc., USA) hostet hyathlete.esyapps.com, auch die Seite, die deine Anmelde-E-Mail bestätigt, und sieht beim Öffnen deine IP-Adresse und deinen Browser. Nach dem KVKK (Art. 9) beruhen diese Übermittlungen auf deiner ausdrücklichen Einwilligung; nach der DSGVO auf den Standardvertragsklauseln der Europäischen Kommission im Auftragsverarbeitungsvertrag des jeweiligen Anbieters (Art. 46). Wenn deine Gesundheitsdaten das Telefon nicht verlassen sollen, melde dich nicht an, verbinde keine Gesundheits-App und nutze weder den Coach noch die Essens-Kamera — der Rest der App funktioniert ohne sie auf deinem Telefon.

### Erholungswerte

Nahe Schlafphasen werden zu einer Sitzung gruppiert und dem Tag des letzten Aufwachens zugeordnet. Ein Abstand von bis zu 90 Minuten ist eine Gruppierungsannahme; die Lücke zählt nicht als Schlaf. Gemeldete Wachzeiten werden ausgeschlossen, Überschneidungen einmal gezählt. Ohne Phasen liefert eine Health-Connect-Sitzung ihr gemeldetes Intervall, keine gemessene Schlafqualität. Aus Phasen abgeleitete Qualität bleibt eine Schätzung. Lesefehler werden von leeren Ergebnissen getrennt; iOS verrät nicht, ob ein leeres Ergebnis eine verweigerte Leseberechtigung oder fehlende Daten bedeutet.

### Coach, Essens-Kamera und Essenssuche

Für Online-KI bitten wir gesondert um deine Einwilligung. Du kannst sie unter Profil → Konto widerrufen. Je nach Anfrage kann unser Server letzte Nachrichten, Trainingsprofil, Altersgruppe, Ziele, Wettkämpfe, Pläne, Trainings- und Ernährungsübersichten, Schlaf, Puls, HRV, Gewicht und Erholung an Anthropic (Claude) senden. Auch angegebene Verletzungen, Erkrankungen, Ernährungsweisen und Allergien können enthalten sein. Dies gilt für Planerstellung, Wochenrückblick, Bearbeitung von Notizen, importierte PDFs oder Fotos und Essensschätzungen per Bild oder Text. Chatnachrichten bleiben im Konto. Bei verpackten Lebensmitteln geht deine Suche an Open Food Facts.

### Garmin Connect

Nur wenn du es verbindest, unter Profil → Uhren → Garmin Connect. Dann schickt Garmin an HyAthlete, was du auf Garmins eigener Seite erlaubst: deine Aktivitäten (Art, Zeit, Distanz, Herzfrequenz, Kalorien, Höhenmeter und bei einer Einheit im Freien die GPS-Strecke), deine Tageszusammenfassung (Ruhepuls, Schritte, Stresslevel), deinen Schlaf und deine HRV. Wozu: um sie in deinem Trainingstagebuch und auf dem Erholungs-Bildschirm zu zeigen, jede Einheit nur einmal zu zählen (eine Einheit, die Garmin auch in Apple Health oder Health Connect geschrieben hat, wird von Garmin übernommen, ihre Kopie beiseitegelegt) und deine Trainingsbelastung zu berechnen. Schaltest du „Meinen Plan an Garmin senden“ ein, kommen die Plantage, die du bestätigst, in deinen Garmin-Connect-Kalender; ohne diese Bestätigung wird nichts gesendet. Wer sie verarbeitet: Supabase speichert sie wie den Rest deines Kontos in deinem Konto auf unserem Server (siehe „Wo es liegt“); Garmins Anmeldeschlüssel liegen dort verschlüsselt, nie auf deinem Telefon und nie in einem Protokoll. KI: Der Coach ist eine KI – das Modell Claude von Anthropic. Deine Garmin-Daten erreichen ihn nur, wenn du „Der Coach darf meine Garmin-Daten nutzen“ einschaltest (standardmäßig aus, mit einer Erklärung vor dem Einschalten); dann enthält die oben beschriebene Coach-Zusammenfassung deine Garmin-Einheiten, deinen Schlaf, deine HRV und deinen Ruhepuls und wird nur zur Beantwortung dieser Anfrage an Anthropic gesendet. Garmin-Daten werden nie zum Training von KI-Modellen verwendet – weder von uns noch von Anthropic – und nie verkauft, vermietet oder an andere weitergegeben. Du kannst den Coach jederzeit wieder ausschalten; ab dann gehen keine Garmin-Daten mehr an ihn. Trennen (an derselben Stelle) weist Garmin an, nichts mehr zu senden, und löscht alles, was von Garmin kam: Aktivitäten, Schlaf, HRV, Ruhepuls, Tageszusammenfassungen und die Liste der an Garmin gesendeten Trainings. Das Löschen deines Kontos bewirkt dasselbe. Du kannst jederzeit eine Kopie deiner Garmin-Daten verlangen, sie berichtigen oder löschen lassen oder deine Einwilligung widerrufen, indem du an hyathlete@esyapps.com schreibst; deine Garmin-Einheiten sind außerdem in der Backup-Datei, die du exportieren kannst.

### Andere Uhren und Fitnessdienste

Nur wenn du einen verbindest, unter Profil → Verbundene Geräte. Polar, Withings und Google Health (Fitbit, Pixel Watch) verbinden sich direkt; COROS, Suunto, Wahoo und Huawei verbinden sich direkt, sobald ihre Programme die App freigeben. Uhren von Samsung, Amazfit und Xiaomi werden nie mit uns verbunden: Die App zeigt nur, wie ihre eigene App in Apple Health oder Health Connect schreibt. Ein verbundener Dienst schickt HyAthlete deine abgeschlossenen Trainings: Sportart, Startzeit, Dauer, Distanz, eine Herzfrequenz-Zusammenfassung und, wenn der Dienst sie liefert, Kalorien, Runden und die GPS-Strecke. Schlaf wird in dieser Version nicht gelesen. Google Health und Huawei werden gelesen, wenn du die App öffnest; die anderen schicken neue Trainings an unseren Server, sobald sie eintreffen. Wozu: um sie in deinem Trainingstagebuch zu zeigen, eine Einheit, die aus mehreren Quellen kommt, nur einmal zu zählen und deine Trainingsbelastung zu berechnen. Diese Einheiten gehören wie alle anderen zu deinem Trainingstagebuch; wenn du den Coach nutzt, enthält seine Zusammenfassung sie also auch (siehe den Coach-Abschnitt oben). Wer sie verarbeitet: Supabase speichert sie in deinem Konto auf unserem Server; die Anmeldeschlüssel jedes Dienstes liegen dort verschlüsselt, nie auf deinem Telefon und nie in einem Protokoll. Diese Daten werden nie für Werbung oder zum Training von KI-Modellen verwendet und nie verkauft oder weitergegeben. Trennen (an derselben Stelle) weist den Dienst an, nichts mehr zu senden, und löscht alles, was von ihm kam; das Löschen deines Kontos bewirkt dasselbe.

### Strava

Nur wenn du Strava nutzt, und es gibt zwei Wege. Erstens: Strava kann deine Aktivitäten in Apple Health oder Health Connect auf deinem Telefon schreiben. HyAthlete liest sie dann als Health-Trainings, wie im Health-Abschnitt oben beschrieben, und wir tauschen nichts mit Strava aus. Zweitens: Du verbindest dein Strava-Konto direkt, unter Profil → Verbundene Geräte. Strava schickt HyAthlete dann deine Aktivitäten: Name, Sportart, Startzeit, Dauer, Distanz, Höhenmeter, eine Herzfrequenz-Zusammenfassung und Kalorien. Nicht deine Strecke, nicht deine Fotos, nicht deine Follower oder Kommentare. Wozu: um sie in deinem Trainingstagebuch zu zeigen und eine Einheit, die aus mehreren Quellen kommt, nur einmal zu zählen. Was bei diesen Aktivitäten anders ist: Was über die Strava-Verbindung kommt, wird nie an den KI-Coach, den Planschreiber oder eine andere KI geschickt, nie zum Training von KI-Modellen verwendet und nur dir gezeigt. Wenn dieselbe Einheit auch von deiner Uhr oder aus Health kam, ist diese Kopie die, die der Coach nutzen darf. Wer sie verarbeitet: Supabase speichert sie in deinem Konto auf unserem Server; Stravas Anmeldeschlüssel liegen dort verschlüsselt, nie auf deinem Telefon und nie in einem Protokoll. Diese Daten werden nie für Werbung verwendet und nie verkauft oder weitergegeben. Trennen (an derselben Stelle) entzieht HyAthlete den Zugriff bei Strava und löscht alles, was über die Verbindung kam. Wenn du HyAthlete in Stravas eigenen Einstellungen entfernst oder eine Aktivität bei Strava löschst, wird dasselbe hier gelöscht. Dein Konto zu löschen bewirkt dasselbe.

### Schwimmen

Eine Schwimmeinheit, die du von Hand einträgst (Becken oder Freiwasser, mit Dauer, Distanz und Beckenlänge sowie Herzfrequenz und Anstrengung, wenn du sie angibst), wird wie jede andere Einheit gespeichert: auf deinem Telefon und in deinem Konto. Wenn du es erlaubst, schreibt die App sie außerdem als Schwimmtraining in Apple Health oder Health Connect. Auf der Apple Watch zeichnet die Uhr-App Schwimmen im Becken und im Freiwasser auf und schreibt es wie ihre anderen Trainings in Apple Health, beim Freiwasser mit der GPS-Strecke, wenn eine aufgezeichnet wurde. Schwimmen zählt nie zu deiner Laufdistanz.

### Essensplan

Wenn du einen Essensplan erstellst, speichert dein Konto deine Essensvorlieben: Ernährungsweise, Allergene und Lebensmittel, die du weglässt, Mahlzeiten pro Tag, warm oder kalt und süß oder herzhaft sowie den Plan selbst. Allergene und weggelassene Lebensmittel werden zuerst auf unserem Server angewendet: Nur Rezepte, die du essen darfst, gehen weiter. Um den Plan zu schreiben, schickt unser Server dem Modell Claude von Anthropic nur die Daten des Plans, die Art jedes Tages (Training, Ruhetag oder Wettkampfwoche), den Kalorienbereich und das Proteinziel jedes Tages, deine Mahlzeiten- und Geschmacksvorlieben sowie eine Liste von Rezeptcodes mit ihren Nährwerten. Name, E-Mail, Gewicht, Allergien oder andere Gesundheitsdaten werden nicht mitgeschickt; das Modell wählt nur Rezepte aus dieser Liste, und die Daten werden nicht zum Training von KI-Modellen verwendet. Kann das Modell nicht antworten, erstellt unser Server den Plan nach festen Regeln. Die Einkaufsliste und deine Häkchen bleiben auf deinem Telefon. "Gegessen" trägt die Mahlzeit wie eine selbst erfasste Mahlzeit in dein Ernährungstagebuch ein. Das Löschen des Plans oder deines Kontos löscht ihn. Die Nährwerte der Rezepte stammen aus USDA FoodData Central.

### Streckenvideo

Ein Streckenvideo entsteht auf deinem Telefon aus der Strecke und den Werten einer Einheit; dafür wird nichts zu uns hochgeladen. Um die Karte zu zeichnen, lädt die App Kartenbilder von OpenFreeMap (aus OpenStreetMap-Daten) und Höhenbilder aus den öffentlichen Geländedaten bei Amazon Web Services; während das Video entsteht, sehen diese Dienste also deine IP-Adresse und welches Gebiet gezeichnet wird. Das fertige Video wird nur dann in deinen Fotos gespeichert oder an Instagram oder eine andere App übergeben, wenn du das wählst. Im Free-Plan kann ein Video zuerst eine Belohnungsanzeige brauchen (siehe Werbung).

### Die Rangliste

Aus, bis du sie einschaltest. Wenn sie an ist, sehen andere Athleten den Namen, den du gewählt hast, deine Division und die Zeiten, die du veröffentlicht hast — sonst nichts, und nie deinen Schlaf, deine Mahlzeiten, dein Gewicht, deine Altersgruppe oder deine Notizen. Deine Stationszeiten zählen außerdem im Altersgruppen-Vergleich, nur als Teil eines gemeinsamen Medians.

### Feedback, das du aus der App sendest

Nur wenn du es sendest. Es enthält, was du geschrieben hast, die gewählte Kategorie, eine Bewertung von 1–5, falls du eine gibst, und ob wir dich kontaktieren dürfen (dann antworten wir an die E-Mail-Adresse deines Kontos). Damit wir Probleme nachvollziehen können, hängt die App ihre Version und Build-Nummer, Plattform und Betriebssystemversion, das Gerätemodell, die App-Sprache und den Bildschirm an, von dem du sendest. Gesundheits-, Standort-, Strecken- und Zyklusdaten sind nie dabei. Es ist mit deinem Konto verknüpft, wird nur von uns gelesen, um Fehler zu beheben und die App zu verbessern, und wird weder weitergegeben noch verkauft. Bist du offline, wartet es auf diesem Telefon, bis es gesendet werden kann. Es wird gelöscht, wenn du dein Konto löschst. Hängst du Fotos oder Screenshots an, werden sie so gesendet, wie du sie siehst: auf dem Telefon auf höchstens 1600 px verkleinert und neu kodiert, Kamera- und Standort-Metadaten werden vor dem Hochladen entfernt. Sie liegen in einem Ordner deines Kontos, den nur du und wir öffnen können, werden nur zum Verstehen deines Feedbacks verwendet, nie weitergegeben oder verkauft. Löschst du dein Konto, entfernt die App sie zuerst; schlägt das fehl, bricht das Löschen ab und bittet dich, es erneut zu versuchen. Du kannst uns bitten, sie früher zu löschen.

### Teilen-Karten

Eine Teilen-Karte zeigt die Zahlen der Einheit, Datum und Startzeit sowie die Strecke. Mit Karte (Standard; neben dem Teilen-Knopf umschaltbar) wird die Strecke auf eine echte Karte gezeichnet: dieses eine Bild wird beim Erstellen von Apple Karten (iPhone) beziehungsweise Google Maps (Android) geladen, diese Unternehmen erfahren also ungefähr, wo du trainiert hast, und die Karte zeigt den Ort jedem, dem du sie schickst. Ohne Karte wird die einfach gezeichnete Strecke verwendet und nichts geladen. Die Karte nennt nie deine Division, dein Geschlecht oder das Rennformat. Ohne Strecke bleibt der untere Teil leer. Prüfe die Karte vor dem Teilen.

### Werbung (Free und Plus)

HyAthlete 1.0.4 enthält Unity LevelPlay und den zugehörigen Adapter für das Meta Audience Network. Wenn aktiviert, kann Google AdMob nach der Einwilligungsprüfung nicht personalisierte Banner in Free sowie optionale Videos in Free und Plus zeigen. Google kann IP, Gerätedaten und Impressionen erhalten. Einmalcodes bestätigen Belohnungen. Gesundheits- und Trainingsdaten werden nicht übermittelt. Nach der Einrichtung startet LevelPlay auf Android und auf dem iPhone nur mit deiner Tracking-Erlaubnis. Beim Start können Unity und seine Netzwerkpartner die IP-Adresse, Geräte- und App-Kennungen, Softwareversionen und Diagnosedaten verarbeiten. HyAthlete gibt deine Konto-ID nicht weiter. Auf Android kann Unity aus der IP-Adresse den ungefähren Standort zur Erfolgsmessung und Betrugsprävention ableiten. Die App sperrt die Berechtigung für die Android-Werbe-ID. Die Datenschutzerklärung von Unity findest du unter unity.com/legal/privacy-policy. Eine Tracking-Erlaubnis ist keine Einwilligung in personalisierte Werbung. Beim Start und bei jeder Rückkehr in den Vordergrund setzt die App die Einwilligung in LevelPlay auf aus, auch nach einem Widerruf bei laufendem SDK.

### Meta

Meta Platforms Ireland Ltd. kann zur Messung von Installationen über Facebook- und Instagram-Werbung automatische Ereignisse erhalten. Auf Android gilt dies bei aktivierter Konfiguration, auf dem iPhone nur mit zusätzlicher Tracking-Erlaubnis. Dazu zählen Installationen, App-Starts, je nach Einstellung Käufe, Zeitpunkt, Installations-ID, IP-Adresse sowie App- und Gerätedaten. Ohne Erlaubnis startet das Meta SDK auf dem iPhone nicht. Ein Widerruf unter Einstellungen → Datenschutz & Sicherheit → Tracking beendet Tracking, Werbe-ID-Erfassung und automatische Ereignisprotokollierung. Android blockiert die Werbe-ID-Berechtigung. Siehe facebook.com/privacy/policy.

### Wer es sonst sieht

Gesundheits-, Zyklus-, Ernährungs- und Trainingsdaten, E-Mail-Adressen und Kontokennungen geben wir niemals an Werbenetzwerke weiter. Sie bestimmen weder Inhalt noch Zeitpunkt der Werbung.

### Was du tun kannst

Du kannst Trainings, Mahlzeiten, Tagesprotokolle, Wettkämpfe und Chats als JSON exportieren und wiederherstellen oder dein Konto unter Profil → Konto löschen. Dabei werden auch die Serverkopie und Feedback-Fotos gelöscht. Die Wiederherstellung erteilt keine Einwilligung für Gesundheitsdaten oder KI. Du kannst deine Coach-Notizen im Konto verwalten. Mit deiner KI-Einwilligung kann der Coach wiederhergestellte Notizen und der Essensplan deine Vorlieben nutzen. Bewahre JSON- und Excel-Dateien sicher auf.

So löschst du dein Konto, in der App oder per E-Mail: https://hyathlete.esyapps.com/delete-account

### Wer das betreibt und wie du uns erreichst

EsyApps — Elif Sara Yağmur Karayel

hyathlete@esyapps.com

---

## Français

**Confidentialité**
Dernière mise à jour 2026-12-12

Ce que l’app conserve, où elle le conserve, et ce que tu peux y faire.

### Suppression entre appareils

Les reçus de suppression conservent les identifiants, la date et la version dans ton compte privé jusqu’à sa suppression. Ils ne contiennent aucun entraînement, repas ou conversation et empêchent les anciennes copies de restaurer les éléments supprimés. Les autres appareils appliquent la suppression à leur reconnexion. Les journaux quotidiens et programmes peuvent être recréés volontairement le même jour. Un compteur de génération géré par le serveur reste jusqu’à la suppression du compte pour empêcher leur écrasement par d’anciennes copies. L’heure de l’appareil n’autorise pas la restauration.

### Modifications du compte en attente

Les enregistrements GPS actifs du téléphone et les résultats de course sont stockés séparément pour chaque compte. Changer de compte arrête l’ancien récepteur GPS et invalide les requêtes IA en attente ; une requête déjà reçue par un serveur ne peut pas être rappelée. Les modifications enregistrées en attente de synchronisation restent dans une file locale du compte et sont réessayées à la reconnexion. Les identifiants de suppression sont conservés localement pour empêcher une ancienne sauvegarde de restaurer des entrées supprimées, jusqu’à un nouvel enregistrement explicite ou à la suppression du compte. Effacer le chat invalide aussi les réponses en attente. Les anciens enregistrements temporaires sans propriétaire connu ne sont pas attribués à un nouveau compte.

### Résultats de course non enregistrés

Le chrono conserve un résultat temporaire sur ce téléphone, avec les splits et le résumé de fréquence cardiaque disponible. Terminer ne le supprime pas : il reste jusqu’à son enregistrement dans le journal ou sa suppression explicite. Si le stockage échoue, un avertissement apparaît et fermer l’app peut perdre le résultat en mémoire. Les brouillons de notes et de RPE ne font pas partie de cette récupération.

### Estimations des repas

Quand tu enregistres un repas estimé, son indicateur d’estimation et la confiance éventuellement déclarée par le modèle restent avec le repas sur ce téléphone et dans ton compte après une synchronisation réussie. La confiance du modèle n’est pas une mesure d’exactitude. Ces informations ne sont pas inventées pour les anciens enregistrements d’origine inconnue.

### Ce que l’app conserve

Tout ce que tu enregistres : séances, temps, splits, RPE, notes, sommeil, repas, eau et poids. Si tu connectes Apple Health ou Health Connect, aussi ce que ta montre a enregistré : les entraînements avec leur distance, leur énergie et leur parcours GPS, la fréquence cardiaque sous forme de série de mesures tout au long de chaque entraînement, le sommeil, la fréquence cardiaque au repos, la variabilité de la fréquence cardiaque (HRV), les pas et le poids. Cette série de fréquence cardiaque est conservée avec l’entraînement, sur le téléphone et dans ton compte. Sur Android, si tu connectes Samsung Health, l’app y lit trois types, en lecture seule : les entraînements (séances d’exercice avec leurs données de localisation), la fréquence cardiaque et le sommeil. Si tu crées un compte, ton adresse e-mail.

### Ton adresse e-mail

Nous utilisons l’adresse e-mail de ton compte pour gérer ton compte (connexion, confirmation, réinitialisation du mot de passe) et pour t’écrire au sujet de HyAthlete : nouvelles de l’app, questions sur les retours que tu as envoyés et changements importants de l’application ou de cette notice. Nous pouvons aussi t’envoyer de temps en temps des nouvelles de HyAthlete ; tu peux les arrêter à tout moment en répondant ou en écrivant à hyathlete@esyapps.com. Nous ne vendons jamais ton adresse e-mail et ne la partageons pas pour la publicité d’autres entreprises.

### Se connecter avec Apple ou Google

Si tu choisis de te connecter avec Apple ou Google, cette entreprise confirme seulement qui tu es. Nous recevons ton adresse e-mail (avec Apple, ce peut être une adresse de relais privée qui te transfère les messages), ton nom si tu le partages (Apple ne l’envoie qu’à la première connexion, et tu peux ne pas le donner) et un identifiant de ton compte chez ce fournisseur. Rien d’autre : ni contacts, ni calendrier, ni données de santé ou de fitness de Google. Nous les utilisons uniquement pour gérer ton compte, comme avec une connexion par e-mail. Quand tu supprimes ton compte sur un iPhone, nous demandons aussi à Apple de révoquer l’accès de HyAthlete ; sur Android, tu peux le retirer toi-même dans Identifiant Apple → Mot de passe et sécurité → Se connecter avec Apple.

### Comptes sur ce téléphone

Les collections locales de l’app sont conservées séparément pour chaque compte. La déconnexion masque les données du compte ; une nouvelle connexion ouvre sa copie locale. Les données existantes sont migrées selon leur propriétaire enregistré, jamais attribuées à la prochaine personne connectée. Les anciens enregistrements sans propriétaire restent sur le téléphone pour récupération et ne sont pas envoyés automatiquement vers un nouveau compte. Ce changement ne permet pas d’identifier les données déjà mélangées dans une sauvegarde par une ancienne version.

### Où c’est conservé

D’abord sur ton téléphone — c’est la copie que l’app lit, et elle fonctionne sans aucune connexion. Si tu te connectes, une copie est aussi conservée dans ton compte sur notre serveur, pour que ton entraînement survive à un téléphone perdu et rejoigne tes autres appareils. Sans compte, rien de ton entraînement ne va dans un compte sur notre serveur (ce qui quitte le téléphone même sans compte — publicités, événements de l’app sur iPhone, le coach et la photo de repas — est décrit dans les sections ci-dessous). Si tu ajoutes ton plan ou une course au calendrier du téléphone, ces entrées vont dans un calendrier HyAthlete de ce téléphone et appartiennent à l’app Calendrier du téléphone ; l’app ne lit rien dans ton calendrier et ne modifie ou ne supprime que les entrées qu’elle a créées elle-même, y compris retirer les entrées à venir d’un plan quand tu le quittes ou le remplaces. La copie de ton compte est conservée chez Supabase. Cette copie du compte est conservée ligne par ligne — chaque séance, repas, journée, course et message du coach que tu écris ou reçois — plus une sauvegarde instantanée de toute l’app prise depuis le téléphone (tes réglages et le chat compris) et, pour le coach et la photo de repas, un compteur par jour du nombre d’utilisations, conservé uniquement comme un nombre. Rien n’y est effacé selon un calendrier : tout reste jusqu’à ce que tu supprimes l’enregistrement, vides le chat ou supprimes le compte.

### Enregistrements en attente

Un enregistrement terminé sur le téléphone reste dans le stockage local de récupération jusqu’à la sauvegarde de la séance. Une nouvelle tentative utilise le même identifiant. Si le stockage échoue, les nouvelles données peuvent rester uniquement en mémoire : garde l’app ouverte et réessaie ; elles peuvent être perdues si le processus se ferme. Modifier ou réessayer une séance existante ne crée pas une autre entrée Health ; les modifications ne sont pas répercutées dans Health.

### Reprendre l’enregistrement du téléphone

À la réouverture d’un enregistrement inachevé, l’app tente de rétablir la localisation au premier plan si l’autorisation reste disponible. Elle ne peut pas récupérer les positions non enregistrées pendant l’arrêt ou la suspension du téléphone. En cas d’échec, la session est conservée et l’app demande de vérifier l’autorisation puis de réessayer. Les points simplifiés de l’itinéraire sont aussi synchronisés avec la ligne d’entraînement, en plus de la sauvegarde existante.

### Localisation

L’app lit ta position uniquement pendant l’enregistrement d’une course ou d’une marche que tu as lancée dans l’app. Cet enregistrement continue écran éteint et pendant que tu es dans une autre application — c’est tout son intérêt — et s’arrête dès que tu termines ou abandonnes la séance. Entre deux séances, rien n’est lu, et pendant qu’une séance enregistre, l’iPhone affiche un indicateur bleu et Android une notification : cela n’arrive donc jamais de façon invisible. Le parcours est conservé avec cette séance : sur ton téléphone, et dans ta propre sauvegarde si tu as connecté un compte. Il n’est envoyé nulle part ailleurs. Afficher ton parcours sur une carte charge les tuiles d’Apple sur iPhone et de Google sur Android : ces entreprises peuvent donc voir approximativement où se situe le parcours tant que la carte est à l’écran. Le tracé simple, lui, ne demande aucun réseau ; une carte de partage avec la carte récupère cette seule image au moment où tu la crées (voir « Cartes de partage »). Tu peux retirer l’autorisation à tout moment dans les réglages du téléphone, sous HyAthlete. Chaque point d’un parcours enregistré garde l’heure à laquelle il a été relevé, afin que l’app puisse afficher ton allure à chaque kilomètre ; les parcours importés d’Apple Health gardent les heures fournies par Health. Pendant qu’une séance enregistre, l’app tient aussi un court journal indiquant quand l’enregistrement tournait, est passé en arrière-plan, a été interrompu ou relancé — uniquement des heures et des noms d’événements, jamais une position — et l’enregistre avec la séance, pour pouvoir expliquer un trou dans le parcours. Si tu mets en pause plus de dix minutes ou si tu laisses un enregistrement en plan, l’app coupe la localisation d’elle-même ; à ton retour, elle te demande si tu veux garder ou supprimer ce qui a été enregistré.

### Écran verrouillé

Pendant l’enregistrement d’une course, d’une marche ou du chrono de course que tu as lancé, l’app peut l’afficher sur l’écran verrouillé et, sur les iPhone récents, dans la Dynamic Island : le type de séance, le temps écoulé, la distance et l’allure, ou le segment de course en cours et ton écart par rapport à ton objectif ou à ton meilleur temps. Jamais une position ni une carte. Les boutons — Pause, Reprendre, Split suivant, Terminer — font exactement ce que font les mêmes boutons dans l’app ; Terminer ouvre l’app et demande d’abord. Toute personne qui voit ton téléphone verrouillé peut lire ces chiffres ; tu peux donc désactiver cela dans Profil, sous « Afficher sur l’écran verrouillé ». Cela disparaît dès que tu termines ou abandonnes la séance. Sur Android, les mêmes chiffres et boutons se trouvent sur la notification de l’enregistrement.

### Données facultatives du cycle

La saisie facultative reste fermée avant vérification de la protection contre les captures. Le stockage privé est séparé des réglages, exports, partages et coach IA général. Les dates et choix sont dans un enregistrement réservé au compte. La suppression efface les valeurs de santé et conserve une révision pour refuser les anciennes écritures ; hors ligne, elle attend confirmation du serveur. Supprimer le compte efface cet enregistrement. Cette version ne transmet aucun contexte du cycle à IA.

### Données de santé et de la montre

L’app lit Apple Health ou Health Connect seulement après ton autorisation, seulement les types nommés ci-dessus, et seulement pour te les remontrer et calculer ta charge d’entraînement ; si tu utilises le coach en ligne, un résumé (fréquence cardiaque, sommeil, VFC, poids) va à Anthropic comme décrit dans « Le coach, la photo de repas et la recherche ». Tu peux retirer cette autorisation dans les réglages de ton téléphone à tout moment, et l’app continue de fonctionner sans elle. Les données de santé ne servent jamais à la publicité et ne sont jamais vendues. L’app de la montre écrit chaque entraînement qu’elle enregistre dans Apple Santé sur la montre, avec son parcours GPS quand il y en a un ; ce sont tes données dans Santé, sous ton contrôle là-bas. Si tu associes une montre Garmin, l’app échange des messages avec elle via l’app Garmin Connect de ton téléphone (le plan de course vers la montre, les temps de chaque segment en retour) ; ces messages restent sur ton téléphone et la montre, rien ne nous parvient.

### Les données de santé sont particulières

Nous lisons les données Apple Health et Health Connect avec ton consentement explicite et l’autorisation du système. Même hors ligne, l’import automatique attend la confirmation de ta décision actuelle sur ton compte. Ces données servent à ton historique et au calcul de ta charge. Avec ton accord distinct pour l’IA, Anthropic peut recevoir un résumé de santé. Nous ne vendons jamais ces données et ne les utilisons pas à des fins publicitaires. L’Apple Watch peut enregistrer la séance et son parcours dans Apple Health. Ta Garmin et ton téléphone peuvent échanger les plans, les temps au tour et les résultats. Les séances de natation et de vélo importées sont conservées comme les autres. Samsung Health (Android) est lu de la même façon, via le Health Data SDK de Samsung : seulement après ton autorisation dans l’écran d’autorisation de Samsung, seulement ces trois types, et rien n’y est écrit ; le déconnecter dans Appareils connectés supprime les entraînements qui en ont été lus, sur le téléphone et dans ton compte. Comme les entraînements d’Apple Health ou de Health Connect, ils font partie du résumé du coach envoyé à Anthropic seulement si tu utilises le coach après avoir donné ton consentement à l’IA ; ils ne servent jamais à la publicité ni aux analyses et ne sont jamais vendus.

### Transferts hors de ton pays

Les services que nous utilisons sont hors de Turquie et en partie hors de l’EEE. Supabase (Supabase, Inc., États-Unis) conserve la copie de ton compte sur des serveurs. Anthropic (Anthropic, PBC, États-Unis) reçoit le résumé du coach et les photos de repas décrits plus haut, uniquement pour répondre à cette demande. Vercel (Vercel Inc., États-Unis) héberge hyathlete.esyapps.com, y compris la page qui confirme ton e-mail d’inscription, et voit ton adresse IP et ton navigateur quand tu l’ouvres. Selon la KVKK (art. 9), ces transferts reposent sur ton consentement explicite ; selon le RGPD, sur les clauses contractuelles types de la Commission européenne incluses dans l’accord de traitement de chaque prestataire (art. 46). Si tu ne veux pas que tes données de santé quittent ton téléphone, ne te connecte pas, ne connecte pas d’app santé et n’utilise ni le coach ni la photo de repas : le reste de l’app fonctionne sur ton téléphone sans eux.

### Mesures de récupération

Les phases de sommeil proches sont regroupées en une session attribuée au jour du réveil final. Un écart maximal de 90 minutes est une hypothèse de regroupement ; cet écart ne compte pas comme sommeil. Les périodes éveillées déclarées sont exclues et les chevauchements comptés une fois. Sans phases, une session Health Connect fournit son intervalle déclaré, pas une qualité mesurée. La qualité dérivée des phases reste une estimation. Les erreurs de lecture sont distinguées des résultats vides ; iOS ne révèle pas si un résultat vide signifie un refus d’autorisation ou une absence de données.

### Le coach, la photo de repas et la recherche

L’IA en ligne exige un consentement distinct, révocable dans Profil → Compte. Selon la demande, notre serveur peut transmettre à Anthropic (Claude) tes messages récents, ton profil sportif, ta tranche d’âge, tes objectifs, courses, plans, résumés d’entraînement et de nutrition, sommeil, fréquence cardiaque, HRV, poids et récupération. Les blessures, maladies, régimes ou allergies indiqués peuvent en faire partie. Cela couvre la création de plans, le bilan hebdomadaire, la révision de notes, les PDF ou photos importés et les estimations de repas par image ou texte. Les messages restent dans ton compte. La recherche de produits emballés envoie ta requête à Open Food Facts.

### Garmin Connect

Seulement si tu le connectes, dans Profil → Montres → Garmin Connect. Garmin envoie alors à HyAthlete ce que tu autorises sur la propre page de Garmin : tes activités (type, heure, distance, fréquence cardiaque, calories, dénivelé et, pour une séance en extérieur, le parcours GPS), ton résumé quotidien (fréquence cardiaque au repos, pas, niveau de stress), ton sommeil et ta VFC. Pourquoi : pour les afficher dans ton journal d’entraînement et sur l’écran Récupération, pour compter chaque séance une seule fois (une séance que Garmin a aussi écrite dans Apple Santé ou Health Connect est prise chez Garmin et sa copie est mise de côté), et pour calculer ta charge d’entraînement. Si tu actives « Envoyer mon plan à Garmin », les jours du plan que tu confirmes vont dans ton calendrier Garmin Connect ; rien n’est envoyé sans cette confirmation. Qui les traite : Supabase les conserve dans ton compte sur notre serveur, comme le reste de ton compte (voir « Où c’est conservé ») ; les clés de connexion de Garmin y sont stockées chiffrées, jamais sur ton téléphone ni dans un journal. IA : le coach est une IA — le modèle Claude d’Anthropic. Tes données Garmin ne lui parviennent que si tu actives « Le coach peut utiliser mes données Garmin » (désactivé par défaut, avec une explication avant l’activation) ; le résumé du coach décrit plus haut inclut alors tes séances, ton sommeil, ta VFC et ta fréquence cardiaque au repos Garmin, envoyés à Anthropic uniquement pour répondre à cette demande. Les données Garmin ne servent jamais à entraîner des modèles d’IA — ni par nous ni par Anthropic — et ne sont jamais vendues, louées ni partagées avec qui que ce soit d’autre. Tu peux désactiver le coach à tout moment ; dès lors, aucune donnée Garmin ne lui est envoyée. La déconnexion (au même endroit) demande à Garmin d’arrêter les envois et supprime tout ce qui vient de Garmin : activités, sommeil, VFC, fréquence cardiaque au repos, résumés quotidiens et la liste des séances envoyées à Garmin. Supprimer ton compte fait de même. Tu peux à tout moment demander une copie de tes données Garmin, les faire corriger ou supprimer, ou retirer ton consentement, en écrivant à hyathlete@esyapps.com ; tes séances Garmin figurent aussi dans le fichier de sauvegarde que tu peux exporter.

### Autres montres et services sportifs

Seulement si tu en connectes un, dans Profil → Appareils connectés. Polar, Withings et Google Health (Fitbit, Pixel Watch) se connectent directement ; COROS, Suunto, Wahoo et Huawei se connectent directement une fois que leurs programmes ont approuvé l’app. Les montres Samsung, Amazfit et Xiaomi ne sont jamais connectées à nous : l’app montre seulement comment laisser leur propre app écrire dans Apple Santé ou Health Connect. Un service connecté envoie à HyAthlete tes séances terminées : sport, heure de début, durée, distance, un résumé de la fréquence cardiaque et, si le service les fournit, les calories, les tours et le parcours GPS. Le sommeil n’est pas lu dans cette version. Google Health et Huawei sont lus quand tu ouvres l’app ; les autres envoient les nouvelles séances à notre serveur à mesure qu’elles arrivent. Pourquoi : pour les afficher dans ton journal d’entraînement, pour compter une seule fois une séance qui arrive de plusieurs sources et pour calculer ta charge d’entraînement. Ces séances font partie de ton journal comme les autres ; quand tu utilises le coach, son résumé les inclut donc (voir la section du coach plus haut). Qui les traite : Supabase les conserve dans ton compte sur notre serveur ; les clés de connexion de chaque service y sont stockées chiffrées, jamais sur ton téléphone ni dans un journal. Ces données ne servent jamais à la publicité ni à entraîner des modèles d’IA, et ne sont jamais vendues ni partagées. La déconnexion (au même endroit) demande au service d’arrêter les envois et supprime tout ce qui vient de lui ; supprimer ton compte fait de même.

### Strava

Seulement si tu utilises Strava, et il y a deux façons. La première : Strava peut écrire tes activités dans Apple Santé ou Health Connect sur ton téléphone. HyAthlete les lit alors comme des séances Santé, comme l’explique la section Santé plus haut, et nous n’échangeons rien avec Strava. La seconde : tu connectes ton compte Strava directement, dans Profil → Appareils connectés. Strava envoie alors à HyAthlete tes activités : nom, sport, heure de début, durée, distance, dénivelé positif, un résumé de la fréquence cardiaque et les calories. Pas ton parcours, ni tes photos, ni tes abonnés ou commentaires. Pourquoi : pour les afficher dans ton journal d’entraînement et pour compter une seule fois une séance qui arrive de plusieurs sources. Ce qui est différent pour ces activités : ce qui arrive par la connexion Strava n’est jamais envoyé au coach IA, au rédacteur de plans ni à aucune autre IA, ne sert jamais à entraîner des modèles d’IA et n’est montré qu’à toi. Si la même séance est aussi arrivée depuis ta montre ou depuis Santé, c’est cette copie que le coach peut utiliser. Qui les traite : Supabase les conserve dans ton compte sur notre serveur ; les clés de connexion de Strava y sont stockées chiffrées, jamais sur ton téléphone ni dans un journal. Ces données ne servent jamais à la publicité, et ne sont jamais vendues ni partagées. Déconnecter (au même endroit) retire l’accès de HyAthlete chez Strava et supprime tout ce qui est arrivé par la connexion. Si tu retires HyAthlete dans les réglages de Strava, ou si tu supprimes une activité sur Strava, la même chose est supprimée ici. Supprimer ton compte fait de même.

### Natation

Une séance de natation que tu saisis à la main (piscine ou eau libre, avec la durée, la distance et la longueur du bassin, ainsi que la fréquence cardiaque et l’effort si tu les indiques) est conservée comme toute autre séance : sur ton téléphone et dans ton compte. Si tu l’autorises, l’app l’écrit aussi dans Apple Santé ou Health Connect comme entraînement de natation. Sur Apple Watch, l’app de la montre enregistre la natation en piscine et en eau libre et l’écrit dans Apple Santé comme ses autres séances, avec le parcours GPS d’une séance en eau libre quand il a été enregistré. La natation ne compte jamais dans ta distance de course.

### Plan de repas

Si tu crées un plan de repas, ton compte conserve tes préférences : régime, allergènes et aliments que tu écartes, repas par jour, préférence chaud ou froid et sucré ou salé, ainsi que le plan lui-même. Les allergènes et les aliments écartés sont appliqués d’abord sur notre serveur : seules les recettes que tu peux manger vont plus loin. Pour écrire le plan, notre serveur envoie au modèle Claude d’Anthropic uniquement les dates du plan, le type de chaque jour (entraînement, repos ou semaine de course), la fourchette de calories et l’objectif de protéines de chaque jour, tes préférences de repas et de goût, et une liste de codes de recettes avec leurs nutriments. Ni ton nom, ni ton e-mail, ni ton poids, ni tes allergies, ni aucune autre donnée de santé ne sont envoyés ; le modèle choisit seulement des recettes de cette liste, et ces données ne servent pas à entraîner des modèles d’IA. Si le modèle ne peut pas répondre, notre serveur établit le plan avec des règles fixes. La liste de courses et tes coches restent sur ton téléphone. « J’ai mangé » ajoute le repas à ton journal alimentaire comme un repas que tu saisis toi-même. Supprimer le plan ou ton compte le supprime. Les nutriments des recettes viennent de USDA FoodData Central.

### Vidéo du parcours

Une vidéo du parcours est créée sur ton téléphone à partir du parcours et des chiffres d’une séance ; rien ne nous est envoyé pour la créer. Pour dessiner la carte, l’app charge des images de carte depuis OpenFreeMap (construites à partir des données OpenStreetMap) et des images de relief depuis les tuiles de terrain publiques d’Amazon Web Services ; pendant la création de la vidéo, ces services voient donc ton adresse IP et la zone dessinée. La vidéo terminée n’est enregistrée dans tes Photos, ou transmise à Instagram ou à une autre app, que si tu le choisis. Avec l’offre Free, une vidéo peut d’abord demander une publicité avec récompense (voir Publicités).

### Le classement

Désactivé tant que tu ne l’actives pas. Quand c’est actif, les autres athlètes voient le nom que tu as choisi, ta division et les temps que tu as publiés — rien d’autre, et jamais ton sommeil, tes repas, ton poids, ta tranche d’âge ou tes notes. Tes temps de station comptent aussi dans la comparaison par tranche d’âge, uniquement comme partie d’une médiane globale.

### Les avis que tu envoies depuis l’app

Seulement quand tu l’envoies. Il contient ce que tu as écrit, la catégorie choisie, une note de 1 à 5 si tu en donnes une, et si nous pouvons te contacter (nous répondons alors à l’adresse e-mail de ton compte). Pour reproduire les problèmes, l’app ajoute sa version et son numéro de build, la plateforme et la version du système, le modèle de l’appareil, la langue de l’app et l’écran d’où tu l’envoies. Il n’inclut jamais de données de santé, de localisation, de parcours ou du cycle. Il est lié à ton compte, lu uniquement par nous pour corriger des bugs et améliorer l’app, et n’est ni partagé ni vendu. Hors ligne, il attend sur ce téléphone jusqu’à pouvoir être envoyé. Il est supprimé quand tu supprimes ton compte. Si tu joins des photos ou des captures d’écran, elles sont envoyées telles que tu les vois : réduites sur le téléphone à 1600 px au plus et réencodées, les métadonnées d’appareil et de localisation étant retirées avant l’envoi. Elles sont conservées dans un dossier de ton compte que toi et nous seuls pouvons ouvrir, utilisées uniquement pour comprendre ton avis, jamais partagées ni vendues. Quand tu supprimes ton compte, l’app les retire d’abord ; si cela échoue, la suppression s’arrête et te demande de réessayer. Tu peux nous demander de les supprimer plus tôt.

### Cartes de partage

Une carte de partage montre les chiffres de la séance, la date et l’heure de départ, et le parcours. Avec la carte activée (par défaut ; modifiable à côté du bouton Partager), le parcours est dessiné sur une vraie carte : cette seule image est récupérée depuis Apple Plans sur iPhone ou Google Maps sur Android au moment où tu crées la vignette, ces entreprises savent donc à peu près où tu t’es entraîné(e), et la vignette montre le lieu à qui tu l’envoies. Sans la carte, le tracé simple est utilisé et rien n’est récupéré. La vignette n’indique jamais ta division, ton genre ni le format de course. Sans parcours, la partie basse reste vide. Vérifie la vignette avant de la partager.

### Publicités (Free et Plus)

HyAthlete 1.0.4 intègre Unity LevelPlay et son adaptateur pour Meta Audience Network. Si activé, après vérification du consentement, Google AdMob peut afficher des bannières non personnalisées en Free et des vidéos facultatives en Free et Plus. Google peut recevoir l’IP, des données techniques et les impressions. Chaque récompense utilise un code unique. Aucune donnée de santé ou d’entraînement n’est envoyée. Une fois configuré, LevelPlay démarre sur Android et, sur iPhone, uniquement si tu autorises le suivi. Au démarrage, Unity et ses réseaux partenaires peuvent traiter l’adresse IP, des identifiants de l’app et de l’appareil, les versions logicielles et des données de diagnostic. HyAthlete ne leur communique pas ton identifiant de compte. Sur Android, Unity peut déduire une position approximative de l’adresse IP pour mesurer les campagnes et prévenir la fraude. L’app bloque l’autorisation d’accès à l’identifiant publicitaire Android. La politique de confidentialité de Unity figure sur unity.com/legal/privacy-policy. Le suivi n’autorise pas les publicités personnalisées. Au lancement et à chaque retour au premier plan, l’app désactive le consentement à la personnalisation dans LevelPlay, même en cas de retrait pendant son fonctionnement.

### Meta

Pour mesurer les installations issues des publicités Facebook et Instagram, Meta Platforms Ireland Ltd. peut recevoir des événements automatiques sur Android et, sur iPhone, uniquement avec ton autorisation de suivi. Ils peuvent inclure installations, ouvertures, achats selon les réglages, heure, identifiant d’installation, adresse IP et informations sur l’app et l’appareil. Sans autorisation, le SDK Meta ne démarre pas sur iPhone. Un retrait dans Réglages → Confidentialité et sécurité → Suivi désactive le suivi, la collecte de l’identifiant publicitaire et les événements automatiques. Android bloque l’autorisation d’accès à cet identifiant. Voir facebook.com/privacy/policy.

### Qui d’autre y a accès

Nous ne transmettons jamais les données de santé, de cycle, de nutrition ou d’entraînement, les adresses e-mail ni les identifiants de compte aux réseaux publicitaires. Ces données ne servent jamais à cibler ou à programmer une publicité.

### Ce que tu peux faire

Tu peux exporter tes séances, repas, journaux, courses et discussions en JSON, restaurer ce fichier ou supprimer ton compte dans Profil → Compte. Sa suppression efface aussi la copie sur le serveur et les photos de commentaires. La restauration ne donne aucun consentement pour la santé ou l’IA. Tu peux gérer les notes du coach dans ton compte. Avec ton accord pour l’IA, le coach peut utiliser les notes restaurées et le plan de repas tes préférences. Protège tes fichiers JSON et Excel.

Comment supprimer ton compte, depuis l’app ou par e-mail : https://hyathlete.esyapps.com/delete-account

### Qui gère tout ça et comment nous joindre

EsyApps — Elif Sara Yağmur Karayel

hyathlete@esyapps.com

---

## Español

**Privacidad**
Última actualización 2026-12-12

Qué guarda la app, dónde lo guarda y qué puedes hacer al respecto.

### Eliminación entre dispositivos

Los comprobantes de eliminación guardan identificadores, hora y revisión en tu cuenta privada hasta que la elimines. No contienen entrenamientos, comidas ni conversaciones y evitan restaurar entradas eliminadas desde copias antiguas. Los demás dispositivos aplican la eliminación al reconectarse. Los registros diarios y programas pueden crearse de nuevo deliberadamente el mismo día. Un contador de generación del servidor se conserva hasta eliminar la cuenta para impedir que copias antiguas los sobrescriban. La hora del dispositivo no autoriza la restauración.

### Cambios pendientes de la cuenta

Los registros GPS activos del teléfono y los resultados de carrera se guardan por separado para cada cuenta. Cambiar de cuenta detiene el receptor GPS anterior y retira las solicitudes de IA pendientes; una solicitud ya recibida por un servidor no puede retirarse. Los cambios guardados pendientes de sincronización permanecen en una cola local de la cuenta y se reintentan al reconectar la app. Los identificadores de eliminación se conservan localmente para impedir que una copia antigua restaure entradas borradas, hasta un nuevo guardado explícito o la eliminación de la cuenta. Borrar el chat también retira las respuestas pendientes. Los registros temporales antiguos sin propietario conocido no se asignan a una nueva cuenta.

### Resultados de carrera sin guardar

El cronómetro conserva un resultado temporal en este teléfono, con parciales y el resumen de frecuencia cardiaca disponible. Terminar no lo borra: permanece hasta guardarlo en el registro o descartarlo expresamente. Si falla el almacenamiento, se muestra un aviso y cerrar la app puede perder el resultado en memoria. Los borradores de notas y RPE no forman parte de esta recuperación.

### Estimaciones de comidas

Al guardar una comida estimada, su indicador de estimación y la confianza que indique el modelo se conservan con la comida en este teléfono y en tu cuenta tras una sincronización correcta. La confianza del modelo no mide la exactitud. No se inventa esta información para registros antiguos de origen desconocido.

### Qué guarda la app

Todo lo que registras: sesiones, tiempos, parciales, RPE, notas, sueño, comidas, agua y peso. Si conectas Apple Health o Health Connect, también lo que grabó tu reloj: entrenos con su distancia, energía y ruta GPS, la frecuencia cardiaca como una serie de muestras a lo largo de cada entreno, el sueño, la frecuencia cardiaca en reposo, la variabilidad de la frecuencia cardiaca (HRV), los pasos y el peso. Esa serie de frecuencia cardiaca se guarda con el entreno, en el teléfono y en tu cuenta. En Android, si conectas Samsung Health, la app lee de ahí tres tipos, solo lectura: entrenamientos (sesiones de ejercicio con sus datos de ubicación), frecuencia cardiaca y sueño. Si creas una cuenta, tu correo electrónico.

### Tu correo electrónico

Usamos el correo de tu cuenta para gestionarla (inicio de sesión, confirmación, restablecer la contraseña) y para escribirte sobre HyAthlete: novedades de la app, preguntas sobre los comentarios que nos enviaste y cambios importantes en la app o en este aviso. De vez en cuando también podemos enviarte noticias de HyAthlete; puedes dejar de recibirlas cuando quieras respondiendo o escribiendo a hyathlete@esyapps.com. Nunca vendemos tu correo ni lo compartimos para publicidad de otras empresas.

### Iniciar sesión con Apple o Google

Si eliges iniciar sesión con Apple o Google, esa empresa solo confirma quién eres. Recibimos tu correo (con Apple puede ser una dirección privada que te reenvía los mensajes), tu nombre si lo compartes (Apple solo lo envía en el primer inicio de sesión y puedes no darlo) y un identificador de tu cuenta con ese proveedor. Nada más: ni contactos, ni calendario, ni datos de salud o fitness de Google. Los usamos solo para gestionar tu cuenta, igual que con el inicio de sesión por correo. Cuando eliminas tu cuenta en un iPhone, también pedimos a Apple que revoque el acceso de HyAthlete; en Android puedes quitarlo tú en ID de Apple → Contraseña y seguridad → Iniciar sesión con Apple.

### Cuentas en este teléfono

Las colecciones locales de la app se guardan por separado para cada cuenta. Cerrar sesión oculta sus datos; volver a entrar abre su copia local. Los datos existentes se migran según su propietario guardado, nunca al siguiente usuario. Los registros antiguos sin propietario se conservan en el teléfono para recuperarlos y no se suben automáticamente a una cuenta nueva. Este cambio no identifica datos que una versión anterior ya mezcló en una copia de seguridad.

### Dónde se guarda

Primero en tu teléfono: esa es la copia que lee la app, y funciona sin conexión. Si inicias sesión, también se guarda una copia en tu cuenta en nuestro servidor, para que tu entrenamiento sobreviva a un teléfono perdido y llegue a tus otros dispositivos. Sin cuenta, nada de tu entrenamiento va a una cuenta en nuestro servidor (lo que sale del teléfono aun sin cuenta —anuncios, eventos de la app en iPhone, el entrenador y la cámara de comida— se describe en las secciones de abajo). Si añades tu plan o una carrera al calendario del teléfono, esas entradas van a un calendario HyAthlete de ese teléfono y pertenecen a su app de calendario; la app no lee nada de tu calendario y solo cambia o elimina las entradas que creó ella misma, incluido quitar las entradas futuras de un plan cuando lo dejas o lo sustituyes. La copia de tu cuenta se guarda en Supabase. Esa copia de la cuenta se guarda fila a fila — cada sesión, comida, día, carrera y mensaje del entrenador que escribes o recibes — más una instantánea de copia de seguridad de toda la app tomada desde el teléfono (tus ajustes y el chat incluidos) y, para el entrenador y la cámara de comida, un recuento diario de cuántas veces los usaste, guardado solo como un número. Nada se borra por calendario: permanece hasta que borres el registro, vacíes el chat o elimines la cuenta.

### Grabaciones pendientes

Una grabación del teléfono finalizada permanece en el almacenamiento local de recuperación hasta guardar el entrenamiento. Reintentar usa el mismo identificador. Si falla el almacenamiento, los datos nuevos pueden existir solo en memoria: mantén la app abierta y reintenta; pueden perderse al cerrarse el proceso. Editar o reintentar un entrenamiento existente no crea otra entrada en Health; las ediciones no se reflejan en Health.

### Reanudar la grabación del teléfono

Al reabrir una grabación pendiente, la app intenta restaurar la ubicación en primer plano si sigue teniendo permiso. No puede recuperar ubicaciones no registradas mientras el teléfono estaba detenido o suspendido. Si falla, conserva la sesión y pide revisar el permiso y reintentar. Los puntos simplificados de la ruta también se sincronizan con la fila del entrenamiento, además de la copia existente.

### Ubicación

La app lee tu ubicación solo mientras está grabando una carrera o una caminata que hayas iniciado en la app. Esa grabación continúa con la pantalla apagada y mientras usas otra aplicación — para eso sirve — y se detiene en cuanto terminas o descartas la sesión. Entre sesiones no se lee nada, y mientras una sesión está grabando el iPhone muestra un indicador azul y Android una notificación, así que nunca ocurre de forma invisible. La ruta se guarda con esa sesión: en tu teléfono y, si has conectado una cuenta, en tu propia copia en la nube. No se envía a ningún otro sitio. Dibujar tu ruta sobre un mapa carga las imágenes del mapa de Apple en iPhone y de Google en Android, así que esas empresas pueden ver aproximadamente dónde está la ruta mientras el mapa está en pantalla; el trazado simple no usa red; una tarjeta para compartir con mapa obtiene esa única imagen del mapa al crearla (ver «Tarjetas para compartir»). Puedes retirar el permiso cuando quieras en los ajustes del teléfono, en HyAthlete. Cada punto de una ruta guardada conserva la hora en que se registró, para que la app pueda mostrar tu ritmo en cada kilómetro; las rutas importadas de Apple Health conservan las horas que da Health. Mientras una sesión graba, la app guarda además un breve registro de cuándo la grabación estaba activa, pasó a segundo plano, se interrumpió o se reanudó — solo horas y nombres de eventos, nunca una posición — y lo guarda con la sesión para poder explicar un hueco en la ruta. Si pausas más de diez minutos o dejas una grabación a medias, la app apaga la ubicación por sí sola; cuando vuelves, te pregunta si conservar o borrar lo grabado.

### Pantalla de bloqueo

Mientras se graba una carrera, una caminata o el cronómetro de carrera que iniciaste, la app puede mostrarlo en la pantalla de bloqueo y, en los iPhone más recientes, en la Dynamic Island: el tipo de sesión, el tiempo transcurrido, la distancia y el ritmo, o el tramo actual de la carrera y cómo vas respecto a tu objetivo o a tu mejor marca. Nunca una posición ni un mapa. Los botones de ahí — Pausa, Reanudar, Próximo parcial, Terminar — hacen exactamente lo mismo que los botones de la app; Terminar abre la app y pregunta antes. Cualquiera que vea tu teléfono bloqueado puede leer esos números, así que puedes desactivarlo en Perfil, en «Mostrar en la pantalla de bloqueo». Desaparece en cuanto terminas o descartas la sesión. En Android los mismos números y botones están en la notificación de la grabación.

### Datos opcionales del ciclo

La entrada opcional del ciclo permanece cerrada hasta verificar la protección de captura. El almacén privado está separado de ajustes, exportaciones, contenido compartido y coach IA general. Guarda las fechas y elecciones en un registro exclusivo de la cuenta. Al borrar se eliminan los valores de salud y queda una revisión para rechazar escrituras antiguas; sin conexión, espera confirmación del servidor. Borrar la cuenta elimina el registro. Esta versión no envía contexto del ciclo a IA.

### Datos de salud y del reloj

La app lee Apple Health o Health Connect solo después de que des permiso, solo los tipos nombrados arriba, y solo para mostrártelos y calcular tu carga de entrenamiento; si usas el entrenador en línea, un resumen de ellos (pulso, sueño, VFC, peso) va a Anthropic como se describe en «El entrenador, la cámara de comida y la búsqueda». Puedes retirar ese permiso en los ajustes del teléfono cuando quieras, y la app sigue funcionando sin él. Los datos de salud nunca se usan para publicidad ni se venden. La app del reloj escribe cada entrenamiento que registra en Apple Health en el reloj, con su ruta GPS cuando se registró una; son tus datos en Salud, bajo tu control allí. Si emparejas un reloj Garmin, la app intercambia mensajes con él a través de la app Garmin Connect de tu teléfono (el plan de carrera al reloj, los tiempos de cada tramo de vuelta); esos mensajes se quedan en tu teléfono y en el reloj, y nada nos llega.

### Los datos de salud son especiales

Leemos Apple Health y Health Connect solo con tu consentimiento expreso y el permiso del sistema. La importación automática espera hasta confirmar tu decisión actual en la cuenta, también si estás sin conexión. Usamos estos datos para tu historial y carga de entrenamiento. Con permiso aparte para la IA, Anthropic puede recibir un resumen de salud. Nunca vendemos datos de salud ni los usamos para publicidad. El Apple Watch puede guardar el entrenamiento y su ruta en Apple Health. Tu Garmin y tu teléfono pueden intercambiar planes, tiempos de vuelta y resultados. Las sesiones de natación y ciclismo importadas se guardan como los demás entrenamientos. Samsung Health (Android) se lee igual, a través del Health Data SDK de Samsung: solo después de que lo permitas en la pantalla de permisos de Samsung, solo esos tres tipos, y no se escribe nada en él; desconectarlo en Dispositivos conectados borra los entrenamientos leídos de él, en el teléfono y en tu cuenta. Como los entrenamientos de Apple Health o Health Connect, forman parte del resumen del entrenador a Anthropic solo si usas el entrenador tras dar tu consentimiento de IA; nunca se usan para anuncios ni analítica y nunca se venden.

### Transferencias internacionales

Los servicios que usamos están fuera de Turquía y en parte fuera del EEE. Supabase (Supabase, Inc., Estados Unidos) guarda la copia de tu cuenta en servidores. Anthropic (Anthropic, PBC, Estados Unidos) recibe el resumen del entrenador y las fotos de comida descritos arriba, solo para responder a esa petición. Vercel (Vercel Inc., Estados Unidos) aloja hyathlete.esyapps.com, incluida la página que confirma tu email de registro, y ve tu dirección IP y tu navegador cuando la abres. Según la KVKK (art. 9) estas transferencias se basan en tu consentimiento explícito; según el RGPD, en las Cláusulas Contractuales Tipo de la Comisión Europea incluidas en el acuerdo de tratamiento de cada proveedor (art. 46). Si no quieres que tus datos de salud salgan del teléfono, no inicies sesión, no conectes una app de salud y no uses el entrenador ni la cámara de comida: el resto de la app funciona en tu teléfono sin ellos.

### Lecturas de recuperación

Las fases de sueño cercanas se agrupan en una sesión asignada al día del despertar final. Un intervalo de hasta 90 minutos es una regla de agrupación; el intervalo no cuenta como sueño. Se excluyen los periodos despiertos y los solapamientos se cuentan una vez. Sin fases, una sesión de Health Connect aporta su intervalo declarado, no calidad medida. La calidad derivada de fases es una estimación. Los errores se distinguen de resultados vacíos; iOS no revela si un resultado vacío significa permiso denegado o ausencia de datos.

### El entrenador, la cámara de comida y la búsqueda

La IA en línea requiere tu consentimiento aparte. Puedes retirarlo en Perfil → Cuenta. Según tu solicitud, nuestro servidor puede enviar a Anthropic (Claude) mensajes recientes, tu perfil de entrenamiento, grupo de edad, objetivos, carreras, planes, resúmenes de sesiones y nutrición, sueño, pulso, HRV, peso y recuperación. Puede incluir lesiones, enfermedades, dieta o alergias que indiques. Esto abarca crear planes, revisiones semanales, editar notas, importar PDF o fotos y estimar comidas por imagen o texto. Los mensajes se guardan en tu cuenta. Las búsquedas de productos envasados envían tu consulta a Open Food Facts.

### Garmin Connect

Solo si lo conectas, en Perfil → Relojes → Garmin Connect. Entonces Garmin envía a HyAthlete lo que permitas en la propia página de Garmin: tus actividades (tipo, hora, distancia, frecuencia cardiaca, calorías, desnivel y, en una sesión al aire libre, la ruta GPS), tu resumen diario (pulso en reposo, pasos, nivel de estrés), tu sueño y tu VFC. Para qué: para mostrarlos en tu registro de entrenamientos y en la pantalla de Recuperación, para contar cada sesión una sola vez (una sesión que Garmin también escribió en Apple Health o Health Connect se toma de Garmin y su copia se aparta) y para calcular tu carga de entrenamiento. Si activas «Enviar mi plan a Garmin», los días del plan que confirmes van a tu calendario de Garmin Connect; no se envía nada sin esa confirmación. Quién lo trata: Supabase lo guarda en tu cuenta en nuestro servidor, como el resto de tu cuenta (ver «Dónde se guarda»); las claves de acceso de Garmin se guardan allí cifradas, nunca en tu teléfono ni en un registro. IA: el coach es una IA, el modelo Claude de Anthropic. Tus datos de Garmin le llegan solo si activas «El coach puede usar mis datos de Garmin» (desactivado por defecto, con una explicación antes de activarlo); entonces el resumen del coach descrito arriba incluye tus sesiones, sueño, VFC y pulso en reposo de Garmin, enviados a Anthropic solo para responder a esa petición. Los datos de Garmin nunca se usan para entrenar modelos de IA —ni por nosotros ni por Anthropic— y nunca se venden, alquilan ni comparten con nadie más. Puedes volver a desactivar el coach cuando quieras; desde entonces no se le envía ningún dato de Garmin. Desconectar (en el mismo lugar) le dice a Garmin que deje de enviar y borra todo lo recibido de Garmin: actividades, sueño, VFC, pulso en reposo, resúmenes diarios y el registro de entrenamientos enviados a Garmin. Eliminar tu cuenta hace lo mismo. Puedes pedirnos una copia de tus datos de Garmin, que se corrijan o se borren, o retirar tu consentimiento cuando quieras, escribiendo a hyathlete@esyapps.com; tus sesiones de Garmin también están en la copia de seguridad que puedes exportar.

### Otros relojes y servicios deportivos

Solo si conectas uno, en Perfil → Dispositivos conectados. Polar, Withings y Google Health (Fitbit, Pixel Watch) se conectan directamente; COROS, Suunto, Wahoo y Huawei se conectan directamente cuando sus programas aprueban la app. Los relojes Samsung, Amazfit y Xiaomi nunca se conectan con nosotros: la app solo muestra cómo dejar que su propia app escriba en Apple Salud o Health Connect. Un servicio conectado envía a HyAthlete tus entrenamientos terminados: deporte, hora de inicio, duración, distancia, un resumen de la frecuencia cardiaca y, si el servicio los ofrece, calorías, vueltas y la ruta GPS. En esta versión no se lee el sueño. Google Health y Huawei se leen cuando abres la app; los demás envían los entrenamientos nuevos a nuestro servidor a medida que llegan. Para qué: para mostrarlos en tu registro de entrenamientos, para contar una sola vez una sesión que llega de varias fuentes y para calcular tu carga de entrenamiento. Estas sesiones forman parte de tu registro como cualquier otra, así que cuando usas el coach su resumen las incluye (ver la sección del coach más arriba). Quién lo trata: Supabase las guarda en tu cuenta en nuestro servidor; las claves de acceso de cada servicio se guardan allí cifradas, nunca en tu teléfono ni en un registro. Estos datos nunca se usan para publicidad ni para entrenar modelos de IA, y nunca se venden ni se comparten. Desconectar (en el mismo lugar) le pide al servicio que deje de enviar y borra todo lo que vino de él; eliminar tu cuenta hace lo mismo.

### Strava

Solo si usas Strava, y hay dos formas. La primera: Strava puede escribir tus actividades en Apple Salud o Health Connect en tu teléfono. HyAthlete las lee entonces como entrenamientos de Salud, como explica la sección de Salud más arriba, y no intercambiamos nada con Strava. La segunda: conectas tu cuenta de Strava directamente, en Perfil → Dispositivos conectados. Strava envía entonces a HyAthlete tus actividades: nombre, deporte, hora de inicio, duración, distancia, desnivel positivo, un resumen de la frecuencia cardiaca y calorías. No tu ruta, ni tus fotos, ni tus seguidores o comentarios. Para qué: para mostrarlas en tu registro de entrenamientos y para contar una sola vez una sesión que llega de varias fuentes. Lo que es distinto en estas actividades: lo que llega por la conexión con Strava nunca se envía al coach de IA, al redactor de planes ni a ninguna otra IA, nunca se usa para entrenar modelos de IA y solo se te muestra a ti. Si la misma sesión también llegó desde tu reloj o desde Salud, esa copia es la que el coach puede usar. Quién lo trata: Supabase las guarda en tu cuenta en nuestro servidor; las claves de acceso de Strava se guardan allí cifradas, nunca en tu teléfono ni en un registro. Estos datos nunca se usan para publicidad, y nunca se venden ni se comparten. Desconectar (en el mismo lugar) retira el acceso de HyAthlete en Strava y borra todo lo que llegó por la conexión. Si quitas HyAthlete en los ajustes de Strava, o borras una actividad en Strava, aquí se borra lo mismo. Eliminar tu cuenta hace lo mismo.

### Natación

Una sesión de natación que registras a mano (piscina o aguas abiertas, con la duración, la distancia y el largo de la piscina, y la frecuencia cardiaca y el esfuerzo si los introduces) se guarda como cualquier otra sesión: en tu teléfono y en tu cuenta. Si lo permites, la app también la escribe en Apple Salud o Health Connect como entrenamiento de natación. En el Apple Watch, la app del reloj registra la natación en piscina y en aguas abiertas y la escribe en Apple Salud como sus otros entrenamientos, con la ruta GPS de la sesión en aguas abiertas cuando se registró. La natación nunca cuenta en tu distancia de carrera.

### Plan de comidas

Si haces un plan de comidas, tu cuenta guarda tus preferencias: dieta, alérgenos y alimentos que excluyes, comidas al día, preferencia de caliente o frío y de dulce o salado, y el propio plan. Los alérgenos y los alimentos que excluyes se aplican primero en nuestro servidor: solo siguen adelante las recetas que puedes comer. Para escribir el plan, nuestro servidor envía al modelo Claude de Anthropic solo las fechas del plan, el tipo de cada día (entrenamiento, descanso o semana de carrera), el rango de calorías y el objetivo de proteína de cada día, tus preferencias de comidas y sabores, y una lista de códigos de recetas con sus nutrientes. No se envía tu nombre, correo, peso, alergias ni ningún otro dato de salud; el modelo solo elige recetas de esa lista y estos datos no se usan para entrenar modelos de IA. Si el modelo no puede responder, el plan se hace con reglas fijas en nuestro servidor. La lista de la compra y sus marcas se quedan en tu teléfono. "Me lo comí" añade la comida a tu registro de nutrición como una comida que registras tú. Borrar el plan o tu cuenta lo borra. Los nutrientes de las recetas vienen de USDA FoodData Central.

### Vídeo de la ruta

Un vídeo de la ruta se hace en tu teléfono a partir de la ruta y los datos de una sesión; no se nos sube nada para hacerlo. Para dibujar el mapa, la app carga imágenes de mapa de OpenFreeMap (hechas con datos de OpenStreetMap) e imágenes de relieve de los mosaicos de terreno públicos de Amazon Web Services, así que mientras se hace el vídeo esos servicios ven tu dirección IP y qué zona se está dibujando. El vídeo terminado se guarda en tus Fotos, o se pasa a Instagram u otra app, solo cuando tú lo eliges. En el plan Free un vídeo puede necesitar antes un anuncio con recompensa (ver Anuncios).

### La clasificación

Desactivada salvo que tú la actives. Cuando está activa, otros atletas ven el nombre que elegiste, tu división y los tiempos que publicaste: nada más, y nunca tu sueño, tus comidas, tu peso, tu grupo de edad ni tus notas. Tus tiempos de estación también cuentan en la comparación por grupo de edad, solo como parte de una mediana conjunta.

### Comentarios que envías desde la app

Solo cuando tú lo envías. Incluye lo que escribiste, la categoría elegida, una valoración de 1 a 5 si la diste y si podemos contactarte (en ese caso respondemos al correo de tu cuenta). Para reproducir problemas, la app añade su versión y número de build, la plataforma y la versión del sistema, el modelo del dispositivo, el idioma de la app y la pantalla desde la que lo enviaste. Nunca incluye datos de salud, ubicación, rutas ni ciclo. Queda vinculado a tu cuenta, solo lo leemos nosotros para corregir errores y mejorar la app, y no se comparte ni se vende. Sin conexión, espera en este teléfono hasta poder enviarse. Se borra al borrar tu cuenta. Si adjuntas fotos o capturas, se envían tal como las ves: reducidas en el teléfono a 1600 px como máximo y recodificadas, con los metadatos de cámara y ubicación eliminados antes de subirlas. Se guardan en una carpeta de tu cuenta que solo tú y nosotros podemos abrir, se usan solo para entender tu comentario, no se comparten ni se venden. Al borrar tu cuenta, la app las elimina primero; si eso falla, el borrado se detiene y te pide que lo intentes de nuevo. Puedes pedirnos que las borremos antes.

### Tarjetas para compartir

Una tarjeta para compartir muestra los números de la sesión, la fecha y la hora de inicio, y la ruta. Con el mapa activado (por defecto; se cambia junto al botón Compartir) la ruta se dibuja sobre un mapa real: esa única imagen se obtiene de Apple Maps en iPhone o de Google Maps en Android al crear la tarjeta, así que esas empresas conocen aproximadamente dónde entrenaste, y la tarjeta muestra el lugar a quien se la envíes. Con el mapa desactivado se usa el trazado simple y no se obtiene nada. La tarjeta nunca indica tu categoría, género ni formato de carrera. Sin ruta, la parte inferior queda vacía. Revisa la tarjeta antes de compartirla.

### Anuncios (Free y Plus)

HyAthlete 1.0.4 integra Unity LevelPlay y su adaptador de Meta Audience Network. Si está activo, tras comprobar el consentimiento Google AdMob puede mostrar anuncios no personalizados en Free y vídeos opcionales en Free y Plus. Google puede recibir datos del dispositivo, IP e impresiones. Los premios usan códigos de un solo uso. No enviamos datos de salud ni de entrenamiento. Una vez configurado, LevelPlay se inicia en Android y, en iPhone, solo si permites el seguimiento. Al iniciarse, Unity y sus redes asociadas pueden tratar la dirección IP, identificadores del dispositivo y de la app, versiones de software y datos de diagnóstico. HyAthlete no les facilita el identificador de tu cuenta. En Android, Unity puede estimar la ubicación aproximada a partir de la dirección IP para la medición y la prevención del fraude. La app bloquea el permiso de acceso al identificador publicitario de Android. La política de privacidad de Unity está en unity.com/legal/privacy-policy. El permiso de rastreo no autoriza anuncios personalizados. La app desactiva el consentimiento de personalización en LevelPlay al abrirse y al volver a primer plano, incluso si retiras el permiso con el SDK activo.

### Meta

Para medir instalaciones desde anuncios en Facebook e Instagram, Meta Platforms Ireland Ltd. puede recibir eventos automáticos en Android y, en iPhone, solo con permiso de seguimiento. Pueden incluir instalaciones, aperturas, compras según los ajustes, hora, ID de instalación, IP y datos de la app y del dispositivo. Sin permiso, el SDK de Meta no se inicia en iPhone. Retirarlo en Ajustes → Privacidad y seguridad → Rastreo desactiva el seguimiento, la recogida del ID publicitario y los eventos automáticos. Android bloquea el permiso de ID publicitario. Consulta facebook.com/privacy/policy.

### Quién más lo ve

Nunca enviamos registros de salud, ciclo, alimentación o entrenamiento, correos ni identificadores de cuenta a redes publicitarias. Nunca usamos esos registros para elegir anuncios ni decidir cuándo mostrarlos.

### Qué puedes hacer

Puedes exportar entrenamientos, comidas, registros diarios, carreras y chats a JSON, restaurar el archivo o eliminar tu cuenta en Perfil → Cuenta. Al eliminarla se borran la copia del servidor y las fotos de comentarios. Restaurar no otorga consentimiento para salud ni IA. Puedes gestionar las notas del entrenador en tu cuenta. Con tu consentimiento para la IA, el entrenador puede usar las notas restauradas y el plan de comidas puede usar tus preferencias. Protege los archivos JSON y Excel.

Cómo eliminar tu cuenta, desde la app o por correo: https://hyathlete.esyapps.com/delete-account

### Quién gestiona esto y cómo contactarnos

EsyApps — Elif Sara Yağmur Karayel

hyathlete@esyapps.com
