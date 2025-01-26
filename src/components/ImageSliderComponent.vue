<template>
  <div style="display: flex; flex-direction: column; flex: 1 0 auto">
    <Carousel id="gallery-slider" v-bind="galleryConfig" v-model="currentSlide">
      <Slide v-for="(image, idx) in images" :key="idx">
        <div :style="{ width: galleryWidth ? galleryWidth : '40%' }">
          <v-img
            :src="image.documentUrl"
            lazy-src="@/assets/placeholder.png"
            height="350"
            class="carousel__item"
            :style="{ 'min-height': galleryHeight + 'px', cursor: 'pointer' }"
            @click="selectImage"
          >
          </v-img>
        </div>
      </Slide>
    </Carousel>

    <Carousel
      class="mt-5"
      id="thumbnails-slider"
      v-bind="thumbnailsConfig"
      v-model="currentSlide"
    >
      <Slide
        v-for="(image, idx) in images"
        :key="idx"
        :style="{ height: thumbnailHeight + 10 + 'px' }"
      >
        <v-img
          class="carousel__item"
          :style="{ 'min-height': thumbnailHeight + 'px' }"
          :src="image.documentUrl"
          lazy-src="@/assets/placeholder.png"
          cover
          @click="slideTo(idx)"
        >
          {{ idx + 1 }}
        </v-img>
      </Slide>

      <template #addons>
        <Navigation />
        <Pagination />
      </template>
    </Carousel>
    <!-- <div v-for="item in images" :key="item.documentId">
      {{ item.documentId }}
    </div> -->
  </div>
</template>

<script>
import "vue3-carousel/dist/carousel.css";
import { Carousel, Slide, Navigation, Pagination } from "vue3-carousel";

export default {
  data() {
    return {
      thumbnailsConfig: {
        itemsToShow: 7,
        // autoplay: 5000,
        wrapAround: true,
        // itemsToScroll: 2,
        pauseAutoplayOnHover: true,
        // gap: 10,
        mouseDrag: false,
        touchDrag: false,
        // snapAlign: 'start'
      },
      galleryConfig: {
        itemsToShow: 1,
        mouseDrag: false,
        touchDrag: false,
        wrapAround: true,
      },
      currentSlide: 0,
    };
  },
  components: {
    Carousel,
    Slide,
    Navigation,
    Pagination,
  },
  emits: ["current-slide-emitted"],
  props: {
    galleryHeight: Number,
    thumbnailHeight: Number,
    galleryWidth: String,
    images: Array,
  },
  methods: {
    slideTo(nextSlide) {
      this.currentSlide = nextSlide;
    },
    selectImage() {
      this.$emit("current-slide-emitted", this.currentSlide);
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/styles/common-scss-variables.scss";
#gallery-slider {
  margin-top: 10px;
  .carousel__item {
    border-radius: 10px;
  }
}
#thumbnails-slider {
  margin-top: 10px;
  .carousel__item {
    width: 100%;
    border-radius: 10px;
  }

  .carousel__slide--active {
    border: 5px solid $carousel-active-border-color;
    border-radius: 15px;
  }
}
#gallery-slider,
#thumbnails-slider {
  .carousel__slide {
    padding: 5;
  }

  .carousel__viewport {
    perspective: 2000px;
  }

  .carousel__track {
    transform-style: preserve-3d;
  }

  .carousel__slide--sliding {
    transition: 0.5s;
  }

  .carousel__slide {
    opacity: 0.9;
    transform: rotateY(-20deg) scale(0.8);
  }

  .carousel__slide--active ~ .carousel__slide {
    transform: rotateY(20deg) scale(0.8);
  }

  .carousel__slide--prev {
    opacity: 1;
    transform: rotateY(-10deg) scale(0.85);
  }

  .carousel__slide.carousel__slide--next {
    opacity: 1;
    transform: rotateY(10deg) scale(0.85);
  }

  .carousel__slide--active {
    opacity: 1;
    transform: rotateY(0) scale(1);
  }
  .carousel__pagination-button::after {
    border-radius: 50%;
    width: 10px;
    height: 10px;
  }

  .carousel__pagination-button:hover::after {
    background-color: $main-txt-color;
  }
  .carousel__pagination-button--active::after {
    background-color: $main-txt-color;
    border-radius: 50%;
    width: 15px;
    height: 15px;
  }

  .carousel__pagination {
    align-items: center;
  }

  .carousel__icon {
    fill: $main-txt-color;
    // background-color: #696d7625;
  }

  //   .carousel__prev .carousel__icon {
  //     border-top-left-radius: 50%;
  //     border-bottom-left-radius: 50%;
  //   }

  //   .carousel__next .carousel__icon {
  //     border-top-right-radius: 50%;
  //     border-bottom-right-radius: 50%;
  //   }
}
</style>