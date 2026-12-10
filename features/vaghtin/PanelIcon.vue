<template>
  <v-icon class="panel-icon" aria-hidden="true">{{ icons[name] || 'mdi-information-outline' }}</v-icon>
</template>
<script>
const icons={companies:'mdi-domain',employees:'mdi-account-group',devices:'mdi-devices',attendances:'mdi-calendar-check',search:'mdi-magnify',refresh:'mdi-refresh',add:'mdi-plus',save:'mdi-content-save-outline',cancel:'mdi-close',remove:'mdi-delete-outline',importCsv:'mdi-file-import-outline',previous:'mdi-chevron-right',next:'mdi-chevron-left',details:'mdi-information-outline',passkey:'mdi-key-outline'};
export default {name:'PanelIcon',props:{name:String},data:()=>({icons})};
</script>
<style scoped>.panel-icon{font-size:21px;flex-shrink:0;vertical-align:middle;margin-inline-end:8px}</style>
