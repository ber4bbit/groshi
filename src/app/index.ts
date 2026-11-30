import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router';
import './index.css';

const rootContainerSelector = '#app';
const app = createApp(App);

app.use(router);
app.mount(rootContainerSelector);
