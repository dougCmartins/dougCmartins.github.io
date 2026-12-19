<template>
  <dialog
    ref="dialog"
    class="welcome-dialog"
    aria-labelledby="welcome-title"
    aria-describedby="welcome-description"
    @close="closeWelcome"
    @click="closeOnBackdrop"
  >
    <!-- Same language as the site: hexagons, green glow and grid -->
    <div class="welcome-dialog__art bg-grid" aria-hidden="true">
      <svg class="welcome-dialog__hex" viewBox="0 0 84 84">
        <polygon points="42,4 75,23 75,61 42,80 9,61 9,23" />
        <polygon points="42,22 59,32 59,52 42,62 25,52 25,32" />
      </svg>
      <span v-for="flake in 5" :key="flake" :class="`welcome-dialog__flake welcome-dialog__flake--${flake}`" />
    </div>
    <div class="welcome-dialog__top">
      <span class="welcome-dialog__kicker"><span class="welcome-dialog__dot" aria-hidden="true" /> {{ copy.visitor.windowTitle }}</span>
      <button type="button" class="welcome-dialog__close" :aria-label="copy.visitor.close" @click="dialog?.close()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
    <div class="welcome-dialog__body">
      <p class="welcome-dialog__label">{{ copy.visitor.greeting }}</p>
      <h2 id="welcome-title" class="welcome-dialog__title">
        {{ copy.visitor.title }}<span class="text-primary">.</span>
      </h2>
      <p id="welcome-description" class="welcome-dialog__text">{{ copy.visitor.description }}</p>
    </div>
    <div class="welcome-dialog__footer">
      <span class="welcome-dialog__status">{{ copy.visitor.status }}</span>
      <button type="button" class="welcome-dialog__action" @click="dialog?.close()">
        {{ copy.visitor.action }}
        <span aria-hidden="true">→</span>
      </button>
    </div>
  </dialog>
</template>

<script setup lang="ts">
const { copy } = usePortfolioLocale()
const { closeWelcome } = useVisitor()
const dialog = ref<HTMLDialogElement | null>(null)

function closeOnBackdrop(event: MouseEvent) {
  if (event.target === dialog.value) {
    dialog.value?.close()
  }
}

const AUTO_CLOSE_MS = 8000
let autoClose: ReturnType<typeof setTimeout> | undefined

// Non-modal corner card: the home stays visible behind it and it leaves on its own
onMounted(() => {
  dialog.value?.show()
  autoClose = setTimeout(() => dialog.value?.close(), AUTO_CLOSE_MS)
})

onBeforeUnmount(() => clearTimeout(autoClose))
</script>

<style scoped>
.welcome-dialog {
  position: fixed;
  inset: auto 24px 24px auto;
  z-index: 60;
  width: min(380px, calc(100% - 32px));
  max-height: calc(100dvh - 32px);
  margin: 0;
  padding: 0;
  overflow: hidden auto;
  border: 1px solid var(--color-primary-line);
  border-radius: 24px;
  background: linear-gradient(160deg, #1c3a10, var(--color-card) 68%);
  color: var(--color-text);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.65), 0 0 60px rgba(98, 186, 27, 0.12);
  animation: welcome-in 450ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.welcome-dialog__art,
.welcome-dialog__status {
  display: none;
}

.welcome-dialog__art {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(circle at 85% 20%, #000, transparent 70%);
  mask-image: radial-gradient(circle at 85% 20%, #000, transparent 70%);
}

.welcome-dialog__hex {
  position: absolute;
  top: -30px;
  right: -30px;
  width: 220px;
  height: 220px;
  fill: none;
  stroke: var(--color-primary-border);
  stroke-width: 1;
  opacity: 0.55;
  animation: welcome-spin 40s linear infinite;
}

.welcome-dialog__flake {
  position: absolute;
  top: 0;
  width: 14px;
  height: 12px;
  background: linear-gradient(120deg, #4b5148, #d9e3d2 45%, #5d6658 60%, #c6d4bd);
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
  opacity: 0.5;
  animation: welcome-fall 9s linear infinite;
}

.welcome-dialog__flake--1 { left: 58%; animation-delay: -1s; }
.welcome-dialog__flake--2 { left: 72%; width: 22px; height: 19px; animation-duration: 12s; animation-delay: -6s; }
.welcome-dialog__flake--3 { left: 86%; width: 9px; height: 8px; animation-delay: -3s; }
.welcome-dialog__flake--4 { left: 64%; width: 11px; height: 10px; animation-duration: 14s; animation-delay: -9s; }
.welcome-dialog__flake--5 { left: 93%; width: 18px; height: 16px; animation-duration: 11s; animation-delay: -4s; }

.welcome-dialog__top,
.welcome-dialog__body,
.welcome-dialog__footer {
  position: relative;
}

.welcome-dialog__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 22px 0 32px;
}

.welcome-dialog__kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
}

.welcome-dialog__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary-border);
  box-shadow: 0 0 10px var(--color-primary-border);
}

.welcome-dialog__close {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid var(--color-line-strong);
  border-radius: 50%;
  background: rgba(8, 8, 8, 0.4);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: color var(--duration-color) ease, border-color var(--duration-color) ease;
}

.welcome-dialog__close svg {
  width: 16px;
  height: 16px;
}

.welcome-dialog__close:hover {
  border-color: var(--color-primary-border);
  color: var(--color-text);
}

.welcome-dialog__body {
  padding: 16px 24px 16px;
}

.welcome-dialog__label {
  margin: 0 0 14px;
  color: var(--color-primary-text);
  font-family: var(--font-mono);
  font-size: 13px;
}

.welcome-dialog__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.045em;
}

.welcome-dialog__text {
  max-width: 380px;
  margin: 10px 0 0;
  color: var(--color-text-body);
  font-size: 15px;
  line-height: 1.6;
}

.welcome-dialog__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding: 4px 24px 20px;
}

.welcome-dialog__status {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
}

/* Same white pill as the Blog call to action in the menu */
.welcome-dialog__action {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  padding: 0 22px;
  border: 0;
  border-radius: 999px;
  background: var(--color-text);
  color: #111111;
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background-color var(--duration-color) ease,
    box-shadow var(--duration-surface) ease;
}

.welcome-dialog__action span {
  transition: transform var(--duration-transform) ease;
}

.welcome-dialog__action:hover {
  background: var(--color-primary-border);
  box-shadow: 0 8px 22px rgba(98, 186, 27, 0.35);
}

.welcome-dialog__action:hover span {
  transform: translateX(3px);
}

@keyframes welcome-in {
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.96);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes welcome-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes welcome-fall {
  from {
    transform: translate3d(0, -20px, 0) rotate(0deg);
  }

  to {
    transform: translate3d(-20px, 420px, 0) rotate(200deg);
  }
}

@media (max-width: 480px) {
  /* On phones the card stays small so the name and photo remain in view */
  .welcome-dialog {
    inset: auto 16px 16px auto;
  }

  .welcome-dialog__top {
    padding: 12px 12px 0 20px;
  }

  .welcome-dialog__label,
  .welcome-dialog__text {
    display: none;
  }

  .welcome-dialog__body {
    padding: 0 20px 8px;
  }

  .welcome-dialog__title {
    font-size: 22px;
  }

  .welcome-dialog__footer {
    padding: 4px 20px 16px;
  }

  .welcome-dialog__action {
    height: 38px;
  }
}
</style>
