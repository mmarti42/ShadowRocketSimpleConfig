// Запускается в Scriptable на iPhone.
const profile = "https://raw.githubusercontent.com/mmarti42/ShadowRocketSimpleConfig/main/baseline.conf";

const menu = new Alert();
menu.title = "Правила Shadowrocket";
menu.message = "Сначала импортируйте baseline.conf и подтвердите его выбор в Shadowrocket. Если в Global Routing уже выбран Config, настройка завершена.";
menu.addAction("Импортировать профиль");
menu.addAction("Включить режим Config");
menu.addCancelAction("Отмена");

const choice = await menu.presentAlert();
if (choice === 0) {
  Safari.open("shadowrocket://config/add/" + profile);
} else if (choice === 1) {
  Safari.open("shadowrocket://route/config");
}
Script.complete();
