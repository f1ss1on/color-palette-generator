<template>
  <div class="color-card" :style="{ backgroundColor: color, color: textColor }" @click="copyColor">
    <div class="color-info">
      <span class="color-value">{{ color }}</span>
      <button class="copy-btn" @click.stop="copyColor">
        <i class="fa-regular fa-copy"></i>
      </button>
    </div>
  </div>
</template>

<script>
  import { computed } from 'vue'
  import { getContrastColor, copyToClipboard } from '@/utils/colorUtils'

  export default {
    name: 'ColorCard',
    props: {
      color: {
        type: String,
        required: true,
      },
    },
    setup(props) {
      const textColor = computed(() => getContrastColor(props.color))

      const copyColor = () => {
        copyToClipboard(props.color)
      }

      return {
        textColor,
        copyColor,
      }
    },
  }
</script>

<style lang="scss" scoped>
  .color-card {
    position: relative;
    height: 130px;
    border-radius: 0.9rem;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 10px;

    &:hover {
      transform: translateY(-6px) scale(1.03);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);

      .copy-btn {
        opacity: 1;
      }
    }

    .color-info {
      display: flex;
      align-items: center;
      gap: 8px;
      background: rgba(0, 0, 0, 0.5);
      padding: 4px 10px;
      border-radius: 8px;
      backdrop-filter: blur(5px);
    }

    .color-value {
      font-size: 0.85rem;
      font-weight: 500;
      letter-spacing: 0.3px;
      color: #fff;
    }

    .copy-btn {
      background: none;
      border: none;
      color: #fff;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 0.2s ease;
      padding: 2px;
      font-size: 0.8rem;

      &:hover {
        opacity: 1;
      }
    }
  }

  @media (max-width: 600px) {
    .color-card {
      height: 100px;
    }
  }
</style>