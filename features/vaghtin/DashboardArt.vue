<template>
  <svg
    class="dashboard-art"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 240 150"
    width="240"
    height="150"
    aria-hidden="true"
    focusable="false"
  >
    <g v-if="kind === 'companies'">
      <ellipse cx="120" cy="132" rx="91" ry="8" fill="#008e89" opacity=".09" />
      <circle cx="44" cy="38" r="6" fill="#008e89" opacity=".13" />
      <circle cx="196" cy="54" r="9" fill="#008e89" opacity=".12" />
      <path d="M48 121V54l60-24v91" fill="#b3e3dd" />
      <rect x="98" y="43" width="77" height="78" rx="7" fill="white" />
      <path
        class="building-lights"
        d="M114 60h12m17 0h12m-41 18h12m17 0h12m-41 18h12m17 0h12M63 66h14m-14 18h14m-14 18h14"
        stroke="#008e89"
        stroke-width="6"
      />
      <path d="M128 121v-15h17v15" fill="#008e89" />
      <path d="M185 121V94" stroke="#008e89" stroke-width="4" />
      <circle cx="185" cy="86" r="15" fill="#71c9b5" />
    </g>
    <g v-else-if="kind === 'employees'">
      <ellipse cx="120" cy="132" rx="91" ry="8" fill="#6469bd" opacity=".09" />
      <circle cx="44" cy="38" r="6" fill="#6469bd" opacity=".13" />
      <circle cx="196" cy="54" r="9" fill="#6469bd" opacity=".12" />
      <rect x="59" y="32" width="123" height="91" rx="10" fill="white" />
      <rect x="98" y="26" width="46" height="13" rx="6" fill="#9498dc" />
      <circle cx="120" cy="66" r="17" fill="#b9bdeb" />
      <path d="M90 113V103a30 30 0 0 1 60 0v10" fill="#6469bd" />
      <circle cx="62" cy="80" r="13" fill="#d0d3f0" />
      <path d="M39 119v-13a23 23 0 0 1 40 0v13" fill="#9498dc" />
      <circle cx="179" cy="80" r="13" fill="#d0d3f0" />
      <path d="M162 119v-13a23 23 0 0 1 40 0v13" fill="#9498dc" />
      <path
        class="staff-check draw-check"
        d="M54 105l6 6 12-14"
        fill="none"
        stroke="white"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        class="staff-check draw-check"
        d="M112 105l6 6 12-14"
        fill="none"
        stroke="white"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        class="staff-check draw-check"
        d="M174 105l6 6 12-14"
        fill="none"
        stroke="white"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <g v-else-if="kind === 'devices'">
      <ellipse cx="120" cy="132" rx="91" ry="8" fill="#2672ab" opacity=".09" />
      <circle cx="44" cy="38" r="6" fill="#2672ab" opacity=".13" />
      <circle cx="196" cy="54" r="9" fill="#2672ab" opacity=".12" />
      <rect x="46" y="34" width="126" height="81" rx="9" fill="#2672ab" />
      <rect x="53" y="42" width="112" height="61" rx="4" fill="white" />
      <path
        d="M95 115v10m-17 1h48"
        stroke="#2672ab"
        stroke-width="6"
        stroke-linecap="round"
      />
      <rect
        x="150"
        y="70"
        width="39"
        height="61"
        rx="7"
        fill="#91bfe2"
        stroke="#2672ab"
        stroke-width="3"
      />
      <path
        d="M162 79h15m-11 43h7"
        stroke="white"
        stroke-width="3"
        stroke-linecap="round"
      />
      <circle cx="106" cy="73" r="18" fill="#e5f2fa" />
      <path
        class="draw-check"
        d="M94 73l8 8 17-18"
        fill="none"
        stroke="#2672ab"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <g v-else-if="kind === 'attendances'">
      <ellipse cx="120" cy="132" rx="91" ry="8" fill="#b67b31" opacity=".09" />
      <circle cx="44" cy="38" r="6" fill="#b67b31" opacity=".13" />
      <circle cx="196" cy="54" r="9" fill="#b67b31" opacity=".12" />
      <rect x="52" y="37" width="111" height="88" rx="10" fill="white" />
      <path
        d="M52 60V47a10 10 0 0 1 10-10h91a10 10 0 0 1 10 10v13"
        fill="#e8b465"
      />
      <path
        d="M79 29v19m57-19v19"
        stroke="#b67b31"
        stroke-width="6"
        stroke-linecap="round"
      />
      <path
        d="M71 77h9m14 0h9m14 0h9M71 94h9m14 0h9m-32 17h9"
        stroke="#efd6b0"
        stroke-width="7"
      />
      <circle
        cx="161"
        cy="104"
        r="29"
        fill="#fff8ed"
        stroke="#b67b31"
        stroke-width="5"
      />
      <path
        class="clock-hands"
        d="M161 87v18l11 7"
        fill="none"
        stroke="#b67b31"
        stroke-width="4"
        stroke-linecap="round"
      />
    </g>
    <!-- <g v-else-if="kind==='passkey'"><ellipse cx="120" cy="132" rx="91" ry="8" fill="#7951b1" opacity=".09"/><circle cx="44" cy="38" r="6" fill="#7951b1" opacity=".13"/><circle cx="196" cy="54" r="9" fill="#7951b1" opacity=".12"/><rect x="68" y="22" width="65" height="110" rx="12" fill="#7951b1"/><rect x="74" y="30" width="53" height="94" rx="8" fill="white"/><path d="M90 36h21m-15 81h11" stroke="#baa3da" stroke-width="4" stroke-linecap="round"/><path d="M153 53l36 13v26c0 18-18 31-36 39-18-8-36-21-36-39V66z" fill="#d8c8ee" stroke="#7951b1" stroke-width="3"/><g class="shield-key"><circle cx="151" cy="84" r="9" fill="none" stroke="#7951b1" stroke-width="5"/><path d="M151 94v15m0-6h9" stroke="#7951b1" stroke-width="5" stroke-linecap="round"/></g><path class="draw-check" d="M85 75l8 8 14-17" fill="none" stroke="#baa3da" stroke-width="4" stroke-linecap="round"/></g> -->
  </svg>
