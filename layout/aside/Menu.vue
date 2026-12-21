<template>
  <v-list v-if="rerender" dark :class="{ 'mobile-list': mobile }">
    <custom-popup
      v-model="openPaymentUrlLink"
      :cons="{ title: 'لینک پرداخت' }"
      hide-overlay
      hide-confirm
      max-width="500"
      transition="dialog-bottom-transition"
    >
      <v-card class="p-5">
        <v-text-field
          dense
          label="شماره کاربر"
          outlined
          class="centered-input"
          v-model="userPhone"
          :rules="[phoneRule]"
        />

        <price-input
          v-model="amount"
          :label="i18n.t('WALLET.Amount')"
          text-center="true"
        />

        <div class="row col justify-content-end mx-auto">
          <v-btn
            @click="sendLink"
            color="green"
            class="mr-auto"
            :loading="loading"
            :disabled="!userPhone && amount === 0"
          >
            <v-icon class="ml-2">mdi-send</v-icon>
            ارسال
          </v-btn>
        </div>
      </v-card>
    </custom-popup>

    <v-sheet v-if="mobile" class="mobile-menu" dir="rtl" dark>
      <header class="mobile-header">
        <img :src="DConfigs.header_logo" alt="" height="32" />
        <strong>منو</strong>
        <v-btn icon aria-label="بستن منو" @click="closeMenu"><v-icon>mdi-close</v-icon></v-btn>
      </header>
      <div class="mobile-body">
        <div class="tile-grid">
          <a class="menu-tile" :href="homeLink()" @click="closeMenu"><v-icon>mdi-home</v-icon>{{ i18n.t('CONTACTS.HOME') }}</a>
          <router-link class="menu-tile" to="/dashboard" @click.native="closeMenu"><v-icon>mdi-view-dashboard</v-icon>{{ i18n.t('dashboard_origin') }}</router-link>
        </div>
        <v-progress-linear v-if="DLoading.menus" class="mt-4" indeterminate color="white" />
        <v-btn v-else-if="!sectionStatus.menus" text @click="getMenus">{{ i18n.t('get_menu_again') }} <v-icon>mdi-reload</v-icon></v-btn>
        <section v-for="group in mobileGroups" v-else :key="group.id" class="menu-section">
          <h3><v-icon v-if="menuIcon(group, '')" small>{{ menuIcon(group) }}</v-icon>{{ group.title }}</h3>
          <div class="tile-grid">
            <router-link v-for="item in group.children" :key="item.id" class="menu-tile"
              :to="'/' + item.slug" @click.native="closeMenu">
              <v-icon>{{ menuIcon(item) }}</v-icon>
              <span>{{ menuTitle(item) }}</span>
            </router-link>
          </div>
        </section>
        <section class="menu-section">
          <h3>سایر امکانات</h3>
          <div class="tile-grid">
            <button type="button" class="menu-tile" :disabled="downloading" @click="downloadDorsandesk"><v-icon>mdi-cloud-download-outline</v-icon>دانلود دورسان‌دسک</button>
            <button v-if="ribbon_can('send_payment_link')" type="button" class="menu-tile" @click="openPaymentUrlLink = true"><v-icon>mdi-hand-coin</v-icon>لینک پرداخت</button>
          </div>
        </section>
      </div>
    </v-sheet>
    <template v-else>
    <v-list-item @click="toggleMobileMenu()">
      <v-list-item-content>
        <div class="text-center">
          <img
            :src="DConfigs.header_logo"
            alt="Logo"
            class="logo-default max-h-40px"
          />
        </div>
      </v-list-item-content>
      <v-list-item-action>
        <span class="btn btn-xs btn-icon btn-light btn-hover-danger">
          <i class="ki ki-close icon-xs text-muted"></i>
        </span>
      </v-list-item-action>
    </v-list-item>

    <v-divider style="background-color: rgba(255, 255, 255, 0.3)" />

    <v-list-item :href="homeLink()" link @click="toggleMobileMenu()">
      <v-list-item-icon>
        <v-icon color="#6cdb72">mdi-home</v-icon>
      </v-list-item-icon>
      <v-list-item-title>{{ i18n.t("CONTACTS.HOME") }}</v-list-item-title>
    </v-list-item>

    <v-list-item link to="/dashboard" @click="toggleMobileMenu()">
      <v-list-item-icon>
        <v-icon color="#6cdb72">widgets</v-icon>
      </v-list-item-icon>
      <v-list-item-title>{{ i18n.t("dashboard_origin") }}</v-list-item-title>
    </v-list-item>

    <div v-if="DLoading.menus" class="group-wrapper">
      <v-list-item v-for="x in 3" :key="x" @click="toggleMobileMenu()">
        <v-list-item-icon>
          <v-icon>mdi-circle-small</v-icon>
        </v-list-item-icon>
        <v-list-item-title>
          <v-skeleton-loader class="mb-n1" type="text" />
        </v-list-item-title>
      </v-list-item>
    </div>

    <div v-else-if="!sectionStatus.menus">
      <v-list-item>
        <v-list-item-action>
          <v-btn class="mx-1" dark text @click="$root.$emit('getMenus')">
            {{ i18n.t("get_menu_again") }}
            <v-icon right>mdi-reload</v-icon>
          </v-btn>
        </v-list-item-action>
      </v-list-item>
    </div>

    <template v-else>
      <template v-for="(item, i) in items">
        <div v-if="!!item" :key="`item-${i}`" class="group-wrapper">
          <v-list-item
            v-if="!item.children"
            :to="`/${item.slug}`"
            link
            @click="toggleMobileMenu()"
          >
            <v-list-item-icon>
              <v-icon>{{ menuIcon(item, 'mdi-circle-small') }}</v-icon>
            </v-list-item-icon>
            <v-list-item-title
              v-text="
                'MENUS.' + item.name !== i18n.t('MENUS.' + item.name)
                  ? i18n.t('MENUS.' + item.name)
                  : item.name
              "
            />
          </v-list-item>

          <v-list-group
            v-else
            v-model="item.selectedItem"
            :value="getActive(item)"
            active-class="active-child"
            color="white"
            no-action
            @click="item.selectedItem = true"
          >
            <template v-slot:activator>
              <v-list-item-icon v-if="menuIcon(item, '')"><v-icon>{{ menuIcon(item) }}</v-icon></v-list-item-icon>
              <v-list-item-title
                >{{
                  "MENUS." + item.name !== i18n.t("MENUS." + item.name)
                    ? i18n.t("MENUS." + item.name)
                    : item.name
                }}
              </v-list-item-title>
            </template>

            <v-list-item
              v-for="(sub, j) in item.children"
              :key="j"
              :to="`/${sub.slug}`"
              color="white"
              link
              style="padding-right: 32px"
              @click="toggleMobileMenu()"
            >
              <v-list-item-icon>
                <v-icon>{{ menuIcon(sub, 'mdi-menu-left') }}</v-icon>
              </v-list-item-icon>
              <v-list-item-title
                v-text="
                  i18n.t('MENUS.' + sub.name) !== 'MENUS.' + sub.name
                    ? i18n.t('MENUS.' + sub.name)
                    : sub.name
                "
              />
            </v-list-item>
          </v-list-group>
        </div>
      </template>
    </template>

    <v-list-item :disabled="downloading" link @click="downloadDorsandesk">
      <v-list-item-icon>
        <v-icon color="#6cdb72">mdi-cloud-download-outline</v-icon>
      </v-list-item-icon>
      <v-list-item-title>دانلود دورسان‌دسک</v-list-item-title>
    </v-list-item>

    <v-list-item
      link
      @click="openPaymentUrlLink = true"
      v-if="ribbon_can('send_payment_link')"
    >
      <v-list-item-icon>
        <v-icon color="#ff5b94">mdi-hand-coin</v-icon>
      </v-list-item-icon>
      <v-list-item-title>لینک پرداخت</v-list-item-title>
    </v-list-item>
    </template>
  </v-list>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import { reformatMenuResponse } from "../../assets/js/MenuFunctions";
