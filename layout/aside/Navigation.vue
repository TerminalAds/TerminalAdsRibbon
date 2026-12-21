<template>
  <div>
    <v-bottom-sheet v-if="mobile" v-model="navShow" eager inset :retain-focus="false">
      <Menu mobile :visible="navShow" />
    </v-bottom-sheet>
    <v-navigation-drawer v-else v-model="navShow" app right style="z-index: 999">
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
.v-overlay__scrim {
  position: fixed;
  top: 0;
  left: 0;

}
</style>