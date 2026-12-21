<template>
  <div>
    <v-bottom-sheet v-if="mobile" v-model="navShow" eager inset :retain-focus="false">
      <Menu mobile :visible="navShow" />
    </v-bottom-sheet>
    <v-navigation-drawer v-else class="title-ribbon-drawer" v-model="navShow" app right style="z-index: 999">
      <Menu :visible="navShow"/>
    </v-navigation-drawer>
  </div>
</template>

<script>
import Menu from './Menu'

export default {
  name: "Navigation",
  components: {Menu},
  created() {
    if (!this.mobile && this.$route.name === 'dashboard') this.navShow = true;
  },
  mounted() {
    this.$watch('navShow', (open) => {
      // main.js replaces body.className when applying the locale.
      document.documentElement.toggleAttribute('data-title-menu-open', Boolean(open));
    }, { immediate: true });
  },
  beforeDestroy() {
    document.documentElement.removeAttribute('data-title-menu-open');
  },
  computed: {
    mobile() {
      return this.$vuetify.breakpoint.smAndDown;
    },
    navShow: {
      get() { return this.$store.getters['menu/isShow']; },
      set(value) { this.$store.dispatch('menu/isShow', value); }
    }
  },
  watch: {
    mobile() { this.navShow = false; }
  }
}
</script>

<style>
/* Goftino is injected outside the Vue app and may load after the menu opens. */
html[data-title-menu-open] #goftino_w {
  display: none !important;
}

/* Keep the launcher hidden while Vuetify shows either menu. */
body:has(.v-bottom-sheet.v-dialog--active .mobile-menu) #goftino_w,
body:has(.title-ribbon-drawer.v-navigation-drawer--open) #goftino_w {
  display: none !important;
}

.v-overlay__scrim {
  position: fixed;
  top: 0;
  left: 0;

}
</style>