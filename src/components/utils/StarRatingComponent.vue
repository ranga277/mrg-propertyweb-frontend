<template>
  <div class="star-rating" :class="{ disabled: disabled }">
    <span
      v-for="(star, index) in stars"
      :key="index"
      class="star"
      :class="{ filled: star.filled, hovered: index < modelValue }"
      @click="disabled ? '' : updateRating(index + 1)"
      @mouseover="disabled ? '' : handleMouseOver(index)"
      @mouseleave="disabled ? '' : handleMouseLeave"
    >
      ★
    </span>
  </div>
</template>

<script lang="js">
export default {
  name: 'StarRatingComponent',
  props: {
    modelValue: {
      type: Number,
      required: true
    },
    maxRating: {
      type: Number,
      default: 6
    },
    disabled : {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue', 'hover'],
  computed: {
    stars() {
      return Array.from({ length: this.maxRating }, (_, index) => ({
        filled: index < this.modelValue
      }));
    }
  },
  methods: {
    updateRating(newRating) {
    this.$emit('update:modelValue', newRating);
    },
    handleMouseOver(index) {
      this.$emit('hover', index + 1);
    },
    handleMouseLeave() {
      this.$emit('hover', null);
    }
  }
};

</script>
<style>
.star-rating {
  display: flex;
  cursor: pointer;
}

.star {
  font-size: 24px;
  color: #ccc;
  transition: color 0.2s;
}

.star.filled,
.star.hovered {
  color: #f39c12;
}

.star-rating:not(.disabled) .star:hover {
  color: #f39c12;
}

/* Disable interactions and override hover when disabled */
.star-rating.disabled {
  pointer-events: none;
  cursor: default;
}

</style>