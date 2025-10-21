<template>
  <div v-if="palette.length" class="palette-preview mb-4">
    <h3 class="section-title">
      <i class="fa-solid fa-eye"></i> Preview UI
    </h3>
    <div class="preview-card" :style="previewStyles">
      <h4>Card Title</h4>
      <p>This is a sample UI preview using your palette.</p>
      <button class="preview-button" :style="buttonStyles">
        <i class="fa-solid fa-bolt"></i> Action
      </button>
    </div>
    <button class="export-btn" @click="exportPalette">
      <i class="fa-solid fa-file-export"></i> Export JSON
    </button>
  </div>
</template>

<script>
  import { computed } from 'vue'
  import { downloadJSON } from '@/utils/colorUtils'

  export default {
    name: 'PalettePreview',
    props: {
      palette: {
        type: Array,
        required: true,
      },
    },
    setup(props) {
      const previewStyles = computed(() => ({
        background: props.palette[0] || '#ffffff',
        color: props.palette[2] || '#000000',
      }))

      const buttonStyles = computed(() => ({
        background: props.palette[1] || '#007bff',
        color: props.palette[3] || '#ffffff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '4px',
        cursor: 'pointer',
      }))

      const exportPalette = () => {
        const paletteData = {
          palette: props.palette,
          timestamp: new Date().toISOString(),
          colors: props.palette.map((color, index) => ({
            index: index + 1,
            hex: color,
            name: `Color ${index + 1}`,
          })),
        }
        downloadJSON(paletteData, 'color-palette.json')
      }

      return {
        previewStyles,
        buttonStyles,
        exportPalette,
      }
    },
  }
</script>

<style lang="scss" scoped>
  .palette-preview {
    max-width: 800px;
    margin: 0 auto;
  }

  .section-title {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    background: $primary-gradient;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .preview-card {
    @include glass-card;
    padding: 2rem;
    margin-bottom: 1rem;
    text-align: left;

    h4 {
      margin-bottom: 1rem;
      font-size: 1.3rem;
    }

    p {
      margin-bottom: 1.5rem;
      line-height: 1.6;
    }

    .preview-button {
      transition: all 0.2s ease;

      &:hover {
        transform: translateY(-1px);
        opacity: 0.9;
      }
    }
  }

  .export-btn {
    @include button-style(linear-gradient(90deg, #28a745, #20c997));
    border: none;
    font-size: 0.9rem;

    &:hover {
      box-shadow: 0 4px 12px rgba(40, 167, 69, 0.3);
    }
  }
</style>