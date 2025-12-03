import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { router } from './router.config'

import ToastPlugin from "vue-toast-notification";
import "vue-toast-notification/dist/theme-bootstrap.css";

import { definePreset } from '@primeuix/themes';
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";

export const MyPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: "{indigo.50}",
      100: "{indigo.100}",
      200: "{indigo.200}",
      300: "{indigo.300}",
      400: "{indigo.400}",
      500: "{indigo.500}", // maps to #5d87ff or #0074ba for aqua
      600: "{indigo.600}",
      700: "{indigo.700}",
      800: "{indigo.800}",
      900: "{indigo.900}",
      950: "{indigo.950}",
    },
    secondary: {
      500: "{bs-secondary}", // #49beff or #47d7bc (aqua)
    },
    success: {
      500: "{bs-success}", // #13deb9
    },
    info: {
      500: "{bs-info}", // #539bff
    },
    warning: {
      500: "{bs-warning}", // #ffae1f
    },
    danger: {
      500: "{bs-danger}", // #fa896b
    },
    gray: {
      100: "{bs-gray-100}", // light gray bg
      200: "{bs-gray-200}",
      300: "{bs-gray-300}",
      400: "{bs-gray-400}",
      500: "{bs-gray-500}", // muted text
      600: "{bs-gray-600}", // dark background
      700: "{bs-gray-700}",
      800: "{bs-gray-800}",
      900: "{bs-gray-900}",
    },
  },
  colors: {
    background: "{bs-body-bg}", // #fff or #2a3447
    surface: "{bs-secondary-bg}", // #eaeff4 or #343a40
    text: "{bs-body-color}", // #5a6a85 or #7c8fac
    border: "{bs-border-color}", // #ebf1f6 or #333f55
    focus: "{bs-focus-ring-color}", // rgba(...)
  },
  font: {
    family: "{bs-font-sans-serif}", // "Plus Jakarta Sans"
    size: "{bs-body-font-size}", // 0.875rem
    lineHeight: "{bs-body-line-height}",
  },
  radius: {
    sm: "{bs-border-radius-sm}",
    md: "{bs-border-radius}",
    lg: "{bs-border-radius-lg}",
    xl: "{bs-border-radius-xl}",
  },
  shadow: {
    sm: "{bs-box-shadow-sm}",
    md: "{bs-box-shadow}",
    lg: "{bs-box-shadow-lg}",
  },
  components: {
    select: {
      // Override dropdown trigger styling
      panel: {
        background: "rgba(var(--background), 0.7)",
        backdropFilter: "blur(8px)",
        "--select-panel-border": "1px solid var(--bs-border-color)",
      },
      dropdown: {
        // Extra styling not directly exposed? use CSS variable:
        "--select-trigger-bg": "rgba(var(--background), 0.6)",
        "--select-trigger-border": "1px solid var(--bs-border-color)",
        "--select-trigger-padding": "0.5rem 0.75rem",
      },
      option: {
        hoverBackground: "rgba(var(--bs-primary-rgb), 0.15)",
        hoverColor: "var(--bs-primary)",
      },
    },
    selectbutton: {
      root: {
        background: "var(--bs-secondary-bg)",
        border: "1px solid var(--bs-border-color)",
        color: "var(--bs-body-color)",
      },
      button: {
        background: "var(--bs-secondary-bg)",
        color: "var(--bs-body-color)",
        border: "1px solid var(--bs-border-color)",
        "&:hover": {
          background: "rgba(var(--bs-primary-rgb), 0.15)",
          color: "var(--bs-primary)",
        },
        "&.p-highlight": {
          background: "var(--bs-primary)",
          color: "white",
        },
      },
    },
  },
});


createApp(App)

.use(router)
.use(ToastPlugin)
.use(PrimeVue, {
  theme: {
    preset: MyPreset,
  },
})

.mount('#app')
