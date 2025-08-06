import { PropertyTypeEnums } from "@/commons/enums";
class CommonFunctions {
  getReadableDateDigitalTime(timeStamp) {
    var date = new Date(timeStamp * 1000);
    var hours = date.getHours();
    // Minutes part from the timestamp
    var minutes = "0" + date.getMinutes();
    // Seconds part from the timestamp
    var seconds = "0" + date.getSeconds();

    // Will display time in 10:30:23 format
    var formattedDateTime =
      date.toLocaleDateString("en-CA") +
      " " +
      hours +
      ":" +
      minutes.substr(-2) +
      ":" +
      seconds.substr(-2);

    return formattedDateTime;
  }

  getReadableDateTime(timeStamp) {
    try {
      var date = new Date(timeStamp * 1000);
      let hours = date.getHours();

      let minutes = date.getMinutes();
      // Check whether AM or PM
      let newformat = hours >= 12 ? "PM" : "AM";
      // Find current hour in AM-PM Format
      hours = hours % 12;
      // To display "0" as "12"
      hours = hours ? hours : 12;
      minutes = minutes < 10 ? "0" + minutes : minutes;

      // Will display time in 10:30:23 format
      var formattedDateTime =
        date.toLocaleDateString("en-CA") +
        " " +
        hours +
        ":" +
        minutes.toString().substr(-2) +
        " " +
        newformat;

      return formattedDateTime;
    } catch (error) {
      console.log(error);
    }
  }

  getReadableDateOnly(timeStamp) {
    try {
      var date = new Date(timeStamp * 1000);
      var formattedDateTime = date.toLocaleDateString("en-CA");

      return formattedDateTime;
    } catch (error) {
      console.log(error);
    }
  }

  getReadableDate(timeStamp) {
    try {
      var date = new Date(timeStamp * 1000);
      var formattedDateTime = date.toLocaleDateString("en-CA");

      return formattedDateTime;
    } catch (error) {
      console.log(error);
    }
  }

  getReadableTime(timeStamp) {
    var date = new Date(timeStamp * 1000);
    var hours = date.getHours();
    // Minutes part from the timestamp
    var minutes = "0" + date.getMinutes();
    // Seconds part from the timestamp
    // var seconds = "0" + date.getSeconds();

    let newformat = hours >= 12 ? "PM" : "AM";
    // Find current hour in AM-PM Format
    hours = hours % 12;
    // To display "0" as "12"
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? "0" + minutes : minutes;

    // Will display time in 10:30:23 format
    var formattedTime =
      hours + ":" + minutes.toString().substr(-2) + " " + newformat;
    // seconds.substr(-2);

    return formattedTime;
  }
  getOverseasCurrentTime(timeZone) {
    try {
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        // second: "2-digit",
        hour12: true,
      });

      const parts = formatter.formatToParts(new Date());
      const year = parts.find((part) => part.type === "year").value;
      const month = parts.find((part) => part.type === "month").value;
      const day = parts.find((part) => part.type === "day").value;
      const hour = parts.find((part) => part.type === "hour").value;
      const minute = parts.find((part) => part.type === "minute").value;
      // const second = parts.find((part) => part.type === "second").value;
      const period = parts.find((part) => part.type === "dayPeriod").value;

