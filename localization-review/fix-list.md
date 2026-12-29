# Localization fix list

Audit of 2026-12-28. This was the list of what to fix.

## Status, 2026-12-29

Machine fixes by `gpt-6-luna` were applied: 100 translations changed. 20 listed items were judged correct as they stand (mostly names and loanwords) and left alone; 15 were skipped because the catalog already handles them another way (plural forms); 1 are still unresolved. Variables and alphabets were checked by script; no native speaker has reviewed the wording. The findings below are the original audit.

## How this was checked

- **Scripted checks, every string:** 180,774 translations across 33 locales.
- **Model review, sample only:** `gpt-6-luna` read 1,320 translations (0.7% of the total). Strings outside the sample have not been reviewed for meaning.
- Findings are machine judgements. Confirm each before changing it.
- `fix-list.json` beside this file lists every item.

## Summary

| Check | Translations | Distinct strings |
| --- | ---: | ---: |
| Placeholders differ | 2 | 2 |
| Missing | 15 | 15 |
| Left in English or wrong script | 65 | 4 |
| Model review: high | 12 | |
| Model review: medium | 42 | |

## Model review findings

| Severity | Locale | Key | English | Now | Problem | Suggested |
| --- | --- | --- | --- | --- | --- | --- |
| high | ar | `Failed to retrieve information for` | `Failed to retrieve information for` | `تعذر استرداد المعلومات الخاصة بالمستخدم` | Adds “user,” which is absent from the English label. | `تعذر استرداد المعلومات عن` |
| high | ar | `Lidarr sync interval seconds setting` | `Lidarr sync interval seconds setting` | `Lidarr إعداد ثانية الفاصل الزمني للمزامنة` | The Arabic word order makes this setting label incoherent. | `إعداد الفاصل الزمني لمزامنة Lidarr بالثواني` |
| high | fr | `Seed Scope` | `Seed Scope` | `Portée des semences` | “Semences” means seeds in the biological sense, not seeding scope. | `Portée du partage` |
| high | fr | `Show {group} checks. Label is fail/warn/pass.` | `Show {group} checks. Label is fail/warn/pass.` | `Afficher les chèques {group}. L’étiquette est échec/avertissement/réussite.` | “Chèques” means checks as financial instruments, not verification checks. | `Afficher les vérifications {group}. Le libellé indique échec/avertissement/réussite.` |
| high | he | `Pod ID` | `Pod ID` | `מזהה קבוצה` | “קבוצה” means group; it changes the technical term Pod to a generic group. | `מזהה Pod` |
| high | hi | `Probe shared audio files for bitrate, duration, and sample m…` | `Probe shared audio files for bitrate, duration, and sample metadata during share scans. Di…` | `शेयर स्कैन के दौरान बिटरेट, अवधि और नमूना मेटाडेटा के लिए जांच साझा की गई ऑडियो फ़ाइलें। ध…` | The clause order is broken and obscures what is being inspected. | `स्कैन के दौरान साझा की गई ऑडियो फ़ाइलों की बिटरेट, अवधि और नमूना मेटाडेटा की जाँच करें। धी…` |
| high | hu | `Discovery Graph Atlas` | `Discovery Graph Atlas` | `Zenei kapcsolatok atlasza` | The translation adds “music” and omits the product name “Discovery Graph.” | `Discovery Graph atlasza` |
| high | ja | `My Recs` | `My Recs` | `私の記録` | 「記録」 means records; “recs” here means recommendations. | `おすすめ` |
| high | ko | `Visible Disabled` | `Visible Disabled` | `눈에 보이는 장애인` | “장애인” means “disabled person,” not a disabled UI state. | `표시되지만 비활성화됨` |
| high | ru | `Complete Files min` | `Complete Files min` | `Хранение скачанных файлов, мин` | This describes storing downloaded files, while the English label sets a minimum for complete files. | `Минимум завершённых файлов` |
| high | zh-Hant | `Bridge Lines` | `Bridge Lines` | `Tor 網橋設定行` | Adds Tor bridge settings; “Bridge Lines” does not specify Tor. | `橋接線` |
| high | zh-Hant | `These peer folders stay hidden only for this Wishlist item. …` | `These peer folders stay hidden only for this Wishlist item. Restore one to allow it in fut…` | `這些對等端資料夾只會在此項目中隱藏。還原後，未來搜尋和自動下載決策會重新納入。` | Omits that folders stay hidden only for this Wishlist item. | `這些對等端資料夾只會針對此願望清單項目保持隱藏。還原其中一個資料夾，即可讓它在未來的搜尋和自動下載決策中重新納入。` |
| medium | ar | `Add up to five listening seeds to Wishlist as enabled manual…` | `Add up to five listening seeds to Wishlist as enabled manual-acquisition requests. Auto-do…` | `أضف إلى قائمة الرغبات ما يصل إلى خمس مسارات مرجعية من سجل الاستماع كطلبات اقتناء يدوية مفع…` | The translation adds listening history and omits the explicit limit of five tracks. | `أضف ما يصل إلى خمسة مسارات استماع إلى قائمة الرغبات كطلبات اقتناء يدوية مفعّلة. يظل التنزي…` |
| medium | ar | `Map to` | `Map to` | `خريطة ل` | This reads as “map for”; it does not express the target of a mapping. | `تعيين إلى` |
| medium | ar | `No route attempts recorded.` | `No route attempts recorded.` | `لم يتم تسجيل أي محاولات طريق.` | “طريق” means a road here; the UI term is route. | `لم يتم تسجيل أي محاولات توجيه.` |
| medium | az | `Failed to retrieve information for` | `Failed to retrieve information for` | `Məlumatı əldə etmək mümkün olmadı —` | The dash changes the unfinished label into a sentence fragment with different punctuation. | `Məlumatı əldə etmək mümkün olmadı:` |
| medium | bn | `Add up to five listening seeds to Wishlist as enabled manual…` | `Add up to five listening seeds to Wishlist as enabled manual-acquisition requests. Auto-do…` | `শোনার জন্য সর্বোচ্চ পাঁচটি সিড হাতে সংগ্রহের সক্রিয় অনুরোধ হিসেবে ইচ্ছাতালিকায় যোগ করুন।…` | “সিড” means seeds or CDs here, not listening seed tracks. | `শোনার জন্য সর্বোচ্চ পাঁচটি প্রাথমিক ট্র্যাক ইচ্ছাতালিকায় হাতে সংগ্রহের সক্রিয় অনুরোধ হিস…` |
| medium | bn | `Failed to retrieve information for` | `Failed to retrieve information for` | `যার তথ্য পাওয়া যায়নি:` | The wording reverses the fragment and adds a colon, changing how the following value connects. | `এর তথ্য পাওয়া যায়নি` |
| medium | fr | `Subscribe {title} taste recommendation to Release Radar` | `Subscribe {title} taste recommendation to Release Radar` | `S’abonner aux nouvelles sorties de l’artiste avec la recommandation {title} fondée sur vos…` | The translation changes a taste recommendation into an artist's new-release subscription. | `S’abonner à la recommandation de goût « {title} » dans Release Radar` |
| medium | fr | `Sync Backfill` | `Sync Backfill` | `Synchroniser le remplissage` | “Remplissage” means filling; it misses the historical-data backfill operation. | `Rattrapage de synchronisation` |
| medium | hi | `Enable DHT rendezvous. Disable this when you want no DHT pee…` | `Enable DHT rendezvous. Disable this when you want no DHT peer discovery.` | `DHT मिलन सक्षम करें। जब आप कोई DHT सहकर्मी खोज नहीं चाहते हैं तो इसे अक्षम करें।` | “मिलन” means a meeting; it does not convey DHT peer rendezvous/discovery. | `DHT पीयर डिस्कवरी सक्षम करें। जब आप DHT के ज़रिए कोई पीयर नहीं खोजना चाहते, तो इसे अक्षम क…` |
| medium | hi | `Subscribe {title} taste recommendation to Release Radar` | `Subscribe {title} taste recommendation to Release Radar` | `संगीत-रुचि पर आधारित {title} की अनुशंसा के लिए कलाकार की नई रिलीज़ की सदस्यता लें` | The translation adds an artist new-release subscription absent from the source. | `Release Radar पर संगीत-रुचि अनुशंसा {title} की सदस्यता लें` |
| medium | id | `Move to the next page of files in this folder or search.` | `Move to the next page of files in this folder or search.` | `Pindah ke halaman file berikutnya dalam folder ini atau cari.` | The ending reads as an imperative to search, changing the second navigation target. | `Pindah ke halaman file berikutnya dalam folder ini atau hasil pencarian.` |
| medium | id | `Peer Rankings Limit` | `Peer Rankings Limit` | `Batas Peringkat Sejawat` | “Sejawat” means peer/colleague; this label refers to rankings of peers. | `Batas Peringkat Peer` |
| medium | id | `Watching {artist}.` | `Watching {artist}.` | `Menonton {artist}.` | “Menonton” means watching visually; for an artist, this means following. | `Mengikuti {artist}.` |
| medium | id | `inbound links` | `inbound links` | `tautan masuk` | “Tautan” means links; this network term refers to incoming connections. | `koneksi masuk` |
| medium | it | `Last {count} hour` | `Last {count} hour` | `Ultima ora ({count})` | The count is presented in parentheses instead of specifying the number of hours. | `Ultime {count} ore` |
| medium | ja | `Delete the active native playlist from this browser.` | `Delete the active native playlist from this browser.` | `このブラウザーに保存されているアクティブなローカルプレイリストを削除します。` | “Native” is changed to “local,” which can mean a different playlist type. | `このブラウザーからアクティブなネイティブプレイリストを削除します。` |
| medium | ja | `Wanted sync finished. Created: {created}; duplicates: {dupli…` | `Wanted sync finished. Created: {created}; duplicates: {duplicates}; skipped: {skipped}.` | `必要な同期が完了しました。作成日: {created};重複: {duplicates};スキップされました: {skipped}。` | 「必要な同期」 means a necessary sync; “wanted” refers to wanted items. | `検索対象の同期が完了しました。作成: {created}; 重複: {duplicates}; スキップ: {skipped}。` |
| medium | ja | `Watching {artist}.` | `Watching {artist}.` | `{artist} を見ています。` | “見ています” means watching; for an artist, this means following. | `{artist} をフォロー中です。` |
| medium | kk | `Enable Timing Obfuscation` | `Enable Timing Obfuscation` | `Жіберу уақытын бүркемелеуді қосу` | Changes timing obfuscation to masking send time specifically. | `Уақытты бүркемелеуді қосу` |
| medium | kk | `Wanted sync finished. Created: {created}; duplicates: {dupli…` | `Wanted sync finished. Created: {created}; duplicates: {duplicates}; skipped: {skipped}.` | `Ізделіп жатқан релиздерді синхрондау аяқталды. Жасалды: {created}; қайталанғаны: {duplicat…` | Adds “releases”; the English says only that the wanted sync finished. | `Қалаулыларды синхрондау аяқталды. Жасалды: {created}; қайталанғаны: {duplicates}; өткізілі…` |
| medium | kk | `{count} swarm` | `{count} swarm` | `{count} көпкөзді жүктеп алу` | Adds “download”; the source only labels a swarm count. | `{count} үйір` |
| medium | ko | `Enable Timing Obfuscation` | `Enable Timing Obfuscation` | `메시지 타이밍 난독화 활성화` | Adds “message”; the source refers to timing without specifying messages. | `타이밍 난독화 활성화` |
| medium | ko | `Maximize visualizer to fullscreen` | `Maximize visualizer to fullscreen` | `시각화 도우미를 전체 화면으로 최대화` | “시각화 도우미” means visualization assistant, not a visualizer. | `시각화 프로그램을 전체 화면으로 최대화` |
| medium | ko | `Wanted sync finished. Created: {created}; duplicates: {dupli…` | `Wanted sync finished. Created: {created}; duplicates: {duplicates}; skipped: {skipped}.` | `원하는 동기화가 완료되었습니다. 생성됨: {created}; 중복: {duplicates}; 건너뛰었습니다: {skipped}.` | “원하는 동기화” means “desired sync,” omitting the wanted-list meaning. | `위시리스트 동기화가 완료되었습니다. 생성됨: {created}; 중복: {duplicates}; 건너뜀: {skipped}.` |
| medium | ms | `Maximize visualizer to fullscreen` | `Maximize visualizer to fullscreen` | `Besarkan pemvisual ke skrin penuh` | “pemvisual” is an unnatural rendering and does not clearly mean visualizer. | `Besarkan visualizer ke skrin penuh` |
| medium | sv | `Complete Files min` | `Complete Files min` | `Färdiga filer (min)` | The translation omits that this is a minimum value. | `Minsta antal färdiga filer` |
| medium | sv | `Disable {title}. Disabled recipes remain visible so setup wo…` | `Disable {title}. Disabled recipes remain visible so setup work is discoverable.` | `Inaktivera {title}. Inaktiverade recept visas fortfarande så att det går att se vad som be…` | It says the recipes reveal what needs configuring, rather than that setup work remains discoverable. | `Inaktivera {title}. Inaktiverade recept är fortfarande synliga så att konfigurationsarbete…` |
| medium | th | `Complete Files min` | `Complete Files min` | `เก็บไฟล์ที่เสร็จแล้ว (นาที)` | The translation says to retain completed files, not the minimum count. | `จำนวนไฟล์ที่เสร็จสมบูรณ์ขั้นต่ำ` |
| medium | th | `Disable {title}. Disabled recipes remain visible so setup wo…` | `Disable {title}. Disabled recipes remain visible so setup work is discoverable.` | `ปิดใช้ {title} ขั้นตอนอัตโนมัติที่ปิดไว้จะยังแสดงอยู่เพื่อให้เห็นว่ายังต้องตั้งค่าอะไรบ้าง` | The required {title} placeholder is missing. | `ปิดใช้ {title} ขั้นตอนอัตโนมัติที่ปิดไว้จะยังแสดงอยู่เพื่อให้ค้นพบงานที่ต้องตั้งค่าได้` |
| medium | tr | `Complete Files min` | `Complete Files min` | `Tamamlanan dosyalar (dk)` | The translation omits that this is a minimum value. | `Tamamlanan dosyalar için minimum` |
| medium | uk | `Available from Soulseek Scene` | `Available from Soulseek Scene` | `Доступно у спільноті Soulseek` | “Soulseek Scene” is a named community; rendering it as a generic community loses the name. | `Доступно у спільноті Soulseek Scene` |
| medium | uk | `Unregister Pod` | `Unregister Pod` | `Скасувати реєстрацію групи` | Translates “Pod” as a group, which can mean an unrelated user group. | `Скасувати реєстрацію Pod` |
| medium | vi | `No nearby peers found` | `No nearby peers found` | `Không tìm thấy đồng nghiệp lân cận nào` | “Đồng nghiệp” means coworkers; it is incorrect for network peers. | `Không tìm thấy nút ngang hàng nào ở gần` |
| medium | vi | `Route messages, target peers, and review deduplication state…` | `Route messages, target peers, and review deduplication state.` | `Định tuyến tin nhắn, mục tiêu ngang hàng và xem xét trạng thái chống trùng lặp.` | “Target peers” means selecting peers as targets, not routing or addressing peers. | `Định tuyến tin nhắn, chọn các nút ngang hàng mục tiêu và xem xét trạng thái chống trùng lặ…` |
| medium | vi | `Unregister Pod` | `Unregister Pod` | `Hủy đăng ký nhóm` | Translates “Pod” as a group, which can mean an unrelated user group. | `Hủy đăng ký Pod` |
| medium | zh-Hans | `No nearby peers found` | `No nearby peers found` | `未找到附近的同行` | “同行” means fellow practitioners or companions, not network peers. | `未找到附近的对等节点` |
| medium | zh-Hans | `Related recommendation seeds loaded for {item}.` | `Related recommendation seeds loaded for {item}.` | `相关推荐种子加载为{item}。` | Says the related seeds were loaded as {item}, changing the meaning of the item relationship. | `已为 {item} 加载相关的推荐种子。` |
| medium | zh-Hant | `Backfill Scheduler` | `Backfill Scheduler` | `回填調度程序` | 「調度程序」is Mainland Chinese wording; this is a Traditional Chinese locale. | `回填排程器` |
| medium | zh-Hant | `Include Soulseek native recommendations` | `Include Soulseek native recommendations` | `包括 Soulseek 本機建議` | 「本機」means local; “native” here means Soulseek’s built-in recommendations. | `包含 Soulseek 原生推薦` |
| medium | zh-Hant | `Queue searches for nearby graph nodes with track-like identi…` | `Queue searches for nearby graph nodes with track-like identities so this neighborhood turn…` | `隊列搜尋具有類似軌跡標識的附近圖節點，因此該鄰域直接轉變為採集工作。` | 「類似軌跡標識」misreads track-like identities as path identifiers. | `將具有類似曲目身分的附近圖節點搜尋加入佇列，讓此鄰域直接轉化為取得工作。` |
| medium | zh-Hant | `activity must be an object` | `activity must be an object` | `activity 必須是對象。` | 「對象」is Simplified Chinese; Traditional Chinese uses「物件」here. | `activity 必須是物件。` |
| medium | zh-Hant | `nested batch operations are not supported` | `nested batch operations are not supported` | `不支持嵌套批處理操作。` | Uses Simplified Chinese characters and wording instead of Traditional Chinese. | `不支援巢狀批次操作。` |

