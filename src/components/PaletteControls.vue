<template>
  <div class="controls-container">
    <div class="card p-4 mb-4 shadow-sm controls-card">
      <div class="input-group mb-3">
        <input
          v-model="keyword"
          @keyup.enter="generatePalette"
          type="text"
          class="form-control form-control-lg color-input"
          placeholder="Enter a keyword or color (e.g. ocean, #3498db, blue)"
        />
        <button @click="generatePalette" class="btn btn-success btn-lg generate-btn">
          <i class="fa-solid fa-wand-magic-sparkles"></i> Generate
        </button>
        <button @click="randomizePalette" class="btn btn-primary btn-lg randomize-btn">
          <i class="fa-solid fa-shuffle"></i> Randomize
        </button>
      </div>
    </div>
  </div>
</template>

<script>
  import { ref } from 'vue'

  export default {
    name: 'PaletteControls',
    emits: ['generate-palette', 'randomize-palette'],
    setup(_, { emit }) {
      const keyword = ref('')

      const generatePalette = () => {
        emit('generate-palette', keyword.value.trim())
      }

      const randomizePalette = () => {
        emit('randomize-palette')
      }

      return {
        keyword,
        generatePalette,
        randomizePalette,
      }
    },
  }
</script>

<style lang="scss" scoped>
  .controls-container {
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
  }

  .controls-card {
    @include glass-card;
    background: rgba(255, 255, 255, 0.08) !important;
  }

  .color-input {
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.25) !important;
    color: $text-light !important;
    font-size: 1rem;
    transition: $transition;

    &::placeholder {
      color: $text-muted;
      font-style: italic;
    }

    &:focus {
      border-color: #00bfff !important;
      background: rgba(255, 255, 255, 0.18) !important;
      box-shadow: 0 0 10px rgba(0, 191, 255, 0.4) !important;
      color: $text-light !important;
    }
  }

  .generate-btn,
  .randomize-btn {
    @include button-style($primary-gradient);
    border: none !important;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 191, 255, 0.3);
    }
  }

  .randomize-btn {
    background: linear-gradient(90deg, #667eea, #764ba2) !important;

    &:hover {
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }
  }

  @media (max-width: 768px) {
    .input-group {
      flex-direction: column;
      gap: 10px;

      .color-input {
        border-radius: $radius !important;
      }

      .generate-btn,
      .randomize-btn {
        border-radius: $radius !important;
        width: 100%;
      }
    }
  }
</style>