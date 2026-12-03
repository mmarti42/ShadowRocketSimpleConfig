// Запускается в Scriptable на iPhone.
const profile = "https://raw.githubusercontent.com/mmarti42/ShadowRocketSimpleConfig/main/baseline.conf";

const routing = "shadowrocket://route/config";
Safari.open("shadowrocket://config/add/" + profile + "?x-success=" + encodeURIComponent(routing));
Script.complete();
