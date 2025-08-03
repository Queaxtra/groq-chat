import { addMessages, init } from 'svelte-i18n';
import { getLanguage } from '$lib/stores/language';

import en from '../../locales/en.json';
import tr from '../../locales/tr.json';
import de from '../../locales/de.json';
import fr from '../../locales/fr.json';
import ru from '../../locales/ru.json';
import es from '../../locales/es.json';
import zh from '../../locales/zh.json';
import hi from '../../locales/hi.json';
import pt from '../../locales/pt.json';
import ja from '../../locales/ja.json';

addMessages('en', en);
addMessages('tr', tr);
addMessages('de', de);
addMessages('fr', fr);
addMessages('ru', ru);
addMessages('es', es);
addMessages('zh', zh);
addMessages('hi', hi);
addMessages('pt', pt);
addMessages('ja', ja);

init({
  fallbackLocale: 'en',
  initialLocale: getLanguage()
});
