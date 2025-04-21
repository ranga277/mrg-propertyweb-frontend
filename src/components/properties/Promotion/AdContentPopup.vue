<template>
  <div>
    <v-btn color="#B12721" @click="copyText">Copy Property Details</v-btn>
    <v-card
      v-for="(value, key) in propertyDetailObj"
      :key="key"
      class="my-0 py-0"
      flat
    >
      <v-card-text
        style="display: flex; flex-direction: row; flex: 1 0 auto"
        class="my-0 py-0"
      >
        <v-col cols="5">{{ formatKey(key) }}</v-col>
        <v-col cols="7">
          <div v-if="Array.isArray(value)">
            <span v-if="value.length == 0">: ---</span>
            <div v-for="(item, index) in value" :key="index" class="mb-2 pl-2">
              <!-- <strong>•</strong> -->
              <span v-if="typeof item === 'object'">
                <pre v-if="item.selected && item.selected === true">
• {{ formatValue(item.name) }}</pre
                >
                <pre v-if="item.distance">
• Name  : {{ formatValue(item.name) }}   Distance  : {{
                    formatValue(item.distance)
                  }}km</pre
                >
              </span>
              <span v-else>{{ item }}</span>
            </div>
          </div>
          <div v-else-if="typeof value === 'object'">
            <span v-if="Object.keys(value).length === 0">: ---</span>
            <div v-for="(val, key) in value" :key="key">
              <pre
                >{{ formatKey(formatValue(key)) }}  : {{
                  formatValue(val)
                }}</pre
              >
            </div>
          </div>
          <div v-else>: {{ value ? value : "---" }}</div>
        </v-col>
      </v-card-text>
    </v-card>
  </div>
</template>
<script>
export default {
  data() {
    return {
      jsonData: {},
    };
  },
  props: {
    propertyDetailObj: Object,
  },
  methods: {
    formatValue(val) {
      if (typeof val === "object") {
        return JSON.stringify(val, null, 2);
      }
      return val;
    },
    convertToReadableText(obj, indent = "") {
      let output = "";

      if (Array.isArray(obj)) {
        obj.forEach((item, index) => {
  if (typeof item === "object" && item !== null) {
    output += `${indent}${index + 1}.\n${this.convertToReadableText(item, indent + "  ")}`;
  } else {
    output += `${indent}${index + 1}. ${item}\n`;
  }
});

        return output;
      }

      for (const key in obj) {
        const value = obj[key];

        if (Array.isArray(value)) {
          if (value.length > 0 && typeof value[0] === "object") {
            if (key === "landmarks" || key === "towns" || key === "busStops" || key === "railwayStations" || key === "metroStations") {
              output += `${indent}${this.formatKey(
                key
              )}:\n${this.convertToReadableText(value, indent + "  ")}`;
              continue;
            }

            // Array of objects — selected only
            const names = value
              .filter((item) => item.selected)
              .map((item) => item.name || JSON.stringify(item))
              .join(", ");
            output += `${indent}${this.formatKey(key)}: ${names}\n`;
          } else {
            // Regular array
            output += `${indent}${this.formatKey(key)}: ${value.join(", ")}\n`;
          }
        } else if (typeof value === "object" && value !== null) {
          output += `${indent}${this.formatKey(
            key
          )}:\n${this.convertToReadableText(value, indent + "  ")}`;
        } else {
          output += `${indent}${this.formatKey(key)}: ${value}\n`;
        }
      }

      return output;
    },

    copyText() {
      const text = this.convertToReadableText(this.propertyDetailObj);
      navigator.clipboard.writeText(text).then(() => {
        //alert("Copied!");
        this.Alert.success("Copied!", true);
      });
    },
    formatKey(key) {
      const result = key.replace(/([A-Z])/g, " $1").toLowerCase();

      return result.charAt(0).toUpperCase() + result.slice(1);
    },
  },
};
</script>
