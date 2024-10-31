import EventBus from "./EventBus";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

class NotificationToast {
  startListenToast() {
    console.log("startListenToast");
    EventBus.on("showToast", this.showToast);
  }

  stopListenToast() {
    console.log("stopListenToast");
    EventBus.off("showToast", this.showToast);
  }

  showToast(toastOptions) {
    console.log("toastOptions", toastOptions);
    if (toastOptions) {
      switch (toastOptions.type) {
        case "loading":
          toast.loading("Please wait...", {
            toastId: toastOptions.toastId || "e",
          });
          break;
        case "update":
          if (toastOptions.toastId) {
            toast.update(toastOptions.toastId, {
              render: toastOptions.message || "Update successfully",
              icon: (
                <svg
                  height="25px"
                  width="25px"
                  version="1.1"
                  id="Capa_1"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 344.963 344.963"
                  xml:space="preserve"
                  fill="#0b2f74"
                  stroke="#0b2f74"
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0" />

                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />

                  <g id="SVGRepo_iconCarrier">
                    {" "}
                    <g>
                      {" "}
                      <path
                        style="fill:#0b2f74;"
                        d="M321.847,86.242l-40.026-23.11l-23.104-40.02h-46.213l-40.026-23.11l-40.026,23.11H86.239 l-23.11,40.026L23.11,86.242v46.213L0,172.481l23.11,40.026v46.213l40.026,23.11l23.11,40.026h46.213l40.02,23.104l40.026-23.11 h46.213l23.11-40.026l40.026-23.11v-46.213l23.11-40.026l-23.11-40.026V86.242H321.847z M156.911,243.075 c-3.216,3.216-7.453,4.779-11.671,4.72c-4.219,0.06-8.455-1.504-11.671-4.72l-50.444-50.444c-6.319-6.319-6.319-16.57,0-22.889 l13.354-13.354c6.319-6.319,16.57-6.319,22.889,0l25.872,25.872l80.344-80.35c6.319-6.319,16.57-6.319,22.889,0l13.354,13.354 c6.319,6.319,6.319,16.57,0,22.889L156.911,243.075z"
                      />{" "}
                    </g>{" "}
                  </g>
                </svg>
              ),
              autoClose: toastOptions.autoClose || 5000,
              type: toastOptions.updateTo || "success",
              isLoading: false,
              hideProgressBar: false,
            });
          }

          break;

        case "error":
          toast.error(toastOptions.message || "Error", {
            autoClose: toastOptions.autoClose || 5000,
            hideProgressBar: false,
          });
          break;

        case "success":
          toast.success(toastOptions.message || "Success", {
            autoClose: toastOptions.autoClose || 5000,
            hideProgressBar: false,
          });
          break;

        case "info":
          toast.info(toastOptions.message || "Info", {
            autoClose: toastOptions.autoClose || 5000,
            hideProgressBar: false,
          });
          break;

        default:
          break;
      }
    }
  }
}

export default NotificationToast;