import i18n from "../../plugins/EasyModal/i18n";
import CustomPopup from "../../plugins/popup/customPopup.vue";
import priceInput from "../../pages/pickers/priceInput.vue";

export default {
  name: "AsideMenu",
  components: { priceInput, CustomPopup },
  props: {
    visible: Boolean,
    mobile: Boolean,
  },
  data: () => ({
    i18n,
    items: [],
    rerender: true,
    downloading: false,
    loading: false,
    openPaymentUrlLink: false,
    userPhone: undefined,
    amount: 0,
    phoneRule: (v) => {
      if (!v) return "شماره موبایل الزامی است";

      // const pattern = /^09\d{9}$/;
      const pattern = /^\d{8,15}$/;

      return pattern.test(v) || "شماره موبایل معتبر نمی‌باشد";
    },
  }),
  mounted() {
    this.$root.$on("getMenus", this.getMenus);
    this.getMenus();
  },
  beforeDestroy() {
    this.$root.$off('getMenus', this.getMenus);
  },
  computed: {
    mobileGroups() {
      const links = this.items.filter(item => item && !item.children);
      const groups = this.items.filter(item => item && item.children && item.children.length)
        .map(item => ({ ...item, title: this.menuTitle(item) }));
      if (links.length) groups.unshift({ id: 'quick', title: 'دسترسی سریع', children: links });
      return groups;
    },
    ...mapGetters(["layoutConfig", "getClasses"]),
    ...mapGetters("ribbon", ["DLoading", "sectionStatus"]),
  },
  watch: {
    visible(val) {
      if (!val) {
        this.rerender = false;
        this.$nextTick(() => {
          this.rerender = true;
        });
      }
    },
  },
  methods: {
    ...mapActions("ribbon", ["setMenus", "toggleLoading", "setSectionStatus"]),
    closeMenu() {
      this.$store.dispatch('menu/isShow', false);
    },
    menuTitle(item) {
      const key = 'MENUS.' + item.name;
      return i18n.t(key) === key ? item.name : i18n.t(key);
    },
    menuIcon(item, fallback = 'mdi-apps') {
      const image = typeof item.image === 'string' ? item.image.trim() : '';
      if (/^mdi-[a-z0-9-]+$/i.test(image)) return image;
      const icon = typeof item.icon === 'string' ? item.icon.trim() : '';
      if (!icon) return fallback;
      return icon.startsWith('mdi-') || icon.includes('_') || icon.includes(' ') ? icon : 'mdi-' + icon;
    },
    getMenus() {
      this.toggleLoading({ field: "menus", status: true });
      try {
        this.$DashboardAxios
          .get("/api/core/menus", {
            params: {
              sid: this.sid,
            },
          })
          .then(({ data }) => {
            const menus = reformatMenuResponse(data.data);
            this.setMenus(menus);
            this.setSectionStatus({ field: "menus", status: true });
            this.items = menus;
          })
          .catch(({ response }) => {
            this.setSectionStatus({ field: "menus", status: false });
            if (response?.status !== 401) {
              this.$toast.error("خطایی رخ داده است.");
            }
          })
          .finally(() => this.toggleLoading({ field: "menus", status: false }));
      } catch (e) {
        this.setSectionStatus({ field: "menus", status: false });
      }
    },
    homeLink() {
      return this.$coreApi || "/";
    },
    getActive(item) {
      let activate = item.children
        ?.map((a) => a.slug)
        .includes(this.$route.path.substring(1));
      return (item.selectedItem = activate);
    },
    downloadDorsandesk() {
      this.downloading = true;

      const el = document.createElement("a");
      el.href = `${this.$coreApi}/assets/application/DorsanDesk.msi`;
      el.setAttribute("download", "DorsanDesk.msi");
      el.setAttribute("target", "_blank");
      el.click();

      setTimeout(() => {
        this.downloading = false;
      }, 2000);
    },
    sendLink() {
      this.loading = true;

      this.$instanceAxios
        .post(`${this.$robotApi}/user/bazar/payment/link`, {
          amount: this.amount,
          phone: this.userPhone,
        })
        .then(() => {
          this.$toast.info("لینک پرداخت با موفقیت ارسال شد!");
          this.openPaymentUrlLink = false;
          this.userPhone = undefined;
          this.amount = 0;
        })
        .catch(({ response }) => {
          if (response.status === 404) {
            this.$toast.error("کاربر موردنظر پیدا نشد!");
          }
        })
        .finally(() => {
          this.loading = false;
        });
    },
  },
};
</script>