## Placeholders differ

A variable or tag does not match the english.

By locale: az 2

| Catalog | Key | English | Locales |
| --- | --- | --- | --- |
| `ui-labels` | `% of Response` | `% of Response` | az |
| `ui-labels` | `Automatically find and replace stuck downloads with alternat…` | `Automatically find and replace stuck downloads with alternative sources. Replacements must…` | az |

## Missing

No translation; users see english.

By locale: ar 15

| Catalog | Key | English | Locales |
| --- | --- | --- | --- |
| `ui-labels` | `Added {count} missing tracks to Wishlist` | `Added {count} missing tracks to Wishlist` | ar |
| `ui-labels` | `Cleared {count} searches` | `Cleared {count} searches` | ar |
| `ui-labels` | `Copied {format} export for {count} plays.` | `Copied {format} export for {count} plays.` | ar |
| `ui-labels` | `Failed to {action} {count} transfers. First error: {label}: …` | `Failed to {action} {count} transfers. First error: {label}: {message}` | ar |
| `ui-labels` | `Last {count} hours` | `Last {count} hours` | ar |
| `ui-labels` | `Lidarr import retry queued: {count} files` | `Lidarr import retry queued: {count} files` | ar |
| `ui-labels` | `Prepared {format} export for {count} plays; clipboard is una…` | `Prepared {format} export for {count} plays; clipboard is unavailable.` | ar |
| `ui-labels` | `Queued {count} files for download` | `Queued {count} files for download` | ar |
| `ui-labels` | `fingerprint matches` | `fingerprint matches` | ar |
| `ui-labels` | `swarms` | `swarms` | ar |
| `ui-labels` | `{count} Selected Issues` | `{count} Selected Issues` | ar |
| `ui-labels` | `{count} files` | `{count} files` | ar |
| `ui-labels` | `{count} items` | `{count} items` | ar |
| `ui-labels` | `{count} swarms` | `{count} swarms` | ar |
| `ui-labels` | `· {count} verified matches` | `· {count} verified matches` | ar |

## Left in English or wrong script

Identical to english, or no characters of the language's script; check, some are names.

By locale: uk 3, zh-Hant 2, zh-Hans 2, uz 2, tr 2, th 2, sv 2, ru 2, pt-PT 2, pt-BR 2, pl 2, nl 2, nb 2, ms 2, ko 2, kk 2, ja 2, it 2, id 2, hu 2, hi 2, he 2, fr 2, fa 2, es 2, da 2, cs 2, bn 2, bg 2, az 2, ar 2, vi 1, de 1

| Catalog | Key | English | Locales |
| --- | --- | --- | --- |
| `ui-labels` | `flac mp3 wav` | `flac mp3 wav` | ar, az, bg, bn, cs, da, de, es +25 |
| `ui-labels` | `alice, bob, carol` | `alice, bob, carol` | az, cs, da, hu, id, it, ms, nb +7 |
| `ui-labels` | `flac wav` | `flac wav` | ar, bg, bn, fa, he, hi, ja, kk +6 |
| `ui-labels` | `mp3, flac, etc.` | `mp3, flac, etc.` | es, fr, pt-BR |
