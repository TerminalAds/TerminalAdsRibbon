<template>
  <section
    class="vaghtin-dashboard"
    :dir="$i18n.locale.startsWith('en') ? 'ltr' : 'rtl'"
    :aria-label="$t('panel.workspaceName')"
  >
    <nav class="widgets" :aria-label="$t('panel.workspaceName')">
      <router-link
        v-for="card in cards"
        :key="card.kind"
        :to="card.path"
        class="widget"
        :class="'widget--' + card.kind"
      >
        <div class="widget-art"><dashboard-art :kind="card.kind" /></div>
        <div class="widget-body">
          <h3>{{ $t("panel." + card.kind) }}</h3>
          <p>{{ $t("panel." + card.description) }}</p>
          <span class="widget-action"
            >{{ $t("panel.openManagement") }}<panel-icon name="details"
          /></span>
        </div>
      </router-link>
    </nav>
  </section>
</template>
<script>
import PanelIcon from "./PanelIcon.vue";
import DashboardArt from "./DashboardArt.vue";
export default {
  components: { PanelIcon, DashboardArt },
  name: "ManagementShortcuts",
  data: () => ({
    cards: [
      { kind: "companies", path: "/company", description: "companyWidget" },
      { kind: "employees", path: "/employee", description: "employeeWidget" },
      { kind: "devices", path: "/device", description: "deviceWidget" },
      {
        kind: "attendances",
        path: "/Attendance",
        description: "attendanceWidget",
      },
      // {kind:'passkey',path:'/passkey',description:'passkeyWidget'}
    ],
  }),
};
</script>
<style scoped>
.vaghtin-dashboard {
  --ink: #243653;
  --accent: #008e89;
  color: var(--ink);
  min-width: 0;
}
.management-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
.management-eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
}
.management-heading h2 {
  font-size: 21px;
  font-weight: 700;
  margin: 6px 0 0;
  line-height: 1.5;
}
.management-heading p {
  font-size: 13px;
  color: #65748a;
  margin: 0;
  line-height: 1.9;
}
.widgets {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}
.widget {
  --tint: #edf8f7;
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: 1px solid #e5ebf1;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
  color: var(--ink);
  text-decoration: none;
  box-shadow: 0 4px 18px rgba(36, 54, 83, 0.04);
  transition: border-color 0.18s, box-shadow 0.18s;
}
.widget--employees {
  --tint: #eff2ff;
  --accent: #5c61b8;
}
.widget--devices {
  --tint: #eef6fd;
  --accent: #2672ab;
}
.widget--attendances {
  --tint: #fff7eb;
  --accent: #976323;
}
.widget--passkey {
  --tint: #f5f0ff;
  --accent: #7951b1;
}
.widget-art {
  display: flex;
  justify-content: center;
  align-items: center;
  background: var(--tint);
  padding: 10px 12px 0;
}
.widget-art img {
  display: block;
  width: 100%;
  max-width: 240px;
  height: 80px;
  object-fit: contain;
}
.widget-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 12px;
}
.widget h3 {
  font-size: 15px;
  font-weight: 700;
  line-height: 1.65;
  margin: 0 0 6px;
  overflow-wrap: anywhere;
}
.widget p {
  font-size: 12px;
  line-height: 1.9;
  color: #65748a;
  margin: 0 0 10px;
  flex: 1;
}
.widget-action {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid #eef1f5;
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
}
.widget-action .panel-icon {
  width: 19px;
  height: 19px;
}
.widget:hover {
  border-color: var(--accent);
  box-shadow: 0 8px 22px rgba(36, 54, 83, 0.09);
  text-decoration: none;
  color: var(--ink);
}
.widget:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}
@media (max-width: 1199px) {
  .widgets {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .widget {
    flex-direction: row;
  }
  .widget-art {
    width: 30%;
    padding: 6px;
    flex-shrink: 0;
  }
  .widget-art img {
    height: 76px;
  }
  .widget-body {
    padding: 12px;
    min-width: 0;
  }
}
@media (max-width: 767px) {
  .widgets {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .widget-art {
    width: 27%;
  }
  .widget h3 {
    font-size: 14px;
  }
  .widget p {
    font-size: 11px;
  }
  .management-heading {
    gap: 6px;
  }
  .management-heading p {
    width: 100%;
    font-size: 12px;
  }
}
@media (max-width: 540px) {
  .widgets {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
  .widget-art {
    width: 76px;
  }
  .widget-art img {
    height: 64px;
  }
  .widget-body {
    padding: 10px 12px;
  }
  .widget p {
    margin: 0;
    font-size: 12px;
  }
  .widget h3 {
    margin-bottom: 3px;
  }
  .widget-action {
    border: 0;
    padding-top: 6px;
    font-size: 11px;
  }
  .management-heading h2 {
    font-size: 19px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .widget {
    transition: none;
  }
}
</style>
