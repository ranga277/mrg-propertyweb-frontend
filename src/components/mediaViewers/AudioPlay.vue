<template>
<div class="audio-player">
  <audio ref="audio" @timeupdate="updateProgress" @loadedmetadata="loadMetadata">
    <source :src="audioSrc" type="audio/mp3" />
    Your browser does not support the audio element.
  </audio>

  <div class="controls">
   <button @click="togglePlay">
  {{ isPlaying ? '⏸️' : '▶️' }}
</button>

    <div class="progress-bar" @click="seek($event)">
      <div class="progress" :style="{ width: progress + '%' }"></div>
    </div>

    <span>{{ formatTime(currentTime) }} / {{ formatTime(duration) }}</span>
  </div>
</div>

</template>
<script>
export default {
  data() {
    return {
      isPlaying: false,
      duration: 0,
      currentTime: 0,
      progress: 0,
    //   audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // replace with your URL
    };
  },
    props: {
   
    audioSrc: String,
    
  },
  mounted() {
  console.log('Audio Source:', this.audioSrc);
},
  methods: {
    togglePlay() {
      const audio = this.$refs.audio;
      if (audio.paused) {
        audio.play();
        this.isPlaying = true;
      } else {
        audio.pause();
        this.isPlaying = false;
      }
    },
    updateProgress() {
      const audio = this.$refs.audio;
      this.currentTime = audio.currentTime;
      this.progress = (audio.currentTime / audio.duration) * 100;
    },
    loadMetadata() {
      this.duration = this.$refs.audio.duration;
    },
    formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    },
    seek(event) {
      const bar = event.currentTarget;
      const clickX = event.offsetX;
      const width = bar.clientWidth;
      const ratio = clickX / width;
      const audio = this.$refs.audio;
      audio.currentTime = ratio * audio.duration;
    },
  },
};
</script>
<style scoped>
.audio-player {
  width: 100%;
}

.controls {
  display: flex;
  align-items: center;
  gap: 10px; /* space between elements */
}

button {
  padding: 6px 12px;
}

.progress-bar {
  flex: 1; /* take available width */
  height: 6px;
  background-color: #ccc;
  border-radius: 3px;
  cursor: pointer;
  position: relative;
}

.progress {
  height: 100%;
  background-color: #42b983;
  width: 0%;
  border-radius: 3px;
}

</style>
