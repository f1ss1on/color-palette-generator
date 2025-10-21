<template>
  <div class="gradient-card" :style="{ background: gradient, color: textColor }" @click="copyGradient">
    <div class="gradient-info">
      <p class="gradient-value">{{ gradient }}</p>
      <button class="copy-btn" @click.stop="copyGradient">
        <i class="fa-regular fa-copy"></i>
      </button>
    </div>
  </div>
</template>

<script>
  import { computed } from 'vue'
  import { getContrastColor, copyToClipboard } from '@/utils/colorUtils'

  export default {
    name: 'GradientCard',
    props: {
      gradient: {
        type: String,
        required: true,
      },
    },
    setup(props) {
      const textColor = computed(() => {
        // Extract first color from gradient for contrast calculation
        const firstColor = props.gradient
          .split(',')[0]
          .replace('linear-gradient(45deg,', '')
          .replace('linear-gradient(90deg,', '')
          .trim()
        return getContrastColor(firstColor)
      })

      const copyGradient = () => {
        copyToClipboard(props.gradient)
      }

      return {
        textColor,
        copyGradient,
      }
    },
  }
</script>

<style lang="scss" scoped>
  .gradient-card {
    height: 120px;
    border-radius: 0.9rem;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 15px;
    position: relative;

    &:hover {
      transform: translateY(-4px) scale(1.02);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);

      .copy-btn {
        opacity: 1;
      }
    }

    .gradient-info {
      text-align: center;
      background: rgba(0, 0, 0, 0.6);
      padding: 10px 15px;
      border-radius: 8px;
      backdrop-filter: blur(5px);
      max-width: 100%;
    }

    .gradient-value {
      font-size: 0.75rem;
      font-weight: 500;
      color: #fff;
      margin-bottom: 8px;
      word-break: break-all;
      max-width: 200px;
    }

    .copy-btn {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: #fff;
      cursor: pointer;
      opacity: 0.8;
      transition: opacity 0.2s ease;
      padding: 6px 12px;
      border-radius: 4px;
      font-size: 0.8rem;

      &:hover {
        opacity: 1;
        background: rgba(255, 255, 255, 0.3);
      }
    }
  }
</style>