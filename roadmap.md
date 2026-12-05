# Roadmap

- [x] Замінити командні PV/BV на підтверджений рівень, цілі, термін, фокус і список дій; зберегти приватність гілок та попередній доступ до альбомів.
- [x] Перевірити форми цілей, фільтр структури, додавання й виконання дій на 320, 390, 1782 px у світлій/темній темах; 11 тестів та перевірки серверної валідації пройшли.
- [ ] Перевірити реальне збереження цілі під акаунтом — блокер: зовнішній Supabase не надає авторизовану тестову сесію.

- [x] Додати захищене встановлення пароля адміністратором без пошти; 9 тестів пройшли, діалог перевірено на смартфоні й комп’ютері, недійсна сесія відхиляється.
- [ ] Перевірити зміну пароля через адмінпанель під реальним акаунтом — блокер: зовнішня авторизована сесія недоступна.

- [x] Move Android APK delivery to Supabase Storage and verify downloaded binary.
- [x] Publish replacement APKs safely from admin and adapt existing update button for native Android.
- [x] Test download/replacement/version handling; document native signing requirements.
- [ ] Verify admin publishing and phone install/update on a real Android device — blocked: no authorized admin session or physical phone here.

- [x] Оновити портфоліо: окремі колекції форматів, картки музики, відтворення без діалогу, обкладинки та звернення до автора.
- [x] Перевірити нове портфоліо на широкому й вузькому екранах, паузу, перемотування, зміну пісні, недоступний файл та галерею з контрольними даними; 3 тести пройшли.
- [ ] Перевірити завантаження обкладинки та відкриття особистого чату з реального акаунта — заблоковано: зовнішня авторизована сесія недоступна.

- [x] Зберегти накопичувальні показники етапів табло в усіх режимах кампанії та перевірити регресії (17 тестів).
- [ ] Перевірити табло з реальними даними під акаунтом — заблоковано: зовнішня авторизована сесія недоступна.

- [x] Diagnose profile post loading, mobile menu parity, and admin mobile overflow.
- [x] Paginate profile posts in batches of 10 and add «Показати ще».
- [x] Add Groups and Organizations to the mobile menu and align it with desktop navigation.
- [x] Replace the mobile admin tab strip with a compact section picker.
- [x] Make all admin tables, forms, and dialogs usable on mobile.
- [x] Verify mobile and desktop layouts, interactions, and current build status.
- [x] Verify the group feed continuation control specifically on mobile.
- [x] Keep the last group card and its «Відкрити» button above mobile navigation.
- [x] Replace full-feed Realtime reloads with targeted post and comment engagement refreshes.
- [x] Make post and comment reactions optimistic with rollback and Ukrainian errors.
- [x] Add feed query indexes for newest posts, group posts, and post comments.
- [ ] Verify signed-in feed and group reactions on desktop and mobile — blocked because this external authentication session is unavailable to the preview checker.
- [x] Review all current security and database warnings, classify real risks versus intentional settings, and safely fix everything possible without changing existing access behavior.
- [x] Restrict unnecessary execution rights on SECURITY DEFINER functions and verify every protected function has a safe `search_path`.
- [x] Re-run the security checker and document warnings that require Supabase Dashboard actions or should remain unchanged.
- [x] Add mobile pull-to-refresh on the home feed with a gentle fade-in.

- [x] Micro-animations: gentle fade-in for posts, disabled for reduced-motion users.
- [x] Long-feed performance: off-screen posts skip rendering (content-visibility) instead of risky list virtualization.
- [x] Colour contrast check: muted text meets readable contrast in light and dark themes.
- [x] Add «Актуальне» above the home feed with today's most popular accessible posts ranked by reactions.
- [x] Verify calendar-day boundaries, invoker access restrictions, build status, and public route.
- [ ] Verify signed-in daily ranking and carousel navigation — blocked by unavailable external authentication session.
- [x] Media CDN: files are already served through the storage CDN with caching; no change needed.
- [x] Реклама в стрічці: рекламні права, панель рекламного відділу, модерація адміном, показ після 4-го і кожні 9 дописів
- [ ] Перевірити рекламу в стрічці під акаунтом (заблоковано: вхід у перегляді недоступний)
- [x] Символіка партії: логотип і прапор, завантаження/заміна, кнопки скачування
- [x] Тест і навчання виборів: справжня робота людей, вибір штабів/дільниць, підказки в навчанні, видалення без шкоди для структури
- [x] Агітаційні намети всередині кампанії (тільки під час виборів)
- [x] Мобільний день виборів: чек-ін 07:30, явка 12/16/20, фото протоколу
- [x] Табло штабу: кольори дільниць, результати за рівнями
- [x] Реєстр членів партії, команда штабу (члени партії / наймані працівники)
- [x] Кабінет спостерігача «Моя дільниця» і журнал порушень для юриста
- [x] Табло: натискання на дільницю відкриває протокол (голоси й фото)
- [x] Керівні органи кожної організації (голова, рада, КРК, секретар)
- [x] Окремі посади з доступом: юрист штабу (журнал порушень), керівник агітвідділу (намети й звіти)
- [x] Експорт у Excel: результати, реєстр членів, звіт по наметах
- [x] Закрите сховище для фото протоколів
- [x] Спостерігач: приховано «Партія», завантажується лише своя дільниця; штаб — свій округ; табло порціями по 300
- [x] Спільна галерея фото кількох спостерігачів без перезапису; ZIP-архів фото для штабу

- [x] Виправити непрозорі поверхні діалогів; бронювання, підтвердження, редагування повідомлень, бічні/нижні вікна та вкладені календарі перевірено з контрольними даними у двох темах на 320, 390 і 1782 px. Перевірка у реальному кабінеті недоступна: зовнішній Supabase не надає тестову авторизовану сесію.

- [x] Кілька фото: спільний вибір, публікація, колаж, переглядач і редагування.
- [x] Перевірити фотоколажі у світлій/темній темах на 320, 390, 768 та 1782 px; вибір, видалення, порядок, гортання, завантаження зображень; 5 тестів пройшли.
- [ ] Перевірити публікацію та редагування під реальним акаунтом — блокер: зовнішній Supabase не надає авторизовану тестову сесію.
