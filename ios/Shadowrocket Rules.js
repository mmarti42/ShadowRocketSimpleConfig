// Запускается в Scriptable на iPhone.
const profile = "https://raw.githubusercontent.com/mmarti42/ShadowRocketSimpleConfig/main/baseline.conf";

Safari.open("shadowrocket://config/add/" + profile);
Script.complete();