</template>
<script>
export default {
  name: "DashboardArt",
  props: { kind: { type: String, required: true } },
};
</script>
<style scoped>
.dashboard-art {
  display: block;
  width: 100%;
  max-width: 240px;
  height: 80px;
}
.widget:hover .draw-check,
.widget:focus-visible .draw-check {
  stroke-dasharray: 50;
  animation: draw-check 1.1s ease both;
}
.widget:hover .clock-hands,
.widget:focus-visible .clock-hands {
  transform-origin: 161px 104px;
  animation: clock-turn 3s linear infinite;
}
.widget:hover .building-lights,
.widget:focus-visible .building-lights {
  animation: building-lights 1.6s ease-in-out infinite;
}
.widget:hover .shield-key,
.widget:focus-visible .shield-key {
  animation: shield-key 1s ease both;
}
.staff-check {
  opacity: 0;
}
.widget:hover .staff-check,
.widget:focus-visible .staff-check {
  opacity: 1;
}
.staff-check:nth-last-child(2) {
  animation-delay: 0.15s !important;
}
.staff-check:last-child {
  animation-delay: 0.3s !important;
}
@keyframes draw-check {
  from {
    stroke-dashoffset: 50;
  }
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes clock-turn {
  to {
    transform: rotate(360deg);
  }
}
@keyframes building-lights {
  0%,
  100% {
    stroke: #008e89;
    opacity: 1;
  }
  50% {
    stroke: #ffd064;
    opacity: 0.45;
  }
}
@keyframes shield-key {
  from {
    transform: translate(-35px, -16px) scale(0.85);
    opacity: 0;
  }
  to {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
}
@media (max-width: 1199px) {
  .dashboard-art {
    height: 76px;
  }
}
@media (max-width: 540px) {
  .dashboard-art {
    height: 64px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .widget:hover .dashboard-art *,
  .widget:focus-visible .dashboard-art * {
    animation: none !important;
  }
}
</style>