<style scoped>
.v-list.mobile-list { background: transparent; padding: 0; }
.v-sheet.mobile-menu {
  background: linear-gradient(145deg, #064db4, #00796f);
  border-radius: 22px 22px 0 0;
  display: flex;
  flex-direction: column;
  max-height: 85vh;
  max-height: 85dvh;
  overflow: hidden;
}
.mobile-header { display:flex; align-items:center; gap:12px; padding:12px 16px; border-bottom:1px solid #ffffff30; }
.mobile-header strong { flex:1; text-align:right; }
.mobile-body { overflow-y:auto; overscroll-behavior:contain; padding:16px 14px calc(18px + env(safe-area-inset-bottom)); }
.menu-section h3 { display:flex; align-items:center; gap:8px; margin:20px 0 10px; font-size:14px; color:white; }
.menu-section h3::after { content:''; flex:1; height:1px; background:#ffffff40; }
.tile-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:9px; }
@media(min-width: 420px) { .tile-grid { grid-template-columns:repeat(4,minmax(0,1fr)); } }
@media(min-width: 600px) { .tile-grid { grid-template-columns:repeat(5,minmax(0,1fr)); } }
.mobile-menu .menu-tile {
  aspect-ratio:1; width:100%; display:flex; flex-direction:column; align-items:center; justify-content:center;
  gap:7px; padding:5px; background:#ffffff18; border:1px solid #ffffff30; border-radius:15px;
  text-align:center; text-decoration:none; font-size:12px; line-height:1.5; color:white; overflow-wrap:anywhere;
}
.menu-tile .v-icon { color:#a2ffdb; font-size:28px; }
.menu-tile.router-link-exact-active, .menu-tile:active { background:#ffffff38; border-color:#a2ffdb; }
.group-wrapper >>> .active-child {
  background-color: rgba(255, 255, 255, 0.5);
}

.centered-input >>> input {
  text-align: center;
}
</style>
