[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/tatarinovms/ShadowRocketSimpleConfig)

# ShadowRocketSimpleConfig

Простой и эффективный набор правил маршрутизации для клиента ShadowRocket на iOS.

## Описание

Этот репозиторий содержит оптимизированную конфигурацию для ShadowRocket с правилами маршрутизации для различных категорий сервисов:

### Правила baseline.conf

Исключения администратора, российские ресурсы и локальные сети идут напрямую согласно действующим правилам подписки. Доменные категории `category-ru` и `yandex` из GeoSite Loyalsoldier преобразованы в `lists/client-ru-geosite.list`. Сети России загружаются из опубликованного списка Loyalsoldier в текстовом формате. Остальной трафик использует группу `VPN-Pool`. Доменные исключения обновляются в этом файле отдельно.

### Дополнительные списки

| Файл | Политика | Описание |
| :--- | :--- | :--- |
| **ai.list** | PROXY | AI-сервисы (ChatGPT, Claude, Gemini, Copilot и другие) |
| **main.list** | PROXY | Основные сервисы: соцсети, медиа, новости, инструменты |
| **zetaservices.list** | PROXY | Сервисы аналога ВК |
| **games.list** | PROXY | Игровые платформы: PlayStation, Xbox, Supercell, Gameloft, игровые CDNs |
| **nevamessenger.list** | PROXY | Мессенджер родом из города на Неве |
| **fitness.list** | PROXY | Сервисы для спорта и здоровья |
| **music.list** | PROXY | Музыкальные стриминговые сервисы, лейблы и CDN |
| **video.list** | PROXY | Видео стриминговые платформы, кино/ТВ сервисы и CDN |
| **redtube.list** | PROXY | RedTube, RedMusic и CDN для них |
| **rudirect.list** | DIRECT | Российские локальные сервисы, идущие напрямую |
| **rubanking.list** | DIRECT | Российские банки и финансовые сервисы |
| **ruipchecker.list** | DIRECT | Сервисы проверки IP-адреса |
| **ruads.list** | REJECT | Российские рекламные, трекинговые и аналитические домены |

Эти дополнительные списки можно использовать в своих профилях. Внутри файлов колонка политики отсутствует.

## Как использовать ShadowRocket на iOS

### Шаг 1: Установка ShadowRocket

1. Откройте App Store на вашем iPhone/iPad
2. Найдите приложение ShadowRocket
3. Нажмите "Загрузить" и дождитесь установки

### Шаг 2: Добавление конфигурации

#### Через QR-код

Откройте QR-код на другом экране, наведите на него камеру iPhone и подтвердите импорт в Shadowrocket. На вкладке **Config** выберите `baseline.conf` и проверьте галочку рядом с его именем.

![Импортировать профиль в Shadowrocket](ios/import-profile.png)

#### Включение режима «По настройке»

Отсканируйте QR-код или откройте [пошаговую проверку со скриншотами](https://mmarti42.github.io/ShadowRocketSimpleConfig/#check-settings). Инструкция показывает, как выбрать режим «Настройка» и проверить обе отметки у `baseline.conf`.

![Открыть страницу настройки Shadowrocket](ios/setup-global-routing.png)

#### Через скрипт на iPhone

1. Откройте [код скрипта](https://raw.githubusercontent.com/mmarti42/ShadowRocketSimpleConfig/main/ios/Shadowrocket%20Rules.js) на iPhone и скопируйте его. В приложении [Scriptable](https://scriptable.app/) нажмите «+», вставьте код и нажмите ▶.
2. Подтвердите импорт и выберите **Global Routing → Config** на главном экране Shadowrocket.

#### Через URL
1. Откройте приложение ShadowRocket
2. Нажмите на вкладку Config
3. Нажмите "+" в правом верхнем углу
4. В поле "URL" введите:

   ```
   https://raw.githubusercontent.com/mmarti42/ShadowRocketSimpleConfig/main/baseline.conf
   ```
5. Нажмите "Download"

### Шаг 3: Привязка подписки

1. Добавьте обычную ссылку подписки в Shadowrocket как тип **Subscribe**. В поле Remark укажите `VPN`.
2. Включите режим **Настройка** и выберите `baseline.conf`. У существующего профиля сначала обновите конфиг.
3. В группах прокси проверьте, что `VPN-Pool` содержит все подключения подписки `VPN`. В настройках маршрутизации включите «Включить откат».

### Шаг 4: Настройка GeoLite2 Database

База нужна для пользовательских правил `GEOIP` и `IP-ASN`. Для `baseline.conf` достаточно загружаемых списков.

1. Settings → GeoLite2 Database
2. Если у вас нет аккаунта на Maxmind и вы используете финальное правило Proxy или Auto
3. В поле Country введите: 

```
https://cdn.jsdelivr.net/gh/P3TERX/GeoLite.mmdb@download/GeoLite2-Country.mmdb
```

Нажмите Update

4. В поле ASN введите: 

```
https://cdn.jsdelivr.net/gh/P3TERX/GeoLite.mmdb@download/GeoLite2-ASN.mmdb
```

Нажмите Update

### Шаг 5: Активация

1. Перейдите в Home
2. Выберите в поле Global Routing - Config
3. Переключите тумблер вверху в состояние — Включено


## Автоматическое обновление

Конфигурация может автоматически обновляться. Для этого перейдите в раздел Config, нажмите на baseline.conf и выберите в меню Update.
