import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://127.0.0.1:35497/', // استخدم عنوان Keycloak الصحيح هنا
  realm: 'edu-realm',
  clientId: 'fastapi-client',
});

export default keycloak;