      // Combine into desired format
      return `${year}-${month}-${day} ${hour}:${minute} ${period}`;
    } catch {
      return "---";
    }
  }
  dateToEpochSeconds(dateStr) {
    const eDate = Math.floor(new Date(dateStr).getTime() / 1000);
    return eDate;
  }

  underScoreRemove(word) {
    if (word != "" && typeof word != "undefined") {
      word = word.replaceAll("_", " ");
      return word;
    }
  }

  capitalizeAndFormatProperty(string) {
    return string
      .replace(/(_|-)/g, " ")
      .trim()
      .replace(/\w\S*/g, function (str) {
        return str.charAt(0).toUpperCase() + str.substr(1);
      })
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
      .trim();
  }

  hasPropertyValue(inputArray, searchProperty, searchValue) {
    var available = false;
    for (let index = 0; index < inputArray.length; index++) {
      if (inputArray[index][searchProperty] == searchValue) {
        available = true;
        break;
      } else {
        available = false;
      }
    }
    return available;
  }

  getArrayAsCommaSeperatedString(array, property) {
    var str = "";
    var idx = 1;
    array.forEach((element) => {
      str = str + element[property];
      if (array.length != idx) {
        str = str + " , ";
      }
      idx++;
    });
    return str;
  }

  hasPropertyCheck(inputObj, property) {
    return Object.prototype.hasOwnProperty.call(inputObj, property);
  }

  checkUserPermissions(user, permission) {
    const getUserRoles = user != null ? (user.roles ? user.roles : []) : [];

    let isPermission = false;

    for (let i = 0; i < permission.length; i++) {
      if (getUserRoles.includes(permission[i])) {
        isPermission = true;
        break;
      } else {
        isPermission = false;
      }
    }
    return isPermission;
  }

  getMediaType(file) {
    var returnType = "";
    switch (file.type) {
      case "application/pdf":
        returnType = "pdf";
        break;
      case "image/png":
      case "image/jpg":
      case "image/jpeg":
      case "image/webp":
        returnType = "image";
        break;
      case "video/mp4":
      case "video/mpeg":
      case "video/webm":
      case "video/ogg":
      case "video/x-msvideo": // AVI
      case "video/x-matroska": // MKV
        returnType = "video";
        break;

      default:
        break;
    }
    return returnType;
  }

  getDocumentType(detailObj) {
    var returnType = "";
    if (detailObj && detailObj.propertyClass == PropertyTypeEnums.APARTMENT) {
      switch (detailObj.rentOrSell) {
        case "SELL":
          returnType = PropertyTypeEnums.APARTMENT + "_SELL";
          break;
        case "RENT":
          returnType = PropertyTypeEnums.APARTMENT + "_RENT";
          break;
        case "BOTH":
          returnType = PropertyTypeEnums.APARTMENT + "_BOTH_RENT_SELL";
          break;

        default:
          break;
      }
    } else if (
      detailObj &&
      detailObj.propertyClass == PropertyTypeEnums.HOUSE
    ) {
      switch (detailObj.rentOrSell) {
        case "SELL":
          returnType = PropertyTypeEnums.HOUSE + "_SELL";
          break;
        case "RENT":
          returnType = PropertyTypeEnums.HOUSE + "_RENT";
          break;
        case "BOTH":
          returnType = PropertyTypeEnums.HOUSE + "_BOTH_RENT_SELL";
          break;

        default:
          break;
      }
    } else if (detailObj && detailObj.propertyClass == PropertyTypeEnums.LAND) {
      switch (detailObj.rentOrSell) {
        case "SELL":
          returnType = PropertyTypeEnums.LAND + "_SELL";
          break;
        case "RENT":
          returnType = PropertyTypeEnums.LAND + "_RENT";
          break;
        case "BOTH":
          returnType = PropertyTypeEnums.LAND + "_BOTH_RENT_SELL";
          break;

        default:
          break;
      }
    } else if (
      detailObj &&
      detailObj.propertyClass == PropertyTypeEnums.COMMERCIAL_PROPERTY
    ) {
      switch (detailObj.rentOrSell) {
        case "SELL":
          returnType = PropertyTypeEnums.COMMERCIAL_PROPERTY + "_SELL";
          break;
        case "RENT":
          returnType = PropertyTypeEnums.COMMERCIAL_PROPERTY + "_RENT";
          break;
        case "BOTH":
          returnType =
            PropertyTypeEnums.COMMERCIAL_PROPERTY + "_BOTH_RENT_SELL";
          break;

        default:
          break;
      }
    }
    return returnType;
  }

  isAllowedMediaType(element, documentClass) {
    var returnVal = false;
    switch (documentClass) {
      case "PROPERTY_DOCUMENT":
        switch (element.type) {
          case "image/png":
          case "image/jpg":
          case "image/jpeg":
          case "image/webp":
          case "application/pdf":
            returnVal = true;
            break;

          default:
            break;
        }
        break;
      case "IMAGE_DOCUMENT":
        switch (element.type) {
          case "image/png":
          case "image/jpg":
          case "image/jpeg":
          case "image/webp":
            returnVal = true;
            break;

          default:
            break;
        }
        break;
      case "VIDEO_DOCUMENT":
        switch (element.type) {
          case "video/mp4":
          case "video/mpeg":
          case "video/webm":
          case "video/ogg":
          case "video/x-msvideo": // AVI
          case "video/x-matroska": // MKV
            returnVal = true;
            break;

          default:
            break;
        }
        break;
      case "PROMOTION_DOCUMENT":
        switch (element.type) {
          case "image/png":
          case "image/jpg":
          case "image/jpeg":
          case "image/webp":
          case "application/pdf":
            returnVal = true;
            break;

          default:
            break;
        }
        break;

      default:
        break;
    }

    return returnVal;
  }

  numberWithCommas(x, currenyType = "LKR") {
    if (x) {
      x = parseFloat(x).toFixed(2);
      var pattern = /(-?\d+)(\d{3})/;
      while (pattern.test(x.split(".")[0])) {
        x = x.replace(pattern, "$1,$2");
      }

      return currenyType + ". " + x;
    } else {
      return currenyType + ". " + "0.00";
    }
  }

  getSalutationsList() {
    return ["Mr.", "Ms.", "Mrs.", "Mr. & Mrs.", "Rev.", "Dr.", "Prof."];
  }

  getOtherDataLinks(item) {
    const regex = /(https?:\/\/[^\s]+)/g;
    return item.replace(regex, (url) => {
      return `<a href="${url}" target="_blank">${url}</a>`;
    });
  }
  changeStringApostrophe(requestObj) {
    if ( requestObj.floors && requestObj.floors.length > 0) {

      requestObj.floors = requestObj.floors.map(floor => ({
        ...floor,
        others: typeof floor.others === 'string'
          ? floor.others.replace(/'/g, "\\'")
          : ''
      }));


    }
    //     if (requestObj.data && requestObj.data.promotionItems && requestObj.data.promotionItems.length > 0) {

    //  requestObj.data.promotionItems = requestObj.data.promotionItems.map(promotionItem => ({
    //     ...promotionItem,
    //     name: typeof promotionItem.name === 'string'
    //       ? promotionItem.name.replace(/'/g, "\\'")
    //       : '',
    //       description: typeof promotionItem.description === 'string'
    //       ? promotionItem.description.replace(/'/g, "\\'")
    //       : '',

    //   }));


    // }
    const landmarksAndOtherDetails = ['landmarks', 'towns', 'busStops', 'railwayStations', 'metroStations']

    landmarksAndOtherDetails.forEach(key => {
      if (requestObj[key] && Array.isArray(requestObj[key]) && requestObj[key].length > 0) {
        requestObj[key] = requestObj[key].map(item => ({
          ...item,
          name: typeof item.name === 'string'
            ? item.name.replace(/'/g, "\\'")
            : ''
        }));
      }
    });
  }

}
export default new CommonFunctions();
