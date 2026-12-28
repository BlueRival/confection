import { createApp } from 'vue';
import { defineCallout } from 'design-system';
import 'design-system/styles.css';
import App from './App.vue';

// A type of callout of this application, by its name in every callout.
defineCallout('alert-saved', { color: 'success', icon: 'bell', heading: 'Alert saved' });

createApp(App).mount('#app');
