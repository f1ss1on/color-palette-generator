<template>
  <div id="app">
    <!-- Development Notice -->
    <div class="alert alert-info dev-notice" role="alert">
      <i class="fa-solid fa-circle-info"></i>
      This is still in development progress. I have it up here for others who may want to mess around
      with it.
    </div>

    <!-- Main Container -->
    <div class="container py-5">
      <!-- Title -->
      <h1 class="main-title text-center mb-4">
        <i class="fa-solid fa-palette"></i> Interactive Color Palette Generator
      </h1>

      <!-- Controls -->
      <PaletteControls @generate-palette="handleGeneratePalette" @randomize-palette="handleRandomize" />

      <!-- Color Palette -->
      <div v-if="palette.length" class="palette-grid mb-4">
        <ColorCard v-for="(color, index) in palette" :key="`color-${index}`" :color="color" />
      </div>

      <!-- Gradients -->
      <div v-if="gradients.length" class="gradients-section mb-4">
        <h3 class="section-title">
          <i class="fa-solid fa-paint-brush"></i> Suggested Gradients
        </h3>
        <div class="gradients-grid">
          <GradientCard
            v-for="(gradient, index) in gradients"
            :key="`gradient-${index}`"
            :gradient="gradient"
          />
        </div>
      </div>

      <!-- Preview -->
      <PalettePreview :palette="palette" />
    </div>
  </div>
</template>

<script>
  import { ref } from 'vue'
  import PaletteControls from '@/components/PaletteControls.vue'
  import ColorCard from '@/components/ColorCard.vue'
  import GradientCard from '@/components/GradientCard.vue'
  import PalettePreview from '@/components/PalettePreview.vue'
  import {
    isColor,
    generateFromColor,
    generateFromKeyword,
    randomHexColor,
  } from '@/utils/colorUtils'

  export default {
    name: 'App',
    components: {
      PaletteControls,
      ColorCard,
      GradientCard,
      PalettePreview,
    },
    setup() {
      const palette = ref([])
      const gradients = ref([])

      const handleGeneratePalette = (keyword) => {
        if (!keyword) return

        const input = keyword.toLowerCase()

        // Generate palette based on input type
        if (isColor(input)) {
          palette.value = generateFromColor(input)
        } else {
          palette.value = generateFromKeyword(input)
        }

        // Generate gradients from palette
        generateGradients()
      }

      const handleRandomize = () => {
        palette.value = Array.from({ length: 5 }, () => randomHexColor())
        generateGradients()
      }

      const generateGradients = () => {
        if (palette.value.length >= 4) {
          gradients.value = [
            `linear-gradient(45deg, ${palette.value[0]}, ${palette.value[1]})`,
            `linear-gradient(90deg, ${palette.value[2]}, ${palette.value[3]})`,
            `linear-gradient(135deg, ${palette.value[0]}, ${palette.value[4] || palette.value[2]})`,
          ]
        }
      }

      return {
        palette,
        gradients,
        handleGeneratePalette,
        handleRandomize,
      }
    },
  }
</script>

<style lang="scss" scoped>
  #app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .dev-notice {
    margin: 0;
    border-radius: 0;
    background: rgba(13, 202, 240, 0.1);
    border: 1px solid rgba(13, 202, 240, 0.2);
    color: #0dcaf0;
  }

  .container {
    flex: 1;
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
  }

  .main-title {
    font-size: 2.5rem;
    background: $primary-gradient;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 2rem;

    i {
      background: $primary-gradient;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }

  .palette-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
    margin: 2rem 0;
    max-width: 800px;
    margin-left: auto;
    margin-right: auto;
  }

  .gradients-section {
    max-width: 800px;
    margin: 2rem auto;
  }

  .section-title {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    background: $primary-gradient;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;

    i {
      background: $primary-gradient;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }

  .gradients-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
  }

  @media (max-width: 768px) {
    .container {
      padding: 1rem;
    }

    .main-title {
      font-size: 1.8rem;
    }

    .palette-grid {
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 0.8rem;
    }

    .gradients-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 480px) {
    .main-title {
      font-size: 1.5rem;
    }

    .palette-grid {
      grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    }
  }
</style>