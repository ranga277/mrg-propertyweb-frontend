class CommonJSMethods {

    // map methods start

    mapBy(list, keyGetter) {
        // list <=== array
        // keyGetter <===  (item) => item.keyPropertyName // keyPropertyName <== grouping property name
        const map = new Map();
        list.forEach((item) => {
            const key = keyGetter(item);
            const collection = map.get(key);
            if (!collection) {
                map.set(key, [item]);
            } else {
                collection.push(item);
            }
        });
        return map;
    }

    generateMap(list) {
        var map = new Map();
        for (let index = 0; index < list.length; index++) {
            const element = list[index];
            map.set(index, element);
        }

        return map;
    }

    getKeyValueFromMap(map, key) {
        return map.get(key);
    }

    deleteKeyValueFromMap(map, key) {
        return map.delete(key);
    }

    seperateKeysValuesFromMap(map) {

        var obj = {
            keys: map.keys(),
            values: map.values()
        };
        return obj;
    }

    hasKeyInMap(map, key) {
        return map.has(key);
    }

    getMapEntries(map) {
        return map.entries();
    }

    compareMaps(map1, map2) {
        var testVal;
        if (map1.size !== map2.size) {
            return false;
        }
        for (var [key, val] of map1) {
            testVal = map2.get(key);
            if (testVal !== val || (testVal === undefined && !map2.has(key))) {
                return false;
            }
        }
        return true;
    }

    // map methods end


    //navigator methods start

    getNavigatorObject() {
        return navigator;
    }

    //navigator methods end


    //cookies methods start

    setCookies(value) {
        // value --> "key1 = value1;key2 = value2;expires = date"
        document.cookie = value;
    }

    deleteCookies() {
        var now = new Date();
        now.setMonth(now.getMonth() + 1);
        document.cookie = "expires=" + now.toUTCString() + ";"
    }

    //cookies methods end

    //Dates methods start

    getCurrentDate(type) {
        const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
        var returnDate = null;
        var current_date = new Date();
        switch (type) {
            case "ISO":
                returnDate = current_date.getFullYear() + "-" + current_date.getMonth() + "-" + current_date.getDate();
                break;

            case "LONG":
                returnDate = current_date.getDate() + " " + months[current_date.getMonth()] + " " + current_date.getFullYear();
                break;

            case "SHORT":
                returnDate = current_date.getDate() + "-" + current_date.getMonth() + "-" + current_date.getFullYear();
                break;

            default:
                break;
        }

        return returnDate;
    }

    getEpochTime(date) {
        // return Date in Milli-Seconds
        return Date.parse(date);
    }

    getDayName(date) {
        const days = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
        ];
        return days[date.getDay()];
    }

    getDayOfYear(date) {
        const firstDay = new Date(date.getFullYear(), 0, 1);
        return Math.ceil((date - firstDay) / 86400000);
    }

    getDaysInMonth(date) {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    }

    getMonthName(date) {
        const months = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
        ];
        return months[date.getMonth()];
    }

    getTimeFromDate(date){
        return date.toTimeString().slice(0, 8);
    }


    //Dates methods end

    //String methods start

    getcharAt(str, index) {
        return str.charAt(index);
    }

    getcharCodeAt(str, index) {
        return str.charCodeAt(index);
    }

    concatTwoStrings(str1, str2) {
        return str1.concat(str2);
    }

    isEndsWith(str, word) {
        return str.endsWith(word);
    }

    convertfromCharCode(unicodeValue) {
        return unicodeValue.fromCharCode();
    }

    isIncludes(mainstr, checkStr) {
        return mainstr.includes(checkStr);
    }

    getFirstIndexOf(str, character) {
        return str.indexOf(character);
    }

    getLastIndexOf(str, character) {
        return str.lastIndexOf(character);
    }

    compareLocaleTwoStrings(str1, str2) {
        return str1.localeCompare(str2);
    }

    sliceString(str, start, end) {
        return str.slice(start, end);
    }

    splitString(str, word) {
        return str.split(word);
    }

    isStartsWith(str, word, start) {
        return str.startsWith(word, start);
    }

    toLowerCase(str) {
        return str.toLowerCase();
    }

    toUpperCase(str) {
        return str.toUpperCase();
    }

    trimString(str) {
        return str.trim();
    }

    reverseString(str) {
        return str.split("").reverse().join("");
    }

    firstLettersOfSentenceCapitalize(sentence) {
        return sentence
            .split(" ")
            .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
            .join(" ");
    }

    isPalindrome(str) {
        return str === str.split("").reverse().join("");
    }

    copyToClipboard(str) {
        navigator.clipboard.writeText(str);
    }

    findVowel(str) {
        return str.match(/[aeiou]/gi);
    }

    replaceText(str, replacebleStr, replaceStr){
        return str.replace(replacebleStr, replaceStr);
    }

    joinStringArray(str){
        return str.join(' ');
    }

    //String methods end

    //Array methods start

    concatTwoArrays(arr1, arr2) {
        return arr1.concat(arr2);
    }

    createNumberArrayByGivenIncrement(length, increment) {
        // increment = 1 --> [1,2,3,4,5,....]
        return Array.from({ length: length }, (_, i) => i + increment);
    }

    createArrayAndFillDefaultValues(length, value) {
        // value = 1 --> [1,1,1,1,1,....]
        return Array(length).fill(value);
    }

    removeElementFromArray(arr, key, value) {
        return arr.filter((e) => e[key] !== value);
    }

    removeDuplicatesFromArray(arr) {
        return Object.values(arr.reduce((a, b) => (a[b] ? a : { ...a, [b]: b }), {}));
    }

    convertArrayToObject(arr) {
        return ({ ...arr });
    }

    intersectionOfTwoArrays(arr1, arr2) {
        const set = new Set(arr1);
        return arr2.filter((x) => set.has(x));
    }

    groupBy(objectArray, property) {
        //return object
        return objectArray.reduce((acc, obj) => {
            const key = obj[property];
            acc[key] ??= [];
            acc[key].push(obj);
            return acc;
        }, {});

        //example


        // const people = [
        //     { name: 'Alice', age: 21 },
        //     { name: 'Max', age: 20 },
        //     { name: 'Jane', age: 20 },
        //   ];

        //const groupedPeople = groupBy(people, 'age')
        // groupedPeople is:
        // {
        //   20: [
        //     { name: 'Max', age: 20 },
        //     { name: 'Jane', age: 20 }
        //   ],
        //   21: [{ name: 'Alice', age: 21 }]
        // }
    }

    filterBy(list, filteringProperty, filteringPropertyValue) {
        const filteredList = list.filter(item => {
            return item[filteringProperty] === filteringPropertyValue;
        });

        return filteredList;
    }

    findBy(list, filteringProperty, filteringPropertyValue) {
        const findedObject = list.find(item => {
            return item[filteringProperty] === filteringPropertyValue;
        });

        return findedObject;
    }

    //Array methods end


    //Number methods start

    isEven(number) {
        return number % 2 === 0;
    }

    isOdd(number) {
        return number % 2 !== 0;
    }

    factorial(number) {
        return (number === 0 ? 1 : number * factorial(number - 1));
    }

    sumOfArrayValues(arr) {
        return arr.reduce((a, b) => a + b, 0);
    }

    medianOfArray(arr) {
        const mid = Math.floor(arr.length / 2),
            nums = [...arr].sort((a, b) => a - b);
        return arr.length % 2 !== 0 ? nums[mid] : (nums[mid - 1] + nums[mid]);
    }

    findLargest(arr) {
        return arr.map((subArr) => Math.max(...subArr));
    }

    findSmallest(arr) {
        return arr.map((subArr) => Math.min(...subArr));
    }

    findAverage(arr) {
        return arr.reduce((a, b) => a + b, 0) / arr.length;
    }

    getModeOfArray(arr) {
        const counts = arr.reduce((a, b) => {
            a[b] = (a[b] || 0) + 1;
            return a;
        }, {});
        const maxCount = Math.max(...Object.values(counts));
        return Object.keys(counts).filter((key) => counts[key] === maxCount);
    }

    getRangeOfArray(arr) {
        return Math.max(...arr) - Math.min(...arr);
    }

    getRandomElementFromArray(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    round(num, decimals) {
        return num.toFixed(decimals);
    }

    //Number methods end


    //Object methods start

    isObjectEmpty(object) {
        return Object.keys(object).length === 0;
    }


    //Object methods end


}
export default new CommonJSMethods();

