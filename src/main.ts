import { createApp } from 'vue'
import App from './App.vue'

import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'

import { TreeDataModule } from "ag-grid-enterprise";

ModuleRegistry.registerModules([AllCommunityModule, TreeDataModule])



import { AgGridVue } from 'ag-grid-vue3'



const app = createApp(App)
app.component('AgGridVue', AgGridVue)
app.mount('#app')
