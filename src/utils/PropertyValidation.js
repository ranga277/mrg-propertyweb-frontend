import _ from "lodash";

class PropertyValidation {
  propertyType = null;
  id = null;
  //There can be more depending on the property type

  emptyText = "---";

  constructor(propertyType, id = null) {
    this.propertyType = propertyType;
    this.id = id;
  }

  validateHouse(requestObj, tempRequestObj, validationConfig) {
    const {
      filterCategoryList = (categories) => categories,
      applicationList = [],
      conditionList = [],
      // directionList = [],
          directionList= [
        "North",
        "West",
        "East",
        "South",
        "North East",
        "North West",
        "South East",
        "South West",
      ],
      // solarTypeList = [],
      categoryList = [],
    } = validationConfig;

    const changedData = [];

    console.log(
      "Validating data changes...",
      tempRequestObj.availableAt,
      requestObj.availableAt
    );

    if (
      tempRequestObj.availableAt != 0 &&
      requestObj.availableAt !== 0 &&
      requestObj.availableAt !== tempRequestObj.availableAt
    ) {
      const date = new Date(tempRequestObj.availableAt);
      const tempDate = new Date(requestObj.availableAt);
      changedData.push({
        key: "Available At",
        oldValue: `${date.getDate()}/${date.getMonth() + 1
          }/${date.getFullYear()}`,
        newValue: `${tempDate.getDate()}/${tempDate.getMonth() + 1
          }/${tempDate.getFullYear()}`,
      });
    }

    if (requestObj.sourceType !== tempRequestObj.sourceType) {
      const sourceType = requestObj.sourceType
        ? requestObj.sourceType
        : this.emptyText;
      const tempSourceType = tempRequestObj.sourceType && tempRequestObj.sourceType !== ""
        ? tempRequestObj.sourceType
        : this.emptyText;

      changedData.push({
        key: "SourceType",
        oldValue: tempSourceType,
        newValue: sourceType,
      });
    }

    if (requestObj.sourceType == 'Referral') {
      if (requestObj.sourceData.name !== tempRequestObj.sourceData.name) {
        changedData.push({
          key: "Referral Name & Mobile",
          oldValue: tempRequestObj.sourceData.name
            ? tempRequestObj.sourceData.name
            : this.emptyText,
          newValue: requestObj.sourceData.name,
        });
      }
    }


    if (requestObj.ownership !== tempRequestObj.ownership) {
      changedData.push({
        key: "Seller Status",
        oldValue: tempRequestObj.ownership,
        newValue: requestObj.ownership,
      });

    }
    console.log("requestObj.", JSON.stringify(requestObj));
    console.log("tempRequestObj.", JSON.stringify(tempRequestObj));

    if (requestObj.owners?.trim()) {
      if (!tempRequestObj?.owners?.trim()) {
        changedData.push({
          key: "Owners",
          oldValue: "-----",
          newValue: requestObj.owners.trim(),
        });

      } else if (requestObj.owners.trim() !== tempRequestObj.owners.trim()) {
        changedData.push({
          key: "Owners",
          oldValue: tempRequestObj.owners.trim(),
          newValue: requestObj.owners.trim(),
        });

      }


    }
    if (requestObj.note?.trim()) {
      if (!tempRequestObj?.note?.trim()) {
        changedData.push({
          key: "Note",
          oldValue: "-----",
          newValue: requestObj.note.trim(),
        });

      } else if (requestObj.note.trim() !== tempRequestObj.note.trim()) {
        changedData.push({
          key: "Note",
          oldValue: tempRequestObj.note.trim(),
          newValue: requestObj.note.trim(),
        });

      }


    }



    if (requestObj.exclusive !== tempRequestObj.exclusive) {
      const exclusive = requestObj.exclusive ? "Yes" : "No";
      const tempExclusive = tempRequestObj.exclusive ? "Yes" : "No";

      changedData.push({
        key: "Exclusive Property",
        oldValue: tempExclusive,
        newValue: exclusive,
      });
    }

    if (_.isEqual(requestObj.categories, tempRequestObj.categories) === false) {
      const categoryListData = filterCategoryList(categoryList);

      const categories = requestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      const tempCategories = tempRequestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      changedData.push({
        key: "Property Sub Categories",
        oldValue: tempCategories,
        newValue: categories,
      });
    }

    if (requestObj.recommended !== tempRequestObj.recommended) {
      const recommended = requestObj.recommended ? "Yes" : "No";
      const tempRecommended = tempRequestObj.recommended ? "Yes" : "No";

      changedData.push({
        key: "Recommended",
        oldValue: tempRecommended,
        newValue: recommended,
      });
    }

    if (requestObj.caRequired !== tempRequestObj.caRequired) {
      const caRequired = requestObj.caRequired ? "Yes" : "No";
      const tempcaRequired = tempRequestObj.caRequired ? "Yes" : "No";

      changedData.push({
        key: "Commission Agreement Required",
        oldValue: tempcaRequired,
        newValue: caRequired,
      });
    }

    if (requestObj.locationVerified !== tempRequestObj.locationVerified) {
      const locationVerified = requestObj.locationVerified ? "Yes" : "No";
      const tempLocationVerified = tempRequestObj.locationVerified ? "Yes" : "No";

      changedData.push({
        key: "Location Verified",
        oldValue: tempLocationVerified,
        newValue: locationVerified,
      });
    }
 



    // if (
    //   requestObj.propertyInspectionStatus !==
    //   tempRequestObj.propertyInspectionStatus
    // ) {
    //   const inspectionStatus = requestObj.propertyInspectionStatus
    //     ? requestObj.propertyInspectionStatus
    //     : this.emptyText;
    //   const tempInspectionStatus = tempRequestObj.propertyInspectionStatus
    //     ? tempRequestObj.propertyInspectionStatus
    //     : this.emptyText;

    //   changedData.push({
    //     key: "Property Inspection Status",
    //     oldValue: tempInspectionStatus,
    //     newValue: inspectionStatus,
    //   });
    // }

    if (
      requestObj.propertyGrade !== tempRequestObj.propertyGrade &&
      requestObj.propertyGrade
    ) {
      const propertyGrade = requestObj.propertyGrade
        ? requestObj.propertyGrade
        : this.emptyText;
      const tempPropertyGrade = tempRequestObj.propertyGrade
        ? tempRequestObj.propertyGrade
        : this.emptyText;

      changedData.push({
        key: "Property Grade",
        oldValue: tempPropertyGrade,
        newValue: propertyGrade,
      });
    }

    if (requestObj.addressAssessmentNo !== tempRequestObj.addressAssessmentNo) {
      changedData.push({
        key: "Address Assessment No",
        oldValue: tempRequestObj.addressAssessmentNo
          ? tempRequestObj.addressAssessmentNo
          : this.emptyText,
        newValue: requestObj.addressAssessmentNo,
      });
    }

    if (requestObj.addressStreetName !== tempRequestObj.addressStreetName) {
      changedData.push({
        key: "Address Street",
        oldValue: tempRequestObj.addressStreetName
          ? tempRequestObj.addressStreetName
          : this.emptyText,
        newValue: requestObj.addressStreetName,
      });
    }

    if (requestObj.addressTown !== tempRequestObj.addressTown) {
      changedData.push({
        key: "Address Town",
        oldValue: tempRequestObj.addressTown
          ? tempRequestObj.addressTown
          : this.emptyText,
        newValue: requestObj.addressTown,
      });
    }

    if (requestObj.province !== tempRequestObj.province) {
      changedData.push({
        key: "Province",
        oldValue: tempRequestObj.province,
        newValue: requestObj.province,
      });
    }

    if (requestObj.district !== tempRequestObj.district) {
      changedData.push({
        key: "District",
        oldValue: tempRequestObj.district,
        newValue: requestObj.district,
      });
    }

    if (requestObj.locationCity !== tempRequestObj.locationCity) {
      changedData.push({
        key: "Location City",
        oldValue: tempRequestObj.locationCity,
        newValue: requestObj.locationCity,
      });
    }

    if (requestObj.dsDivision !== tempRequestObj.dsDivision) {
      changedData.push({
        key: "DS Division",
        oldValue: tempRequestObj.dsDivision,
        newValue: requestObj.dsDivision,
      });
    }

    if (_.isEqual(requestObj.floors, tempRequestObj.floors) === false) {
      console.log("Floors changed", requestObj.floors, tempRequestObj.floors);

      const floors = requestObj.floors
        .map((floor) => {
          return `Floor: ${floor.name}, Bedrooms: ${floor.noOfBedRooms}, Attached Bathrooms: ${floor.noOfAttachedBathrooms}, Common Bathrooms: ${floor.noOfCommonBathrooms}, ACs: ${floor.noOfACs} , Other: ${floor.others ? floor.others : ""}`;
        })
        .join(" | ");

      const tempFloors = tempRequestObj.floors
        .map((floor) => {
          return `Floor: ${floor.name}, Bedrooms: ${floor.noOfBedRooms}, Attached Bathrooms: ${floor.noOfAttachedBathrooms}, Common Bathrooms: ${floor.noOfCommonBathrooms}, ACs: ${floor.noOfACs}, Other: ${floor.others ? floor.others : ""}`; 
        })
        .join(" | ");

      changedData.push({
        key: "Floors",
        oldValue: tempFloors,
        newValue: floors,
      });
    }

    if (requestObj.noOfBedrooms !== tempRequestObj.noOfBedrooms) {
      changedData.push({
        key: "Total Bedrooms",
        oldValue: tempRequestObj.noOfBedrooms
          ? tempRequestObj.noOfBedrooms
          : this.emptyText,
        newValue: requestObj.noOfBedrooms,
      });
    }

    if (requestObj.noOfACs !== tempRequestObj.noOfACs) {
      changedData.push({
        key: "Total ACs",
        oldValue: tempRequestObj.noOfACs
          ? tempRequestObj.noOfACs
          : this.emptyText,
        newValue: requestObj.noOfACs,
      });
    }

    if (requestObj.noOfAttachedBathrooms !== tempRequestObj.noOfAttachedBathrooms) {
      changedData.push({
        key: "Total Attached Bathrooms",
        oldValue: tempRequestObj.noOfAttachedBathrooms
          ? tempRequestObj.noOfAttachedBathrooms
          : this.emptyText,
        newValue: requestObj.noOfAttachedBathrooms,
      });
    }

    if (requestObj.noOfCommonBathrooms !== tempRequestObj.noOfCommonBathrooms) {
      changedData.push({
        key: "Total Common Bathrooms",
        oldValue: tempRequestObj.noOfCommonBathrooms
          ? tempRequestObj.noOfCommonBathrooms
          : this.emptyText,
        newValue: requestObj.noOfCommonBathrooms,
      });
    }

    if (requestObj.noOfOtherRooms !== tempRequestObj.noOfOtherRooms) {
      changedData.push({
        key: "Total Other Rooms",
        oldValue: tempRequestObj.noOfOtherRooms
          ? tempRequestObj.noOfOtherRooms
          : this.emptyText,
        newValue: requestObj.noOfOtherRooms,
      });
    }
   
    if (requestObj.noOfFloors !== tempRequestObj.noOfFloors) {
      changedData.push({
        key: "Total No. of Floors",
        oldValue: tempRequestObj.noOfFloors
          ? tempRequestObj.noOfFloors
          : this.emptyText,
        newValue: requestObj.noOfFloors,
      });
    }
    

    if (
      _.isEqual(requestObj.application, tempRequestObj.application) === false
    ) {
      const application =
        requestObj.application.length !== 0
          ? requestObj.application
            .map((app) => {
              return (
                applicationList.find((a) => a.value === app)?.name || app
              );
            })
            .join(",")
          : this.emptyText;

      const tempApplication =
        tempRequestObj.application.length !== 0
          ? tempRequestObj.application
            .map((app) => {
              return (
                applicationList.find((a) => a.value === app)?.name || app
              );
            })
            .join(",")
          : this.emptyText;

      changedData.push({
        key: "Application",
        oldValue: tempApplication,
        newValue: application,
      });
    }

    if (requestObj.landAreaPerch !== tempRequestObj.landAreaPerch) {
      changedData.push({
        key: "Land Area (Perch)",
        oldValue: tempRequestObj.landAreaPerch
          ? tempRequestObj.landAreaPerch
          : this.emptyText,
        newValue: requestObj.landAreaPerch,
      });
    }

    if (requestObj.houseAreaSqft !== tempRequestObj.houseAreaSqft) {
      changedData.push({
        key: "House Area (Sqft)",
        oldValue: tempRequestObj.houseAreaSqft
          ? tempRequestObj.houseAreaSqft
          : this.emptyText,
        newValue: requestObj.houseAreaSqft,
      });
    }

    if (requestObj.condition !== tempRequestObj.condition) {
      const condition =
        conditionList.find((c) => c === requestObj.condition) ||
        this.emptyText;
      const tempCondition =
        conditionList.find((c) => c === tempRequestObj.condition) ||
        this.emptyText;

      changedData.push({
        key: "Condition",
        oldValue: tempCondition,
        newValue: condition,
      });
    }

    if (requestObj.houseDirection !== tempRequestObj.houseDirection) {
      const direction =
        directionList.find((d) => d === requestObj.houseDirection)
           || this.emptyText;
      const tempDirection =
        directionList.find((d) => d === tempRequestObj.houseDirection)
           || this.emptyText;

      changedData.push({
        key: "House Direction",
        oldValue: tempDirection,
        newValue: direction,
      });
    }

    if (requestObj.furniture !== tempRequestObj.furniture) {
      const furniture = requestObj.furniture
        ? requestObj.furniture
        : this.emptyText;
      const tempFurniture = tempRequestObj.furniture
        ? tempRequestObj.furniture
        : this.emptyText;

      changedData.push({
        key: "Furniture",
        oldValue: tempFurniture,
        newValue: furniture,
      });
    }

    if (requestObj.noOfCoveredParkings !== tempRequestObj.noOfCoveredParkings) {
      changedData.push({
        key: "Covered Parking",
        oldValue: tempRequestObj.noOfCoveredParkings
          ? tempRequestObj.noOfCoveredParkings
          : this.emptyText,
        newValue: requestObj.noOfCoveredParkings,
      });
    }

    if (
      requestObj.noOfUnCoveredParkings !== tempRequestObj.noOfUnCoveredParkings
    ) {
      changedData.push({
        key: "Parking Uncovered",
        oldValue: tempRequestObj.noOfUnCoveredParkings
          ? tempRequestObj.noOfUnCoveredParkings
          : this.emptyText,
        newValue: requestObj.noOfUnCoveredParkings,
      });
    }

    if (requestObj.accessRoad !== tempRequestObj.accessRoad) {
      const accessRoad = requestObj.accessRoad
        ? requestObj.accessRoad
        : this.emptyText;
      const tempAccessRoad = tempRequestObj.accessRoad
        ? tempRequestObj.accessRoad
        : this.emptyText;

      changedData.push({
        key: "Access Road",
        oldValue: tempAccessRoad,
        newValue: accessRoad,
      });
    }

    if (requestObj.roadWidth !== tempRequestObj.roadWidth) {
      changedData.push({
        key: "Road Width",
        oldValue: tempRequestObj.roadWidth
          ? tempRequestObj.roadWidth
          : this.emptyText,
        newValue: requestObj.roadWidth,
      });
    }

    if (requestObj.rentOrSell == "RENT") {
      if (requestObj.petsAllowed !== tempRequestObj.petsAllowed) {
        const petsAllowed = requestObj.petsAllowed ? "Yes" : "No";
        const tempPetsAllowed = tempRequestObj.petsAllowed ? "Yes" : "No";

        changedData.push({
          key: "Pets Allowed",
          oldValue: tempPetsAllowed,
          newValue: petsAllowed,
        });
      }

      if (
        requestObj.petsAllowedCondition !== tempRequestObj.petsAllowedCondition
      ) {
        changedData.push({
          key: "Conditions",
          oldValue: tempRequestObj.petsAllowedCondition
            ? tempRequestObj.petsAllowedCondition
            : this.emptyText,
          newValue: requestObj.petsAllowedCondition,
        });
      }
    }

    if (_.isEqual(requestObj.hotWater, tempRequestObj.hotWater) === false) {
      const hotWater =
        requestObj.hotWater.length > 0
          ? requestObj.hotWater.join(", ")
          : this.emptyText;
      const tempHotWater =
        tempRequestObj.hotWater.length > 0
          ? tempRequestObj.hotWater.join(", ")
          : this.emptyText;

      changedData.push({
        key: "Hot Water",
        oldValue: tempHotWater,
        newValue: hotWater,
      });
    }

    if (requestObj.electricity !== tempRequestObj.electricity) {
      const electricity = requestObj.electricity ? "Yes" : "No";
      const tempElectricity = tempRequestObj.electricity ? "Yes" : "No";
      changedData.push({
        key: "3-Phase Electricity",
        oldValue: tempElectricity,
        newValue: electricity,
      });
    }

    if (requestObj.solar !== tempRequestObj.solar) {
      const solar = requestObj.solar ? "Yes" : "No";
      const tempSolar = tempRequestObj.solar ? "Yes" : "No";
      changedData.push({
        key: "Solar Electricity",
        oldValue: tempSolar,
        newValue: solar,
      });
    }

    if (
      requestObj.solarType != null &&
      
      requestObj.solarType !== tempRequestObj.solarType
    ) {
      changedData.push({
        key: "Solar Type",
        oldValue: tempRequestObj.solarType || this.emptyText,
        newValue: requestObj.solarType,
      });
    }

    if (requestObj.solar) {
      if (requestObj.solarPowerValue !== tempRequestObj.solarPowerValue) {
        changedData.push({
          key: "Solar Power (kW)",
          oldValue: tempRequestObj.solarPowerValue
            ? tempRequestObj.solarPowerValue
            : this.emptyText,
          newValue: requestObj.solarPowerValue,
        });
      }

      if (requestObj.solarPowerType !== tempRequestObj.solarPowerType) {
        const solarPowerType = requestObj.solarPowerType
          ? requestObj.solarPowerType
          : this.emptyText;
        const tempSolarPowerType = tempRequestObj.solarPowerType
          ? tempRequestObj.solarPowerType
          : this.emptyText;

        changedData.push({
          key: "Solar Power Type",
          oldValue: tempSolarPowerType,
          newValue: solarPowerType,
        });
      }
    }

    if (_.isEqual(requestObj.views, tempRequestObj.views) === false) {
      const views =
        requestObj.views.length > 0
          ? requestObj.views.join(", ")
          : this.emptyText;
      const tempViews =
        tempRequestObj.views.length > 0
          ? tempRequestObj.views.join(", ")
          : this.emptyText;

      changedData.push({
        key: "Views",
        oldValue: tempViews,
        newValue: views,
      });
    }

    if (requestObj.yearOfConstruction !== tempRequestObj.yearOfConstruction) {
      changedData.push({
        key: "Year of Construction",
        oldValue: tempRequestObj.yearOfConstruction
          ? tempRequestObj.yearOfConstruction
          : this.emptyText,
        newValue: requestObj.yearOfConstruction,
      });
    }

    // Check for Living and Common Areas

    const livingAndCommonAreasData = requestObj.livingAndCommonAreas.filter(
      (e) => e.selected
    );
    const tempLivingAndCommonAreasData =
      tempRequestObj.livingAndCommonAreas.filter((e) => e.selected);

    if (
      _.isEqual(livingAndCommonAreasData, tempLivingAndCommonAreasData) ===
      false
    ) {
      const livingAndCommonAreas =
        livingAndCommonAreasData.length > 0
          ? livingAndCommonAreasData.map((area) => area.name).join(", ")
          : this.emptyText;
      const tempLivingAndCommonAreas =
        tempLivingAndCommonAreasData.length > 0
          ? tempLivingAndCommonAreasData.map((area) => area.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Living and Common Areas",
        oldValue: tempLivingAndCommonAreas,
        newValue: livingAndCommonAreas,
      });
    }

    const bedroomsAndBathroomsData = requestObj.bedroomsAndBathrooms.filter(
      (e) => e.selected
    );
    const tempBedroomsAndBathroomsData =
      tempRequestObj.bedroomsAndBathrooms.filter((e) => e.selected);

    if (
      _.isEqual(bedroomsAndBathroomsData, tempBedroomsAndBathroomsData) ===
      false
    ) {
      const bedroomsAndBathrooms =
        bedroomsAndBathroomsData.length > 0
          ? bedroomsAndBathroomsData.map((area) => area.name).join(", ")
          : this.emptyText;
      const tempBedroomsAndBathrooms =
        tempBedroomsAndBathroomsData.length > 0
          ? tempBedroomsAndBathroomsData.map((area) => area.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Bedrooms and Bathrooms",
        oldValue: tempBedroomsAndBathrooms,
        newValue: bedroomsAndBathrooms,
      });
    }

    const kitchenAndDiningData = requestObj.kitchenAndDining.filter(
      (e) => e.selected
    );
    const tempKitchenAndDiningData = tempRequestObj.kitchenAndDining.filter(
      (e) => e.selected
    );

    if (_.isEqual(kitchenAndDiningData, tempKitchenAndDiningData) === false) {
      const kitchenAndDining =
        kitchenAndDiningData.length > 0
          ? kitchenAndDiningData.map((area) => area.name).join(", ")
          : this.emptyText;
      const tempKitchenAndDining =
        tempKitchenAndDiningData.length > 0
          ? tempKitchenAndDiningData.map((area) => area.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Kitchen and Dining",
        oldValue: tempKitchenAndDining,
        newValue: kitchenAndDining,
      });
    }

    const laundryAndStorageData = requestObj.laundryAndStorage.filter(
      (e) => e.selected
    );
    const tempLaundryAndStorageData = tempRequestObj.laundryAndStorage.filter(
      (e) => e.selected
    );

    if (_.isEqual(laundryAndStorageData, tempLaundryAndStorageData) === false) {
      const laundryAndStorage =
        laundryAndStorageData.length > 0
          ? laundryAndStorageData.map((area) => area.name).join(", ")
          : this.emptyText;
      const tempLaundryAndStorage =
        tempLaundryAndStorageData.length > 0
          ? tempLaundryAndStorageData.map((area) => area.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Laundry and Storage",
        oldValue: tempLaundryAndStorage,
        newValue: laundryAndStorage,
      });
    }

    const staffAndServiceQuartersData =
      requestObj.staffAndServiceQuarters.filter((e) => e.selected);
    const tempStaffAndServiceQuartersData =
      tempRequestObj.staffAndServiceQuarters.filter((e) => e.selected);

    if (
      _.isEqual(
        staffAndServiceQuartersData,
        tempStaffAndServiceQuartersData
      ) === false
    ) {
      const staffAndServiceQuarters =
        staffAndServiceQuartersData.length > 0
          ? staffAndServiceQuartersData.map((area) => area.name).join(", ")
          : this.emptyText;
      const tempStaffAndServiceQuarters =
        tempStaffAndServiceQuartersData.length > 0
          ? tempStaffAndServiceQuartersData.map((area) => area.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Staff and Service Quarters",
        oldValue: tempStaffAndServiceQuarters,
        newValue: staffAndServiceQuarters,
      });
    }

    const securityAndSafetyData = requestObj.securityAndSafety.filter(
      (e) => e.selected
    );
    const tempSecurityAndSafetyData = tempRequestObj.securityAndSafety.filter(
      (e) => e.selected
    );

    if (_.isEqual(securityAndSafetyData, tempSecurityAndSafetyData) === false) {
      const securityAndSafety =
        securityAndSafetyData.length > 0
          ? securityAndSafetyData.map((area) => area.name).join(", ")
          : this.emptyText;
      const tempSecurityAndSafety =
        tempSecurityAndSafetyData.length > 0
          ? tempSecurityAndSafetyData.map((area) => area.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Security and Safety",
        oldValue: tempSecurityAndSafety,
        newValue: securityAndSafety,
      });
    }

    const utilityAndTechnologyData = requestObj.utilityAndTechnology.filter(
      (e) => e.selected
    );
    const tempUtilityAndTechnologyData =
      tempRequestObj.utilityAndTechnology.filter((e) => e.selected);

    if (
      _.isEqual(utilityAndTechnologyData, tempUtilityAndTechnologyData) ===
      false
    ) {
      const utilityAndTechnology =
        utilityAndTechnologyData.length > 0
          ? utilityAndTechnologyData.map((area) => area.name).join(", ")
          : this.emptyText;
      const tempUtilityAndTechnology =
        tempUtilityAndTechnologyData.length > 0
          ? tempUtilityAndTechnologyData.map((area) => area.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Utility and Technology",
        oldValue: tempUtilityAndTechnology,
        newValue: utilityAndTechnology,
      });
    }

    const outdoorAndInfrastructureData =
      requestObj.outdoorAndInfrastructure.filter((e) => e.selected);
    const tempOutdoorAndInfrastructureData =
      tempRequestObj.outdoorAndInfrastructure.filter((e) => e.selected);

    if (
      _.isEqual(
        outdoorAndInfrastructureData,
        tempOutdoorAndInfrastructureData
      ) === false
    ) {
      const outdoorAndInfrastructure =
        outdoorAndInfrastructureData.length > 0
          ? outdoorAndInfrastructureData.map((area) => area.name).join(", ")
          : this.emptyText;
      const tempOutdoorAndInfrastructure =
        tempOutdoorAndInfrastructureData.length > 0
          ? tempOutdoorAndInfrastructureData.map((area) => area.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Outdoor and Infrastructure",
        oldValue: tempOutdoorAndInfrastructure,
        newValue: outdoorAndInfrastructure,
      });
    }

    const additionalFeaturesData = requestObj.additionalFeatures.filter(
      (e) => e.selected
    );
    const tempAdditionalFeaturesData = tempRequestObj.additionalFeatures.filter(
      (e) => e.selected
    );

    if (
      _.isEqual(additionalFeaturesData, tempAdditionalFeaturesData) === false
    ) {
      const additionalFeatures =
        additionalFeaturesData.length > 0
          ? additionalFeaturesData.map((area) => area.name).join(", ")
          : this.emptyText;
      const tempAdditionalFeatures =
        tempAdditionalFeaturesData.length > 0
          ? tempAdditionalFeaturesData.map((area) => area.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Additional Features",
        oldValue: tempAdditionalFeatures,
        newValue: additionalFeatures,
      });
    }

    if (requestObj.rentOrSell == 'RENT') {
      if (requestObj.rentInformation.rentFeeFormatted !== tempRequestObj.rentInformation.rentFeeFormatted) {
        changedData.push({
          key: "Rent Fee",
          oldValue: tempRequestObj.rentInformation.rentFeeFormatted
            ? tempRequestObj.rentInformation.rentFeeFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.rentFeeFormatted,
        });
      }

      if (requestObj.rentInformation.onlyForeigners !== tempRequestObj.rentInformation.onlyForeigners) {
        const onlyForeigners = requestObj.rentInformation.onlyForeigners
          ? "Yes"
          : "No";
        const tempOnlyForeigners = tempRequestObj.rentInformation.onlyForeigners
          ? "Yes"
          : "No";

        changedData.push({
          key: "Only Foreigners",
          oldValue: tempOnlyForeigners,
          newValue: onlyForeigners,
        });
      }

      if (requestObj.rentInformation.minimumTermMonths !== tempRequestObj.rentInformation.minimumTermMonths) {
        changedData.push({
          key: "Minimum Term (Months)",
          oldValue: tempRequestObj.rentInformation.minimumTermMonths
            ? tempRequestObj.rentInformation.minimumTermMonths
            : this.emptyText,
          newValue: requestObj.rentInformation.minimumTermMonths,
        });
      }

      if (requestObj.rentInformation.rentInAdvanceMonth !== tempRequestObj.rentInformation.rentInAdvanceMonth) {
        changedData.push({
          key: "Rent in Advance (Months)",
          oldValue: tempRequestObj.rentInformation.rentInAdvanceMonth
            ? tempRequestObj.rentInformation.rentInAdvanceMonth
            : this.emptyText,
          newValue: requestObj.rentInformation.rentInAdvanceMonth,
        });
      }

      if (requestObj.rentInformation.securityDepositFormatted !== tempRequestObj.rentInformation.securityDepositFormatted) {
        changedData.push({
          key: "Security Deposit",
          oldValue: tempRequestObj.rentInformation.securityDepositFormatted
            ? tempRequestObj.rentInformation.securityDepositFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.securityDepositFormatted,
        });
      }
         if (requestObj.rentInformation.securityDepositMonths !== tempRequestObj.rentInformation.securityDepositMonths) {
        changedData.push({
          key: "Security Deposit Duration",
          oldValue: tempRequestObj.rentInformation.securityDepositMonths
            ? tempRequestObj.rentInformation.securityDepositMonths
            : this.emptyText,
          newValue: requestObj.rentInformation.securityDepositMonths,
        });
      }

      if (requestObj.rentInformation.includeManagementFee !== tempRequestObj.rentInformation.includeManagementFee) {
        const includeManagementFee = requestObj.rentInformation.includeManagementFee
          ? "Yes"
          : "No";
        const tempIncludeManagementFee = tempRequestObj.rentInformation.includeManagementFee
          ? "Yes"
          : "No";

        changedData.push({
          key: "Include Management Fee",
          oldValue: tempIncludeManagementFee,
          newValue: includeManagementFee,
        });
      }

      if (requestObj.rentInformation.invoiceFeeFormatted !== tempRequestObj.rentInformation.invoiceFeeFormatted) {
        changedData.push({
          key: "Invoice Fee",
          oldValue: tempRequestObj.rentInformation.invoiceFeeFormatted
            ? tempRequestObj.rentInformation.invoiceFeeFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.invoiceFeeFormatted,
        });
      }

      if (requestObj.rentInformation.negotiable !== tempRequestObj.rentInformation.negotiable) {
        const negotiable = requestObj.rentInformation.negotiable ? "Yes" : "No";
        const tempNegotiable = tempRequestObj.rentInformation.negotiable
          ? "Yes"
          : "No";

        changedData.push({
          key: "Rent Negotiable",
          oldValue: tempNegotiable,
          newValue: negotiable,
        });
      }

      if (!requestObj.rentInformation.includeManagementFee && requestObj.outdoorAndInfrastructure && requestObj.outdoorAndInfrastructure.find((e) => e.name == 'Gated Community') && requestObj.outdoorAndInfrastructure.find((e) => e.name == 'Gated Community').selected) {
        if (requestObj.rentInformation.managementFeeFormatted !== tempRequestObj.rentInformation.managementFeeFormatted) {
          changedData.push({
            key: "Management Fee Amount",
            oldValue: tempRequestObj.rentInformation.managementFeeFormatted
              ? tempRequestObj.rentInformation.managementFeeFormatted
              : this.emptyText,
            newValue: requestObj.rentInformation.managementFeeFormatted,
          });
        }

        if (requestObj.rentInformation.managementFeeType !== tempRequestObj.rentInformation.managementFeeType) {
          const managementFeeType = requestObj.rentInformation.managementFeeType
            ? requestObj.rentInformation.managementFeeType
            : this.emptyText;
          const tempManagementFeeType = tempRequestObj.rentInformation.managementFeeType
            ? tempRequestObj.rentInformation.managementFeeType
            : this.emptyText;

          changedData.push({
            key: "Management Fee Type",
            oldValue: tempManagementFeeType,
            newValue: managementFeeType,
          });
        }
      }

    }

    if (requestObj.rentOrSell == "SELL") {
      if (
        !requestObj.sellInformation.includeManagementFee &&
        requestObj.outdoorAndInfrastructure &&
        requestObj.outdoorAndInfrastructure.find(
          (e) => e.name == "Gated Community"
        ) &&
        requestObj.outdoorAndInfrastructure.find(
          (e) => e.name == "Gated Community"
        ).selected
      ) {
        if (
          requestObj.sellInformation.managementFeeFormatted !==
          tempRequestObj.sellInformation.managementFeeFormatted
        ) {
          changedData.push({
            key: "Management Fee Amount",
            oldValue: tempRequestObj.sellInformation.managementFeeFormatted
              ? tempRequestObj.sellInformation.managementFeeFormatted
              : this.emptyText,
            newValue: requestObj.sellInformation.managementFeeFormatted,
          });
        }

        if (
          requestObj.sellInformation.managementFeeType !==
          tempRequestObj.sellInformation.managementFeeType
        ) {
          const managementFeeType = requestObj.sellInformation.managementFeeType
            ? requestObj.sellInformation.managementFeeType
            : this.emptyText;
          const tempManagementFeeType = tempRequestObj.sellInformation
            .managementFeeType
            ? tempRequestObj.sellInformation.managementFeeType
            : this.emptyText;

          changedData.push({
            key: "Management Fee Type",
            oldValue: tempManagementFeeType,
            newValue: managementFeeType,
          });
        }
      }

      if (
        requestObj.sellInformation.priceFormatted !==
        tempRequestObj.sellInformation.priceFormatted
      ) {
        changedData.push({
          key: "Price",
          oldValue: tempRequestObj.sellInformation.priceFormatted
            ? tempRequestObj.sellInformation.priceFormatted
            : this.emptyText,
          newValue: requestObj.sellInformation.priceFormatted,
        });
      }

      if (
        requestObj.sellInformation.negotiable !==
        tempRequestObj.sellInformation.negotiable
      ) {
        const negotiable = requestObj.sellInformation.negotiable ? "Yes" : "No";
        const tempNegotiable = tempRequestObj.sellInformation.negotiable
          ? "Yes"
          : "No";

        changedData.push({
          key: "Price Negotiable",
          oldValue: tempNegotiable,
          newValue: negotiable,
        });
      }

      if (
        requestObj.sellInformation.currencyType !==
        tempRequestObj.sellInformation.currencyType
      ) {
        const currencyType = requestObj.sellInformation.currencyType
          ? requestObj.sellInformation.currencyType
          : this.emptyText;
        const tempCurrencyType = tempRequestObj.sellInformation.currencyType
          ? tempRequestObj.sellInformation.currencyType
          : this.emptyText;

        changedData.push({
          key: "Currency Type",
          oldValue: tempCurrencyType,
          newValue: currencyType,
        });
      }

      if (
        requestObj.sellInformation.currencyValueFormatted !==
        tempRequestObj.sellInformation.currencyValueFormatted
      ) {
        changedData.push({
          key: "Currency Value",
          oldValue: tempRequestObj.sellInformation.currencyValueFormatted
            ? tempRequestObj.sellInformation.currencyValueFormatted
            : this.emptyText,
          newValue: requestObj.sellInformation.currencyValueFormatted,
        });
      }
    }

    if (requestObj.sameAsOwner !== tempRequestObj.sameAsOwner) {
      const sameAsOwner = requestObj.sameAsOwner ? "Yes" : "No";
      const tempSameAsOwner = tempRequestObj.sameAsOwner ? "Yes" : "No";

      changedData.push({
        key: "Contact Person Details for Inspection : Same as Owner",
        oldValue: tempSameAsOwner,
        newValue: sameAsOwner,
      });
    }

    if (requestObj.keyIsAvailable !== tempRequestObj.keyIsAvailable) {
      const requestObjkeyIsAvailable = requestObj.keyIsAvailable
        ? "Yes"
        : "No";
      const tempRequestObjkeyIsAvailable = tempRequestObj.keyIsAvailable
        ? "Yes"
        : "No";

      changedData.push({
        key: "Contact Person Details for Inspection : Key is With Us",
        oldValue: tempRequestObjkeyIsAvailable,
        newValue: requestObjkeyIsAvailable,
      });
    }

    if (
      requestObj.unaccompaniedViewingPermitted !==
      tempRequestObj.unaccompaniedViewingPermitted
    ) {
      changedData.push({
        key: "Contact Person Name for Inspection : Unaccompanied Viewing Permitted",
        oldValue: tempRequestObj.unaccompaniedViewingPermitted
          ? "Yes"
          : this.emptyText,
        newValue: requestObj.unaccompaniedViewingPermitted
          ? "Yes"
          : this.emptyText,
      });
    }

    if (
      requestObj.inspectionPersonName !== tempRequestObj.inspectionPersonName
    ) {
      changedData.push({
        key: "Contact Person Name for Inspection",
        oldValue: tempRequestObj.inspectionPersonName
          ? tempRequestObj.inspectionPersonName
          : this.emptyText,
        newValue: requestObj.inspectionPersonName,
      });
    }

    if (
      requestObj.inspectionPersonContact !==
      tempRequestObj.inspectionPersonContact
    ) {
      changedData.push({
        key: "Contact Person Contact for Inspection",
        oldValue: tempRequestObj.inspectionPersonContact
          ? tempRequestObj.inspectionPersonContact
          : this.emptyText,
        newValue: requestObj.inspectionPersonContact,
      });
    }

    if (
      requestObj.inspectionInstruction !== tempRequestObj.inspectionInstruction
    ) {

      console.log('\n\n\n------------------->>>>', requestObj.inspectionInstruction, '\n\n\n');

      changedData.push({
        key: "Contact Person Instruction for Inspection",
        oldValue: tempRequestObj.inspectionInstruction
          ? tempRequestObj.inspectionInstruction
          : this.emptyText,
        newValue: requestObj.inspectionInstruction && !_.isEmpty(requestObj.inspectionInstruction) ? requestObj.inspectionInstruction : this.emptyText,
      });
    }

    if (_.isEqual(requestObj.landmarks, tempRequestObj.landmarks) === false) {
      const landmarks =
        requestObj.landmarks.length > 0
          ? requestObj.landmarks
            .map((landmark) => `${landmark.name} : ${landmark.distance}`)
            .join(", ")
          : this.emptyText;
      const tempLandmarks =
        tempRequestObj.landmarks.length > 0
          ? tempRequestObj.landmarks
            .map((landmark) => `${landmark.name} : ${landmark.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Landmarks",
        oldValue: tempLandmarks,
        newValue: landmarks,
      });
    }

    if (_.isEqual(requestObj.towns, tempRequestObj.towns) === false) {
      const towns =
        requestObj.towns.length > 0
          ? requestObj.towns
            .map((town) => `${town.name} : ${town.distance}`)
            .join(", ")
          : this.emptyText;
      const tempTowns =
        tempRequestObj.towns.length > 0
          ? tempRequestObj.towns
            .map((town) => `${town.name} : ${town.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Towns",
        oldValue: tempTowns,
        newValue: towns,
      });
    }

    if (_.isEqual(requestObj.busStops, tempRequestObj.busStops) === false) {
      const busStops =
        requestObj.busStops.length > 0
          ? requestObj.busStops
            .map((busStop) => `${busStop.name} : ${busStop.distance}`)
            .join(", ")
          : this.emptyText;
      const tempBusStops =
        tempRequestObj.busStops.length > 0
          ? tempRequestObj.busStops
            .map((busStop) => `${busStop.name} : ${busStop.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Bus Stops",
        oldValue: tempBusStops,
        newValue: busStops,
      });
    }

    if (
      _.isEqual(requestObj.railwayStations, tempRequestObj.railwayStations) ===
      false
    ) {
      const railwayStations =
        requestObj.railwayStations.length > 0
          ? requestObj.railwayStations
            .map((stations) => `${stations.name} : ${stations.distance}`)
            .join(", ")
          : this.emptyText;
      const tempRailwayStations =
        tempRequestObj.railwayStations.length > 0
          ? tempRequestObj.railwayStations
            .map((stations) => `${stations.name} : ${stations.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Railway Stations",
        oldValue: tempRailwayStations,
        newValue: railwayStations,
      });
    }
    if (
      _.isEqual(requestObj.metroStations, tempRequestObj.metroStations) ===
      false
    ) {
      const metroStations =
        requestObj.metroStations.length > 0
          ? requestObj.metroStations
            .map((stations) => `${stations.name} : ${stations.distance}`)
            .join(", ")
          : this.emptyText;
      const tempMetroStations =
        tempRequestObj.metroStations.length > 0
          ? tempRequestObj.metroStations
            .map((stations) => `${stations.name} : ${stations.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Metro Stations",
        oldValue: tempMetroStations,
        newValue: metroStations,
      });
    }

    if (
      requestObj.uniqueSellingProposition !==
      tempRequestObj.uniqueSellingProposition
    ) {
      changedData.push({
        key: "Unique Selling Proposition",
        oldValue: tempRequestObj.uniqueSellingProposition
          ? tempRequestObj.uniqueSellingProposition
          : this.emptyText,
        newValue: requestObj.uniqueSellingProposition,
      });
    }

    if (
      requestObj.technicalBrandedFeatures !==
      tempRequestObj.technicalBrandedFeatures
    ) {
      changedData.push({
        key: "Technical Branded Features",
        oldValue: tempRequestObj.technicalBrandedFeatures
          ? tempRequestObj.technicalBrandedFeatures
          : this.emptyText,
        newValue: requestObj.technicalBrandedFeatures,
      });
    }

    if (
      requestObj.aestheticDesignFeatures !==
      tempRequestObj.aestheticDesignFeatures
    ) {
      changedData.push({
        key: "Aesthetic Design Features",
        oldValue: tempRequestObj.aestheticDesignFeatures
          ? tempRequestObj.aestheticDesignFeatures
          : this.emptyText,
        newValue: requestObj.aestheticDesignFeatures,
      });
    }

    if (
      requestObj.inspectionArrangements !==
      tempRequestObj.inspectionArrangements
    ) {
      changedData.push({
        key: "Inspection Arrangements",
        oldValue: tempRequestObj.inspectionArrangements && tempRequestObj.inspectionArrangements !== ""
          ? tempRequestObj.inspectionArrangements
          : this.emptyText,
        newValue: requestObj.inspectionArrangements ? requestObj.inspectionArrangements : this.emptyText,
      });
    }

    // if (
    //   requestObj.data.promotionItems &&
    //   requestObj.data.promotionItems.length > 0 &&
    //   tempRequestObj.promotionItems &&
    //   tempRequestObj.promotionItems.length > 0
    // ) {
    //   if (
    //     _.isEqual(requestObj.promotionItems, tempRequestObj.promotionItems) ===
    //     false
    //   ) {
    //     const promotionItems = requestObj.promotionItems
    //       .map((item) => item.name)
    //       .join(", ");
    //     const tempPromotionItems = tempRequestObj.promotionItems
    //       .map((item) => item.name)
    //       .join(", ");

    //     changedData.push({
    //       key: "Promotion Items",
    //       oldValue: tempPromotionItems,
    //       newValue: promotionItems,
    //     });
    //   }
    // }


      if (_.isEqual(requestObj.data.promotionItems, tempRequestObj.data.promotionItems) === false) {
      const promotionItem =
        requestObj.data.promotionItems.length > 0
          ? requestObj.data.promotionItems
            .map((promotionItem) => `${promotionItem.name} : ${promotionItem.description}`)
            .join(", ")
          : this.emptyText;
      const tempPromotionItem = (tempRequestObj.data.promotionItems && 
        tempRequestObj.data.promotionItems.length > 0)
          ? tempRequestObj.data.promotionItems
            .map((promotionItems) => `${promotionItems.name} : ${promotionItems.description}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Promotion Items",
        oldValue: tempPromotionItem,
        newValue: promotionItem ,
      });
    }


    

    if (requestObj.description !== tempRequestObj.description) {
      changedData.push({
        key: "Comment",
        oldValue: tempRequestObj.description
          ? tempRequestObj.description
          : this.emptyText,
        newValue: requestObj.description,
      });
    }

    return changedData;
  }

  validateApartment(requestObj, tempRequestObj, validationConfig) {
    const {
      filterCategoryList = (categories) => categories,
      projectsList = [],
      categoryList = []
    } = validationConfig;

    categoryList;

    const changedData = [];

    if (
      tempRequestObj.availableAt != 0 &&
      requestObj.availableAt !== 0 &&
      requestObj.availableAt !== tempRequestObj.availableAt
    ) {
      const date = new Date(tempRequestObj.availableAt);
      const tempDate = new Date(requestObj.availableAt);
      changedData.push({
        key: "Available At",
        oldValue: `${date.getDate()}/${date.getMonth() + 1
          }/${date.getFullYear()}`,
        newValue: `${tempDate.getDate()}/${tempDate.getMonth() + 1
          }/${tempDate.getFullYear()}`,
      });
    }

    if (requestObj.sourceType !== tempRequestObj.sourceType) {
      const sourceType = requestObj.sourceType
        ? requestObj.sourceType
        : this.emptyText;
      const tempSourceType = tempRequestObj.sourceType
        ? tempRequestObj.sourceType
        : this.emptyText;

      changedData.push({
        key: "Source",
        oldValue: tempSourceType,
        newValue: sourceType,
      });
    }

    if (requestObj.sourceType == 'Referral') {
      if (requestObj.sourceData.salutation !== tempRequestObj.sourceData.salutation) {
        changedData.push({
          key: "Referral Salutation",
          oldValue: tempRequestObj.sourceData.salutation
            ? tempRequestObj.sourceData.salutation
            : this.emptyText,
          newValue: requestObj.sourceData.salutation,
        });
      }

      if (requestObj.sourceData.name !== tempRequestObj.sourceData.name) {
        changedData.push({
          key: "Referral Name",
          oldValue: tempRequestObj.sourceData.name
            ? tempRequestObj.sourceData.name
            : this.emptyText,
          newValue: requestObj.sourceData.name,
        });
      }

      if (requestObj.sourceData.contactNumber !== tempRequestObj.sourceData.contactNumber) {
        changedData.push({
          key: "Referral Contact Number",
          oldValue: tempRequestObj.sourceData.contactNumber
            ? tempRequestObj.sourceData.contactNumber
            : this.emptyText,
          newValue: requestObj.sourceData.contactNumber,
        });
      }
    }

    if (requestObj.ownership !== tempRequestObj.ownership) {
      changedData.push({
        key: "Seller Status",
        oldValue: tempRequestObj.ownership,
        newValue: requestObj.ownership,
      });
    }

    if (requestObj.ownership == 'One of Owners') {
      if (requestObj.owners !== tempRequestObj.owners) {
        changedData.push({
          key: "Owners",
          oldValue: tempRequestObj.owners ? tempRequestObj.owners : this.emptyText,
          newValue: requestObj.owners ? requestObj.owners : this.emptyText,
        })
      }
    } else if (requestObj.ownership == 'Power of Attorney') {
      if (requestObj.note !== tempRequestObj.note) {
        changedData.push({
          key: "Note",
          oldValue: tempRequestObj.note ? tempRequestObj.note : this.emptyText,
          newValue: requestObj.note ? requestObj.note : this.emptyText,
        });
      }
    }

    if (requestObj.exclusive !== tempRequestObj.exclusive) {
      const exclusive = requestObj.exclusive ? "Yes" : "No";
      const tempExclusive = tempRequestObj.exclusive ? "Yes" : "No";

      changedData.push({
        key: "Exclusive Property",
        oldValue: tempExclusive,
        newValue: exclusive,
      });
    }

    if (_.isEqual(requestObj.categories, tempRequestObj.categories) === false) {
      const categoryListData = filterCategoryList(categoryList);

      const categories = requestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      const tempCategories = tempRequestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      changedData.push({
        key: "Property Sub Categories",
        oldValue: tempCategories,
        newValue: categories,
      });
    }

    if (requestObj.recommended !== tempRequestObj.recommended) {
      const recommended = requestObj.recommended ? "Yes" : "No";
      const tempRecommended = tempRequestObj.recommended ? "Yes" : "No";

      changedData.push({
        key: "Recommended",
        oldValue: tempRecommended,
        newValue: recommended,
      });
    }

    if (requestObj.projectId !== tempRequestObj.projectId) {
      const project = projectsList.find((p) => p.id === requestObj.projectId);
      const tempProject = projectsList.find(
        (p) => p.id === tempRequestObj.projectId
      );

      changedData.push({
        key: "Project",
        oldValue: tempProject ? tempProject.nameWithId : this.emptyText,
        newValue: project ? project.nameWithId : this.emptyText,
      });
    }

    if (requestObj.towerNoOrName !== tempRequestObj.towerNoOrName) {
      changedData.push({
        key: "Tower No/Name",
        oldValue: tempRequestObj.towerNoOrName
          ? tempRequestObj.towerNoOrName
          : this.emptyText,
        newValue: requestObj.towerNoOrName
          ? requestObj.towerNoOrName
          : this.emptyText,
      });
    }

    if (requestObj.isLocationCanShare !== tempRequestObj.isLocationCanShare) {
      const isLocationCanShare = requestObj.isLocationCanShare ? "Yes" : "No";
      const tempIsLocationCanShare = tempRequestObj.isLocationCanShare
        ? "Yes"
        : "No";

      changedData.push({
        key: "Is Location Can Share",
        oldValue: tempIsLocationCanShare,
        newValue: isLocationCanShare,
      });
    }

    if (requestObj.locationVerified !== tempRequestObj.locationVerified) {
      const locationVerified = requestObj.locationVerified ? "Yes" : "No";
      const tempLocationVerified = tempRequestObj.locationVerified
        ? "Yes"
        : "No";

      changedData.push({
        key: "Location Verified",
        oldValue: tempLocationVerified,
        newValue: locationVerified,
      });
    }

    if (requestObj.caRequired !== tempRequestObj.caRequired) {
      const caRequired = requestObj.caRequired ? "Yes" : "No";
      const tempCaRequired = tempRequestObj.caRequired ? "Yes" : "No";

      changedData.push({
        key: "Commission Agreement Required",
        oldValue: tempCaRequired,
        newValue: caRequired,
      });
    }

    // if (requestObj.propertyInspectionStatus !== tempRequestObj.propertyInspectionStatus) {
    //   const inspectionStatus = requestObj.propertyInspectionStatus
    //     ? requestObj.propertyInspectionStatus
    //     : this.emptyText;
    //   const tempInspectionStatus = tempRequestObj.propertyInspectionStatus
    //     ? tempRequestObj.propertyInspectionStatus
    //     : this.emptyText;

    //   changedData.push({
    //     key: "Property Inspection Status",
    //     oldValue: tempInspectionStatus,
    //     newValue: inspectionStatus,
    //   });
    // }

    // if (requestObj.propertyGrade !== tempRequestObj.propertyGrade) {
    //   const propertyGrade = requestObj.propertyGrade
    //     ? requestObj.propertyGrade
    //     : this.emptyText;
    //   const tempPropertyGrade = tempRequestObj.propertyGrade
    //     ? tempRequestObj.propertyGrade
    //     : this.emptyText;

    //   changedData.push({
    //     key: "Property Grade",
    //     oldValue: tempPropertyGrade,
    //     newValue: propertyGrade,
    //   });
    // }

    if (requestObj.unitNo !== tempRequestObj.unitNo) {
      changedData.push({
        key: "Unit No",
        oldValue: tempRequestObj.unitNo
          ? tempRequestObj.unitNo
          : this.emptyText,
        newValue: requestObj.unitNo ? requestObj.unitNo : this.emptyText,
      });
    }

    if (requestObj.floorNo !== tempRequestObj.floorNo) {
      changedData.push({
        key: "Floor No",
        oldValue: tempRequestObj.floorNo
          ? tempRequestObj.floorNo
          : this.emptyText,
        newValue: requestObj.floorNo ? requestObj.floorNo : this.emptyText,
      });
    }

    if (requestObj.noOfUnitsOnFloor !== tempRequestObj.noOfUnitsOnFloor) {
      changedData.push({
        key: "No of Units on Floor",
        oldValue: tempRequestObj.noOfUnitsOnFloor
          ? tempRequestObj.noOfUnitsOnFloor
          : this.emptyText,
        newValue: requestObj.noOfUnitsOnFloor
          ? requestObj.noOfUnitsOnFloor
          : this.emptyText,
      });
    }

    if (requestObj.noOfRooms !== tempRequestObj.noOfRooms) {
      changedData.push({
        key: "No of Rooms",
        oldValue: tempRequestObj.noOfRooms
          ? tempRequestObj.noOfRooms
          : this.emptyText,
        newValue: requestObj.noOfRooms ? requestObj.noOfRooms : this.emptyText,
      });
    }

    if (requestObj.noOfACs !== tempRequestObj.noOfACs) {
      changedData.push({
        key: "No of ACs",
        oldValue: tempRequestObj.noOfACs
          ? tempRequestObj.noOfACs
          : this.emptyText,
        newValue: requestObj.noOfACs ? requestObj.noOfACs : this.emptyText,
      });
    }

    if (requestObj.noOfAttachedBathrooms !== tempRequestObj.noOfAttachedBathrooms) {
      changedData.push({
        key: "No of Attached Bathrooms",
        oldValue: tempRequestObj.noOfAttachedBathrooms
          ? tempRequestObj.noOfAttachedBathrooms
          : this.emptyText,
        newValue: requestObj.noOfAttachedBathrooms
          ? requestObj.noOfAttachedBathrooms
          : this.emptyText,
      });
    }

    if (requestObj.noOfCommonBathrooms !== tempRequestObj.noOfCommonBathrooms) {
      changedData.push({
        key: "No of Common Bathrooms",
        oldValue: tempRequestObj.noOfCommonBathrooms
          ? tempRequestObj.noOfCommonBathrooms
          : this.emptyText,
        newValue: requestObj.noOfCommonBathrooms
          ? requestObj.noOfCommonBathrooms
          : this.emptyText,
      });
    }

    if (requestObj.unitAreaSqft !== tempRequestObj.unitAreaSqft) {
      changedData.push({
        key: "Unit Area (Sqft)",
        oldValue: tempRequestObj.unitAreaSqft
          ? tempRequestObj.unitAreaSqft
          : this.emptyText,
        newValue: requestObj.unitAreaSqft ? requestObj.unitAreaSqft : this.emptyText,
      });
    }

    if (requestObj.noOfBalconies !== tempRequestObj.noOfBalconies) {
      changedData.push({
        key: "No of Balconies",
        oldValue: tempRequestObj.noOfBalconies
          ? tempRequestObj.noOfBalconies
          : this.emptyText,
        newValue: requestObj.noOfBalconies
          ? requestObj.noOfBalconies
          : this.emptyText,
      });
    }

    if (requestObj.unitDirection !== tempRequestObj.unitDirection) {
      const direction = requestObj.unitDirection
        ? requestObj.unitDirection
        : this.emptyText;
      const tempDirection = tempRequestObj.unitDirection
        ? tempRequestObj.unitDirection
        : this.emptyText;

      changedData.push({
        key: "Unit Direction",
        oldValue: tempDirection,
        newValue: direction,
      });
    }

    if (requestObj.condition !== tempRequestObj.condition) {
      const condition = requestObj.condition
        ? requestObj.condition
        : this.emptyText;
      const tempCondition = tempRequestObj.condition
        ? tempRequestObj.condition
        : this.emptyText;

      changedData.push({
        key: "Condition",
        oldValue: tempCondition,
        newValue: condition,
      });
    }

    if (_.isEqual(requestObj.views, tempRequestObj.views) === false) {
      const views =
        requestObj.views.length > 0
          ? requestObj.views.map((view) => view.name).join(", ")
          : this.emptyText;
      const tempViews =
        tempRequestObj.views.length > 0
          ? tempRequestObj.views.map((view) => view.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Views",
        oldValue: tempViews,
        newValue: views,
      });
    }

    if (requestObj.occupation !== tempRequestObj.occupation) {
      const occupation = requestObj.occupation
        ? requestObj.occupation
        : this.emptyText;
      const tempOccupation = tempRequestObj.occupation
        ? tempRequestObj.occupation
        : this.emptyText;

      changedData.push({
        key: "Occupation",
        oldValue: tempOccupation,
        newValue: occupation,
      });
    }

    if (requestObj.furniture != tempRequestObj.furniture) {
      const furniture = requestObj.furniture
        ? requestObj.furniture
        : this.emptyText;
      const tempFurniture = tempRequestObj.furniture
        ? tempRequestObj.furniture
        : this.emptyText;

      changedData.push({
        key: "Furniture",
        oldValue: tempFurniture,
        newValue: furniture,
      });
    }

    if (requestObj.maidRoom !== tempRequestObj.maidRoom) {
      const maidRoom = requestObj.maidRoom ? "Yes" : "No";
      const tempMaidRoom = tempRequestObj.maidRoom ? "Yes" : "No";

      changedData.push({
        key: "Maid Room",
        oldValue: tempMaidRoom,
        newValue: maidRoom,
      });
    }

    if (requestObj.maidToiletAndBathroom !== tempRequestObj.maidToiletAndBathroom) {
      const maidToiletAndBathroom = requestObj.maidToiletAndBathroom
        ? "Yes"
        : "No";
      const tempMaidToiletAndBathroom = tempRequestObj.maidToiletAndBathroom
        ? "Yes"
        : "No";

      changedData.push({
        key: "Maid Toilet and Bathroom",
        oldValue: tempMaidToiletAndBathroom,
        newValue: maidToiletAndBathroom,
      });
    }

    if (requestObj.noOfParkings !== tempRequestObj.noOfParkings) {
      changedData.push({
        key: "No of Parkings",
        oldValue: tempRequestObj.noOfParkings
          ? tempRequestObj.noOfParkings
          : this.emptyText,
        newValue: requestObj.noOfParkings
          ? requestObj.noOfParkings
          : this.emptyText,
      });
    }

    if (_.isEqual(requestObj.parkings, tempRequestObj.parkings) === false) {
      const parkings =
        requestObj.parkings.length > 0
          ? requestObj.parkings.map((parking) => parking.name).join(", ")
          : this.emptyText;
      const tempParkings =
        tempRequestObj.parkings.length > 0
          ? tempRequestObj.parkings.map((parking) => parking.name).join(", ")
          : this.emptyText;

      changedData.push({
        key: "Parkings",
        oldValue: tempParkings,
        newValue: parkings,
      });
    }

    if (requestObj.rentOrSell == 'RENT') {
      if (requestObj.rentInformation.onlyForeigners !== tempRequestObj.rentInformation.onlyForeigners) {
        const onlyForeigners = requestObj.rentInformation.onlyForeigners
          ? "Yes"
          : "No";
        const tempOnlyForeigners = tempRequestObj.rentInformation.onlyForeigners
          ? "Yes"
          : "No";

        changedData.push({
          key: "Only Foreigners",
          oldValue: tempOnlyForeigners,
          newValue: onlyForeigners,
        });
      }

      if (requestObj.rentInformation.minimumTermMonths !== tempRequestObj.rentInformation.minimumTermMonths) {
        changedData.push({
          key: "Minimum Term (Months)",
          oldValue: tempRequestObj.rentInformation.minimumTermMonths
            ? tempRequestObj.rentInformation.minimumTermMonths
            : this.emptyText,
          newValue: requestObj.rentInformation.minimumTermMonths
            ? requestObj.rentInformation.minimumTermMonths
            : this.emptyText,
        });
      }

      if (requestObj.rentInformation.rentInAdvanceMonth !== tempRequestObj.rentInformation.rentInAdvanceMonth) {
        changedData.push({
          key: "Rent in Advance (Months)",
          oldValue: tempRequestObj.rentInformation.rentInAdvanceMonth
            ? tempRequestObj.rentInformation.rentInAdvanceMonth
            : this.emptyText,
          newValue: requestObj.rentInformation.rentInAdvanceMonth
            ? requestObj.rentInformation.rentInAdvanceMonth
            : this.emptyText,
        });
      }

      if (requestObj.rentInformation.securityDepositFormatted !== tempRequestObj.rentInformation.securityDepositFormatted) {
        changedData.push({
          key: "Security Deposit",
          oldValue: tempRequestObj.rentInformation.securityDepositFormatted
            ? tempRequestObj.rentInformation.securityDepositFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.securityDepositFormatted,
        });
      }

      if (requestObj.rentInformation.rentFeeFormatted !== tempRequestObj.rentInformation.rentFeeFormatted) {
        changedData.push({
          key: "Monthly Rent",
          oldValue: tempRequestObj.rentInformation.rentFeeFormatted
            ? tempRequestObj.rentInformation.rentFeeFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.rentFeeFormatted,
        });
      }

      if (requestObj.rentInformation.includeManagementFee !== tempRequestObj.rentInformation.includeManagementFee) {
        const includeManagementFee = requestObj.rentInformation.includeManagementFee
          ? "Yes"
          : "No";
        const tempIncludeManagementFee = tempRequestObj.rentInformation.includeManagementFee
          ? "Yes"
          : "No";

        changedData.push({
          key: "Include Management Fee",
          oldValue: tempIncludeManagementFee,
          newValue: includeManagementFee,
        });
      }

      if (requestObj.rentInformation.managementFeeFormatted !== tempRequestObj.rentInformation.managementFeeFormatted) {
        changedData.push({
          key: "Management Fee Amount",
          oldValue: tempRequestObj.rentInformation.managementFeeFormatted
            ? tempRequestObj.rentInformation.managementFeeFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.managementFeeFormatted,
        });
      }

      if (requestObj.rentInformation.managementFeeType !== tempRequestObj.rentInformation.managementFeeType) {
        const managementFeeType = requestObj.rentInformation.managementFeeType
          ? requestObj.rentInformation.managementFeeType
          : this.emptyText;
        const tempManagementFeeType = tempRequestObj.rentInformation.managementFeeType
          ? tempRequestObj.rentInformation.managementFeeType
          : this.emptyText;

        changedData.push({
          key: "Management Fee Type",
          oldValue: tempManagementFeeType,
          newValue: managementFeeType,
        });
      }

      if (requestObj.rentInformation.includingSinkingFund !== tempRequestObj.rentInformation.includingSinkingFund) {
        const includingSinkingFund = requestObj.rentInformation.includingSinkingFund
          ? "Yes"
          : "No";
        const tempIncludingSinkingFund = tempRequestObj.rentInformation.includingSinkingFund
          ? "Yes"
          : "No";

        changedData.push({
          key: "Including Sinking Fund",
          oldValue: tempIncludingSinkingFund,
          newValue: includingSinkingFund,
        });
      }

      if (requestObj.rentInformation.invoiceFeeFormatted !== tempRequestObj.rentInformation.invoiceFeeFormatted) {
        changedData.push({
          key: "Invoice Fee",
          oldValue: tempRequestObj.rentInformation.invoiceFeeFormatted
            ? tempRequestObj.rentInformation.invoiceFeeFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.invoiceFeeFormatted,
        });
      }

    } else if (requestObj.rentOrSell == 'SELL') {

      if (requestObj.sellInformation.deedStatus !== tempRequestObj.sellInformation.deedStatus) {
        const deedStatus = requestObj.sellInformation.deedStatus
          ? requestObj.sellInformation.deedStatus
          : this.emptyText;
        const tempDeedStatus = tempRequestObj.sellInformation.deedStatus
          ? tempRequestObj.sellInformation.deedStatus
          : this.emptyText;

        changedData.push({
          key: "Deed Status",
          oldValue: tempDeedStatus,
          newValue: deedStatus,
        });
      }

      if (requestObj.sellInformation.paymentStatus !== tempRequestObj.sellInformation.paymentStatus) {
        const paymentStatus = requestObj.sellInformation.paymentStatus
          ? requestObj.sellInformation.paymentStatus
          : this.emptyText;
        const tempPaymentStatus = tempRequestObj.sellInformation.paymentStatus
          ? tempRequestObj.sellInformation.paymentStatus
          : this.emptyText;

        changedData.push({
          key: "Payment Status",
          oldValue: tempPaymentStatus,
          newValue: paymentStatus,
        });
      }

      if (requestObj.sellInformation.managementFeeFormatted !== tempRequestObj.sellInformation.managementFeeFormatted) {
        changedData.push({
          key: "Management Fee",
          oldValue: tempRequestObj.sellInformation.managementFeeFormatted
            ? tempRequestObj.sellInformation.managementFeeFormatted
            : this.emptyText,
          newValue: requestObj.sellInformation.managementFeeFormatted,
        });
      }

      if (requestObj.sellInformation.managementFeeType !== tempRequestObj.sellInformation.managementFeeType) {
        const managementFeeType = requestObj.sellInformation.managementFeeType
          ? requestObj.sellInformation.managementFeeType
          : this.emptyText;
        const tempManagementFeeType = tempRequestObj.sellInformation.managementFeeType
          ? tempRequestObj.sellInformation.managementFeeType
          : this.emptyText;

        changedData.push({
          key: "Management Fee Type",
          oldValue: tempManagementFeeType,
          newValue: managementFeeType,
        });
      }

      if (requestObj.sellInformation.sinkingFundFormatted !== tempRequestObj.sellInformation.sinkingFundFormatted) {
        changedData.push({
          key: "Sinking Fund",
          oldValue: tempRequestObj.sellInformation.sinkingFundFormatted
            ? tempRequestObj.sellInformation.sinkingFundFormatted
            : this.emptyText,
          newValue: requestObj.sellInformation.sinkingFundFormatted,
        });
      }

      if (requestObj.sellInformation.priceFormatted !== tempRequestObj.sellInformation.priceFormatted) {
        changedData.push({
          key: "Price",
          oldValue: tempRequestObj.sellInformation.priceFormatted
            ? tempRequestObj.sellInformation.priceFormatted
            : this.emptyText,
          newValue: requestObj.sellInformation.priceFormatted,
        });
      }

      if (requestObj.sellInformation.negotiable !== tempRequestObj.sellInformation.negotiable) {
        const negotiable = requestObj.sellInformation.negotiable ? "Yes" : "No";
        const tempNegotiable = tempRequestObj.sellInformation.negotiable
          ? "Yes"
          : "No";

        changedData.push({
          key: "Negotiable",
          oldValue: tempNegotiable,
          newValue: negotiable,
        });
      }

      if (requestObj.sellInformation.currencyType !== tempRequestObj.sellInformation.currencyType) {
        const currencyType = requestObj.sellInformation.currencyType
          ? requestObj.sellInformation.currencyType
          : this.emptyText;
        const tempCurrencyType = tempRequestObj.sellInformation.currencyType
          ? tempRequestObj.sellInformation.currencyType
          : this.emptyText;

        changedData.push({
          key: "Currency Type",
          oldValue: tempCurrencyType,
          newValue: currencyType,
        });
      }

      if (requestObj.sellInformation.currencyValueFormatted !== tempRequestObj.sellInformation.currencyValueFormatted) {
        changedData.push({
          key: "Currency Value",
          oldValue: tempRequestObj.sellInformation.currencyValueFormatted
            ? tempRequestObj.sellInformation.currencyValueFormatted
            : this.emptyText,
          newValue: requestObj.sellInformation.currencyValueFormatted,
        });
      }

    }

    if (requestObj.sameAsOwner !== tempRequestObj.sameAsOwner) {
      const sameAsOwner = requestObj.sameAsOwner ? "Yes" : "No";
      const tempSameAsOwner = tempRequestObj.sameAsOwner ? "Yes" : "No";

      changedData.push({
        key: "Same as Owner",
        oldValue: tempSameAsOwner,
        newValue: sameAsOwner,
      });
    }

    if (requestObj.unaccompaniedViewingPermitted !== tempRequestObj.unaccompaniedViewingPermitted) {
      const unaccompaniedViewingPermitted = requestObj.unaccompaniedViewingPermitted
        ? "Yes"
        : "No";
      const tempUnaccompaniedViewingPermitted = tempRequestObj.unaccompaniedViewingPermitted
        ? "Yes"
        : "No";

      changedData.push({
        key: "Unaccompanied Viewing Permitted",
        oldValue: tempUnaccompaniedViewingPermitted,
        newValue: unaccompaniedViewingPermitted,
      });
    }

    if (requestObj.inspectionPersonContact !== tempRequestObj.inspectionPersonContact) {
      changedData.push({
        key: "Inspection Person Contact",
        oldValue: tempRequestObj.inspectionPersonContact
          ? tempRequestObj.inspectionPersonContact
          : this.emptyText,
        newValue: requestObj.inspectionPersonContact
          ? requestObj.inspectionPersonContact
          : this.emptyText,
      });
    }

    if (requestObj.inspectionInstruction !== tempRequestObj.inspectionInstruction) {
      changedData.push({
        key: "Inspection Instruction",
        oldValue: tempRequestObj.inspectionInstruction
          ? tempRequestObj.inspectionInstruction
          : this.emptyText,
        newValue: requestObj.inspectionInstruction
          ? requestObj.inspectionInstruction
          : this.emptyText,
      });
    }

    if (requestObj.uniqueSellingProposition !== tempRequestObj.uniqueSellingProposition) {
      changedData.push({
        key: "Unique Selling Proposition",
        oldValue: tempRequestObj.uniqueSellingProposition
          ? tempRequestObj.uniqueSellingProposition
          : this.emptyText,
        newValue: requestObj.uniqueSellingProposition
          ? requestObj.uniqueSellingProposition
          : this.emptyText,
      });
    }

    if (requestObj.technicalBrandedFeatures !== tempRequestObj.technicalBrandedFeatures) {
      changedData.push({
        key: "Technical Branded Features",
        oldValue: tempRequestObj.technicalBrandedFeatures
          ? tempRequestObj.technicalBrandedFeatures
          : this.emptyText,
        newValue: requestObj.technicalBrandedFeatures,
      });
    }

    if (requestObj.aestheticDesignFeatures !== tempRequestObj.aestheticDesignFeatures) {
      changedData.push({
        key: "Aesthetic Design Features",
        oldValue: tempRequestObj.aestheticDesignFeatures
          ? tempRequestObj.aestheticDesignFeatures
          : this.emptyText,
        newValue: requestObj.aestheticDesignFeatures,
      });
    }

    if (requestObj.inspectionArrangements !== tempRequestObj.inspectionArrangements) {
      changedData.push({
        key: "Inspection Arrangements",
        oldValue: tempRequestObj.inspectionArrangements
          ? tempRequestObj.inspectionArrangements
          : this.emptyText,
        newValue: requestObj.inspectionArrangements
          ? requestObj.inspectionArrangements
          : this.emptyText,
      });
    }

    // if (_.isEqual(requestObj.data.promotionItems, tempRequestObj.data.promotionItems) === false) {
    //   const promotionItems = requestObj.data.promotionItems
    //     ? requestObj.data.promotionItems.map((item) => item.name).join(", ")
    //     : this.emptyText;
    //   const tempPromotionItems = tempRequestObj.data.promotionItems
    //     ? tempRequestObj.data.promotionItems.map((item) => item.name).join(", ")
    //     : this.emptyText;

    //   changedData.push({
    //     key: "Promotion Items",
    //     oldValue: tempPromotionItems,
    //     newValue: promotionItems,
    //   });
    // }

    return changedData;

  }

  validateLand(requestObj, tempRequestObj, validationConfig) {
    const {
      filterCategoryList = (categories) => categories,
      applicationList = [],
      conditionList = [],
        directionList= [
        "North",
        "West",
        "East",
        "South",
        "North East",
        "North West",
        "South East",
        "South West",
      ],
      // directionList = [],
      // solarTypeList = [],
      categoryList = [],
    } = validationConfig;

    const changedData = [];

    categoryList, filterCategoryList, applicationList, conditionList, directionList;

    if (
      tempRequestObj.availableAt != 0 &&
      requestObj.availableAt !== 0 &&
      requestObj.availableAt !== tempRequestObj.availableAt
    ) {
      const date = new Date(tempRequestObj.availableAt);
      const tempDate = new Date(requestObj.availableAt);
      changedData.push({
        key: "Available At",
        oldValue: `${date.getDate()}/${date.getMonth() + 1
          }/${date.getFullYear()}`,
        newValue: `${tempDate.getDate()}/${tempDate.getMonth() + 1
          }/${tempDate.getFullYear()}`,
      });
    }


    if (requestObj.sourceType !== tempRequestObj.sourceType) {
      const sourceType = requestObj.sourceType
        ? requestObj.sourceType
        : this.emptyText;
      const tempSourceType = tempRequestObj.sourceType
        ? tempRequestObj.sourceType
        : this.emptyText;

      changedData.push({
        key: "Source",
        oldValue: tempSourceType,
        newValue: sourceType,
      });
    }

    if (requestObj.ownership !== tempRequestObj.ownership) {
      changedData.push({
        key: "Seller Status",
        oldValue: tempRequestObj.ownership,
        newValue: requestObj.ownership,
      });
    }

    if (requestObj.ownership == 'One of Owners') {
      if (requestObj.owners !== tempRequestObj.owners) {
        changedData.push({
          key: "Owners",
          oldValue: tempRequestObj.owners ? tempRequestObj.owners : this.emptyText,
          newValue: requestObj.owners ? requestObj.owners : this.emptyText,
        })
      }
    } else if (requestObj.ownership == 'Power of Attorney') {
      if (requestObj.note !== tempRequestObj.note) {
        changedData.push({
          key: "Note",
          oldValue: tempRequestObj.note ? tempRequestObj.note : this.emptyText,
          newValue: requestObj.note ? requestObj.note : this.emptyText,
        });
      }
    }

    if (requestObj.exclusive !== tempRequestObj.exclusive) {
      const exclusive = requestObj.exclusive ? "Yes" : "No";
      const tempExclusive = tempRequestObj.exclusive ? "Yes" : "No";

      changedData.push({
        key: "Exclusive Property",
        oldValue: tempExclusive,
        newValue: exclusive,
      });
    }


      if (_.isEqual(requestObj.categories, tempRequestObj.categories) === false) {
      const categoryListData = filterCategoryList(categoryList);

      const categories = requestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      const tempCategories = tempRequestObj.categories
        .map((cat) => {
          const category = categoryListData.find((c) => c.value === cat);
          return category ? category.name : "Unknown";
        })
        .join(", ");

      changedData.push({
        key: "Property Sub Categories",
        oldValue: tempCategories,
        newValue: categories,
      });
    }

    if (requestObj.recommended !== tempRequestObj.recommended) {
      const recommended = requestObj.recommended ? "Yes" : "No";
      const tempRecommended = tempRequestObj.recommended ? "Yes" : "No";

      changedData.push({
        key: "Recommended",
        oldValue: tempRecommended,
        newValue: recommended,
      });
    }

    if (requestObj.caRequired !== tempRequestObj.caRequired) {
      const caRequired = requestObj.caRequired ? "Yes" : "No";
      const tempCaRequired = tempRequestObj.caRequired ? "Yes" : "No";

      changedData.push({
        key: "Commission Agreement Required",
        oldValue: tempCaRequired,
        newValue: caRequired,
      });
    }

    // if(requestObj.status != PropertyStatusEnums.REGISTERED && this.id != 'x'){

    // }

    // if(requestObj.commissionAgreementInformedMethod !== tempRequestObj.commissionAgreementInformedMethod) {

    // }




    // if (
    //   requestObj.propertyInspectionStatus !==
    //   tempRequestObj.propertyInspectionStatus
    // ) {
    //   const inspectionStatus = requestObj.propertyInspectionStatus
    //     ? requestObj.propertyInspectionStatus
    //     : this.emptyText;
    //   const tempInspectionStatus = tempRequestObj.propertyInspectionStatus
    //     ? tempRequestObj.propertyInspectionStatus
    //     : this.emptyText;

    //   changedData.push({
    //     key: "Property Inspection Status",
    //     oldValue: tempInspectionStatus,
    //     newValue: inspectionStatus,
    //   });
    // }

    if (
      requestObj.propertyGrade !== tempRequestObj.propertyGrade &&
      requestObj.propertyGrade
    ) {
      const propertyGrade = requestObj.propertyGrade
        ? requestObj.propertyGrade
        : this.emptyText;
      const tempPropertyGrade = tempRequestObj.propertyGrade
        ? tempRequestObj.propertyGrade
        : this.emptyText;

      changedData.push({
        key: "Property Grade",
        oldValue: tempPropertyGrade,
        newValue: propertyGrade,
      });
    }

    if (requestObj.addressAssessmentNo !== tempRequestObj.addressAssessmentNo) {
      changedData.push({
        key: "Assessment Number",
        oldValue: tempRequestObj.addressAssessmentNo
          ? tempRequestObj.addressAssessmentNo
          : this.emptyText,
        newValue: requestObj.addressAssessmentNo,
      });
    }

    if (requestObj.addressStreetName !== tempRequestObj.addressStreetName) {
      changedData.push({
        key: "Street Name",
        oldValue: tempRequestObj.addressStreetName
          ? tempRequestObj.addressStreetName
          : this.emptyText,
        newValue: requestObj.addressStreetName,
      });
    }

    if (requestObj.addressTown !== tempRequestObj.addressTown) {
      changedData.push({
        key: "Town",
        oldValue: tempRequestObj.addressTown
          ? tempRequestObj.addressTown
          : this.emptyText,
        newValue: requestObj.addressTown,
      });
    }

    // if (requestObj.isLocationCanShare !== tempRequestObj.isLocationCanShare) {
    //   const isLocationCanShare = requestObj.isLocationCanShare ? "Yes" : "No";
    //   const tempIsLocationCanShare = tempRequestObj.isLocationCanShare
    //     ? "Yes"
    //     : "No";

    //   changedData.push({
    //     key: "Location Sharing",
    //     oldValue: tempIsLocationCanShare,
    //     newValue: isLocationCanShare,
    //   });
    // }

    if (requestObj.locationVerified !== tempRequestObj.locationVerified) {
      const locationVerified = requestObj.locationVerified ? "Yes" : "No";
      const tempLocationVerified = tempRequestObj.locationVerified
        ? "Yes"
        : "No";

      changedData.push({
        key: "Location Verified",
        oldValue: tempLocationVerified,
        newValue: locationVerified,
      });
    }

    if (requestObj.dsDivision !== tempRequestObj.dsDivision) {
      changedData.push({
        key: "Local Authority Area",
        oldValue: tempRequestObj.dsDivision
          ? tempRequestObj.dsDivision
          : this.emptyText,
        newValue: requestObj.dsDivision,
      });
    }

    if (requestObj.approvedSurveyPlan !== tempRequestObj.approvedSurveyPlan) {
      const approvedSurveyPlan = requestObj.approvedSurveyPlan
        ? "Yes"
        : "No";
      const tempApprovedSurveyPlan = tempRequestObj.approvedSurveyPlan
         ? "Yes"
        : "No";

      changedData.push({
        key: "Approved Survey Plan",
        oldValue: tempApprovedSurveyPlan,
        newValue: approvedSurveyPlan,
      });
    }

   if (new Date(tempRequestObj.approvedDate).getTime() != new Date(requestObj.approvedDate).getTime())
 {
      const date = tempRequestObj.approvedDate ? new Date(tempRequestObj.approvedDate) : null;
      const tempDate = requestObj.approvedDate? new Date(requestObj.approvedDate) : null;
      changedData.push({
        key: "Approved Date",
        oldValue: date? `${date.getDate()}/${date.getMonth() + 1
          }/${date.getFullYear()}` : this.emptyText,
        newValue:tempDate? `${tempDate.getDate()}/${tempDate.getMonth() + 1
          }/${tempDate.getFullYear()}`: this.emptyText,
      });
    }

    if (requestObj.permittedUse !== tempRequestObj.permittedUse) {
      const permittedUse = requestObj.permittedUse
        ? requestObj.permittedUse
        : this.emptyText;
      const tempPermittedUse = tempRequestObj.permittedUse
        ? tempRequestObj.permittedUse
        : this.emptyText;

      changedData.push({
        key: "Permitted Use",
        oldValue: tempPermittedUse,
        newValue: permittedUse,
      });
    }

    if (requestObj.landAreaPerch !== tempRequestObj.landAreaPerch) {
      changedData.push({
        key: "Extent (Perch)",
        oldValue: tempRequestObj.landAreaPerch
          ? tempRequestObj.landAreaPerch
          : this.emptyText,
        newValue: requestObj.landAreaPerch,
      });
    }

    // / CHanged
    if (requestObj.landShape !== tempRequestObj.landShape) {
      const landShape = requestObj.landShape
        ? requestObj.landShape
        : this.emptyText;
      const tempLandShape = tempRequestObj.landShape
        ? tempRequestObj.landShape
        : this.emptyText;

      changedData.push({
        key: "Land Shape",
        oldValue: tempLandShape,
        newValue: landShape,
      });
    }

    if (requestObj.direction !== tempRequestObj.direction) {
      const direction = requestObj.direction
        ? requestObj.direction
        : this.emptyText;
      const tempDirection = tempRequestObj.direction
        ? tempRequestObj.direction
        : this.emptyText;

      changedData.push({
        key: "Direction",
        oldValue: tempDirection,
        newValue: direction,
      });
    }

    if (requestObj.soilCondition !== tempRequestObj.soilCondition) {
      const soilCondition = requestObj.soilCondition
        ? requestObj.soilCondition
        : this.emptyText;
      const tempSoilCondition = tempRequestObj.soilCondition
        ? tempRequestObj.soilCondition
        : this.emptyText;

      changedData.push({
        key: "Soil Condition",
        oldValue: tempSoilCondition,
        newValue: soilCondition,
      });
    }

    if (requestObj.accessRoad !== tempRequestObj.accessRoad) {
      const accessRoad = requestObj.accessRoad
        ? requestObj.accessRoad
        : this.emptyText;
      const tempAccessRoad = tempRequestObj.accessRoad
        ? tempRequestObj.accessRoad
        : this.emptyText;

      changedData.push({
        key: "Road Condition",
        oldValue: tempAccessRoad,
        newValue: accessRoad,
      });
    }

    if (requestObj.roadWidth !== tempRequestObj.roadWidth) {
      changedData.push({
        key: "Road Width",
        oldValue: tempRequestObj.roadWidth
          ? tempRequestObj.roadWidth
          : this.emptyText,
        newValue: requestObj.roadWidth,
      });
    }
    
    if (requestObj.roadFrontage !== tempRequestObj.roadFrontage) {
      changedData.push({
        key: "Road Frontage",
        oldValue: tempRequestObj.roadFrontage
          ? tempRequestObj.roadFrontage
          : this.emptyText,
        newValue: requestObj.roadFrontage ? requestObj.roadFrontage : this.emptyText,
      });
    }

    if (_.isEqual(requestObj.application, tempRequestObj.application) === false) {
      const application = requestObj.application.length>0
        ? requestObj.application
        : this.emptyText;
      const tempApplication = tempRequestObj.application.length>0
        ? tempRequestObj.application
        : this.emptyText;

      changedData.push({
        key: "Application",
        oldValue: tempApplication,
        newValue: application,
      });
    }

    if (requestObj.rentOrSell == 'SELL') {
      if (requestObj.houseAtLandValue !== tempRequestObj.houseAtLandValue) {
        const houseAtLandValue = requestObj.houseAtLandValue
          ? requestObj.houseAtLandValue
          : this.emptyText;
        const tempHouseAtLandValue = tempRequestObj.houseAtLandValue
          ? tempRequestObj.houseAtLandValue
          : this.emptyText;

        changedData.push({
          key: "House at Land Value",
          oldValue: tempHouseAtLandValue,
          newValue: houseAtLandValue,
        });
      }
    }

    if (_.isEqual(requestObj.views, tempRequestObj.views) === false) {
      const views = requestObj.views.length > 0
        ? requestObj.views.join(", ")
        : this.emptyText;
      const tempViews = tempRequestObj.views.length > 0
        ? tempRequestObj.views.join(", ")
        : this.emptyText;

      changedData.push({
        key: "Views",
        oldValue: tempViews,
        newValue: views,
      });
    }


    if (requestObj.neighbourhood !== tempRequestObj.neighbourhood) {
      const neighbourhood = requestObj.neighbourhood
        ? requestObj.neighbourhood
        : this.emptyText;
      const tempNeighbourhood = tempRequestObj.neighbourhood
        ? tempRequestObj.neighbourhood
        : this.emptyText;

      changedData.push({
        key: "Neighbourhood",
        oldValue: tempNeighbourhood,
        newValue: neighbourhood,
      });
    }

    if (requestObj.noiseAndPopulation !== tempRequestObj.noiseAndPopulation) {
      const noiseAndPopulation = requestObj.noiseAndPopulation
        ? requestObj.noiseAndPopulation
        : this.emptyText;
      const tempNoiseAndPopulation = tempRequestObj.noiseAndPopulation
        ? tempRequestObj.noiseAndPopulation
        : this.emptyText;

      changedData.push({
        key: "Noise and Population",
        oldValue: tempNoiseAndPopulation,
        newValue: noiseAndPopulation,
      });
    }

    if (requestObj.level !== tempRequestObj.level) {
      const level = requestObj.level ? requestObj.level : this.emptyText;
      const tempLevel = tempRequestObj.level ? tempRequestObj.level : this.emptyText;

      changedData.push({
        key: "Road Level",
        oldValue: tempLevel,
        newValue: level,
      });
    }

    if (requestObj.level && requestObj.level !== 'Same as Road level') {
      if (requestObj.levelDifference !== tempRequestObj.levelDifference) {
        changedData.push({
          key: "Level Difference",
          oldValue: tempRequestObj.levelDifference
            ? tempRequestObj.levelDifference
            : this.emptyText,
          newValue: requestObj.levelDifference,
        });
      }
    }

    if (requestObj.floodRisk !== tempRequestObj.floodRisk) {
      const floodRisk = requestObj.floodRisk ? "Yes" : "No";
      const tempFloodRisk = tempRequestObj.floodRisk ? "Yes" : "No";

      changedData.push({
        key: "Flood Risk",
        oldValue: tempFloodRisk,
        newValue: floodRisk,
      });
    }

    if (_.isEqual(requestObj.boundaries, tempRequestObj.boundaries) === false) {
      const boundaries = requestObj.boundaries.length > 0
        ? requestObj.boundaries.map((boundary) => boundary.name).join(", ")
        : this.emptyText;
      const tempBoundaries = tempRequestObj.boundaries.length > 0
        ? tempRequestObj.boundaries.map((boundary) => boundary.name).join(", ")
        : this.emptyText;

      changedData.push({
        key: "Boundaries",
        oldValue: tempBoundaries,
        newValue: boundaries,
      });
    }

    if (requestObj.comment !== tempRequestObj.comment) {
      changedData.push({
        key: "Comment",
        oldValue: tempRequestObj.comment
          ? tempRequestObj.comment
          : this.emptyText,
        newValue: requestObj.comment,
      });
    }

    if (_.isEqual(requestObj.utilitiesAndInfrastructure, tempRequestObj.utilitiesAndInfrastructure) === false) {
      const utilitiesAndInfrastructure = requestObj.utilitiesAndInfrastructure
        ? requestObj.utilitiesAndInfrastructure
          .map((item) => item.name)
          .join(", ")
        : this.emptyText;
      const tempUtilitiesAndInfrastructure =
        tempRequestObj.utilitiesAndInfrastructure
          ? tempRequestObj.utilitiesAndInfrastructure
            .map((item) => item.name)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Utilities & Infrastructure",
        oldValue: tempUtilitiesAndInfrastructure,
        newValue: utilitiesAndInfrastructure,
      });
    }

    if (requestObj.rentOrSell == 'SELL') {
      if (requestObj.pricePerPerchFormatted !== tempRequestObj.pricePerPerchFormatted) {
        changedData.push({
          key: "Price Per Perch",
          oldValue: tempRequestObj.pricePerPerchFormatted
            ? tempRequestObj.pricePerPerchFormatted
            : this.emptyText,
          newValue: requestObj.pricePerPerchFormatted,
        });
      }

      if (requestObj.totalValueFormatted !== tempRequestObj.totalValueFormatted) {
        changedData.push({
          key: "Total Value",
          oldValue: tempRequestObj.totalValueFormatted
            ? tempRequestObj.totalValueFormatted
            : this.emptyText,
          newValue: requestObj.totalValueFormatted,
        });
      }

      if (requestObj.sellInformation.priceFormatted !== tempRequestObj.sellInformation.priceFormatted) {
        changedData.push({
          key: "Price",
          oldValue: tempRequestObj.sellInformation.priceFormatted
            ? tempRequestObj.sellInformation.priceFormatted
            : this.emptyText,
          newValue: requestObj.sellInformation.priceFormatted,
        });
      }

      if (requestObj.sellInformation.negotiable !== tempRequestObj.sellInformation.negotiable) {
        const negotiable = requestObj.sellInformation.negotiable ? "Yes" : "No";
        const tempNegotiable = tempRequestObj.sellInformation.negotiable
          ? "Yes"
          : "No";

        changedData.push({
          key: "Price Negotiable",
          oldValue: tempNegotiable,
          newValue: negotiable,
        });
      }

      if (requestObj.sellInformation.currencyType !== tempRequestObj.sellInformation.currencyType) {
        const currencyType = requestObj.sellInformation.currencyType
          ? requestObj.sellInformation.currencyType
          : this.emptyText;
        const tempCurrencyType = tempRequestObj.sellInformation.currencyType
          ? tempRequestObj.sellInformation.currencyType
          : this.emptyText;

        changedData.push({
          key: "Currency Type",
          oldValue: tempCurrencyType,
          newValue: currencyType,
        });
      }

      if (requestObj.sellInformation.currencyValueFormatted !== tempRequestObj.sellInformation.currencyValueFormatted) {
        changedData.push({
          key: "Currency Value",
          oldValue: tempRequestObj.sellInformation.currencyValueFormatted
            ? tempRequestObj.sellInformation.currencyValueFormatted
            : this.emptyText,
          newValue: requestObj.sellInformation.currencyValueFormatted,
        });
      }

    } else if (requestObj.rentOrSell == 'RENT') {
      if (requestObj.rentInformation.onlyForeigners !== tempRequestObj.rentInformation.onlyForeigners) {
        const onlyForeigners = requestObj.rentInformation.onlyForeigners
          ? "Yes"
          : "No";
        const tempOnlyForeigners = tempRequestObj.rentInformation.onlyForeigners
          ? "Yes"
          : "No";

        changedData.push({
          key: "Only Foreigners",
          oldValue: tempOnlyForeigners,
          newValue: onlyForeigners,
        });
      }

      if (requestObj.rentInformation.minimumTermMonths !== tempRequestObj.rentInformation.minimumTermMonths) {
        changedData.push({
          key: "Minimum Term (Months)",
          oldValue: tempRequestObj.rentInformation.minimumTermMonths
            ? tempRequestObj.rentInformation.minimumTermMonths
            : this.emptyText,
          newValue: requestObj.rentInformation.minimumTermMonths,
        });
      }

      if (requestObj.rentInformation.rentInAdvanceMonth !== tempRequestObj.rentInformation.rentInAdvanceMonth) {
        changedData.push({
          key: "Rent in Advance (Months)",
          oldValue: tempRequestObj.rentInformation.rentInAdvanceMonth
            ? tempRequestObj.rentInformation.rentInAdvanceMonth
            : this.emptyText,
          newValue: requestObj.rentInformation.rentInAdvanceMonth,
        });
      }

      if (requestObj.rentInformation.securityDepositFormatted !== tempRequestObj.rentInformation.securityDepositFormatted) {
        changedData.push({
          key: "Security Deposit",
          oldValue: tempRequestObj.rentInformation.securityDepositFormatted
            ? tempRequestObj.rentInformation.securityDepositFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.securityDepositFormatted,
        });
      }

      if (requestObj.rentInformation.securityDepositMonths !== tempRequestObj.rentInformation.securityDepositMonths) {
        changedData.push({
          key: "Security Deposit (Months)",
          oldValue: tempRequestObj.rentInformation.securityDepositMonths
            ? tempRequestObj.rentInformation.securityDepositMonths
            : this.emptyText,
          newValue: requestObj.rentInformation.securityDepositMonths,
        });
      }

      if (requestObj.rentInformation.rentFeeFormatted !== tempRequestObj.rentInformation.rentFeeFormatted) {
        changedData.push({
          key: "Rent Fee Amount",
          oldValue: tempRequestObj.rentInformation.rentFeeFormatted
            ? tempRequestObj.rentInformation.rentFeeFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.rentFeeFormatted,
        });
      }

      if (requestObj.rentInformation.negotiable !== tempRequestObj.rentInformation.negotiable) {
        const negotiable = requestObj.rentInformation.negotiable ? "Yes" : "No";
        const tempNegotiable = tempRequestObj.rentInformation.negotiable
          ? "Yes"
          : "No";

        changedData.push({
          key: "Rent Fee Negotiable",
          oldValue: tempNegotiable,
          newValue: negotiable,
        });
      }

      if (requestObj.rentInformation.invoiceFeeFormatted !== tempRequestObj.rentInformation.invoiceFeeFormatted) {
        changedData.push({
          key: "Invoice Fee",
          oldValue: tempRequestObj.rentInformation.invoiceFeeFormatted
            ? tempRequestObj.rentInformation.invoiceFeeFormatted
            : this.emptyText,
          newValue: requestObj.rentInformation.invoiceFeeFormatted,
        });
      }

    }

    if (requestObj.sameAsOwner !== tempRequestObj.sameAsOwner) {
      const sameAsOwner = requestObj.sameAsOwner ? "Yes" : "No";
      const tempSameAsOwner = tempRequestObj.sameAsOwner ? "Yes" : "No";

      changedData.push({
        key: "Contact Person Details for Inspection : Same as Owner",
        oldValue: tempSameAsOwner,
        newValue: sameAsOwner,
      });
    }

    if (requestObj.keyIsAvailable !== tempRequestObj.keyIsAvailable) {
      const requestObjkeyIsAvailable = requestObj.keyIsAvailable
        ? "Yes"
        : this.emptyText;
      const tempRequestObjkeyIsAvailable = tempRequestObj.keyIsAvailable
        ? "Yes"
        : this.emptyText;

      changedData.push({
        key: "Contact Person Details for Inspection : Key is With Us",
        oldValue: tempRequestObjkeyIsAvailable,
        newValue: requestObjkeyIsAvailable,
      });
    }

    if (requestObj.unaccompaniedViewingPermitted !== tempRequestObj.unaccompaniedViewingPermitted) {
      changedData.push({
        key: "Unaccompanied Viewing Permitted",
        oldValue: tempRequestObj.unaccompaniedViewingPermitted
          ? "Yes"
          : this.emptyText,
        newValue: requestObj.unaccompaniedViewingPermitted
          ? "Yes"
          : this.emptyText,
      });
    }

    if (requestObj.inspectionPersonName !== tempRequestObj.inspectionPersonName) {
      changedData.push({
        key: "Inspection Person Name",
        oldValue: tempRequestObj.inspectionPersonName
          ? tempRequestObj.inspectionPersonName
          : this.emptyText,
        newValue: requestObj.inspectionPersonName,
      });
    }

    if (requestObj.inspectionPersonContact !== tempRequestObj.inspectionPersonContact) {
      changedData.push({
        key: "Inspection Person Contact",
        oldValue: tempRequestObj.inspectionPersonContact
          ? tempRequestObj.inspectionPersonContact
          : this.emptyText,
        newValue: requestObj.inspectionPersonContact,
      });
    }

    if (requestObj.inspectionInstruction !== tempRequestObj.inspectionInstruction) {
      changedData.push({
        key: "Inspection Person Instruction",
        oldValue: tempRequestObj.inspectionInstruction
          ? tempRequestObj.inspectionInstruction
          : this.emptyText,
        newValue: requestObj.inspectionInstruction,
      });
    }
       if (requestObj.isLocationCanShare !== tempRequestObj.isLocationCanShare) {
      const isLocationCanShare = requestObj.isLocationCanShare ? "Yes" : "No";
      const tempIsLocationCanShare = tempRequestObj.isLocationCanShare
        ? "Yes"
        : "No";

      changedData.push({
        key: "Is Location Can Share",
        oldValue: tempIsLocationCanShare,
        newValue: isLocationCanShare,
      });
    }

    if (_.isEqual(requestObj.landmarks, tempRequestObj.landmarks) === false) {
      const landmarks =
        requestObj.landmarks.length > 0
          ? requestObj.landmarks
            .map((landmark) => `${landmark.name} : ${landmark.distance}`)
            .join(", ")
          : this.emptyText;
      const tempLandmarks =
        tempRequestObj.landmarks.length > 0
          ? tempRequestObj.landmarks
            .map((landmark) => `${landmark.name} : ${landmark.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Landmarks",
        oldValue: tempLandmarks,
        newValue: landmarks,
      });
    }

    if (_.isEqual(requestObj.towns, tempRequestObj.towns) === false) {
      const towns =
        requestObj.towns.length > 0
          ? requestObj.towns
            .map((town) => `${town.name} : ${town.distance}`)
            .join(", ")
          : this.emptyText;
      const tempTowns =
        tempRequestObj.towns.length > 0
          ? tempRequestObj.towns
            .map((town) => `${town.name} : ${town.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Towns",
        oldValue: tempTowns,
        newValue: towns,
      });
    }

    if (_.isEqual(requestObj.busStops, tempRequestObj.busStops) === false) {
      const busStops =
        requestObj.busStops.length > 0
          ? requestObj.busStops
            .map((busStop) => `${busStop.name} : ${busStop.distance}`)
            .join(", ")
          : this.emptyText;
      const tempBusStops =
        tempRequestObj.busStops.length > 0
          ? tempRequestObj.busStops
            .map((busStop) => `${busStop.name} : ${busStop.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Bus Stops",
        oldValue: tempBusStops,
        newValue: busStops,
      });
    }

    if (
      _.isEqual(requestObj.railwayStations, tempRequestObj.railwayStations) ===
      false
    ) {
      const railwayStations =
        requestObj.railwayStations.length > 0
          ? requestObj.railwayStations
            .map((stations) => `${stations.name} : ${stations.distance}`)
            .join(", ")
          : this.emptyText;
      const tempRailwayStations =
        tempRequestObj.railwayStations.length > 0
          ? tempRequestObj.railwayStations
            .map((stations) => `${stations.name} : ${stations.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Railway Stations",
        oldValue: tempRailwayStations,
        newValue: railwayStations,
      });
    }

    if (
      _.isEqual(requestObj.metroStations, tempRequestObj.metroStations) ===
      false
    ) {
      const metroStations =
        requestObj.metroStations.length > 0
          ? requestObj.metroStations
            .map((stations) => `${stations.name} : ${stations.distance}`)
            .join(", ")
          : this.emptyText;
      const tempMetroStations =
        tempRequestObj.metroStations.length > 0
          ? tempRequestObj.metroStations
            .map((stations) => `${stations.name} : ${stations.distance}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Metro Stations",
        oldValue: tempMetroStations,
        newValue: metroStations,
      });
    }

    if (requestObj.uniqueSellingProposition !== tempRequestObj.uniqueSellingProposition) {
      changedData.push({
        key: "Unique Selling Proposition",
        oldValue: tempRequestObj.uniqueSellingProposition
          ? tempRequestObj.uniqueSellingProposition
          : this.emptyText,
        newValue: requestObj.uniqueSellingProposition,
      });
    }

    if (requestObj.technicalBrandedFeatures !== tempRequestObj.technicalBrandedFeatures) {
      changedData.push({
        key: "Technical Branded Features",
        oldValue: tempRequestObj.technicalBrandedFeatures
          ? tempRequestObj.technicalBrandedFeatures
          : this.emptyText,
        newValue: requestObj.technicalBrandedFeatures,
      });
    }

    if (requestObj.aestheticDesignFeatures !== tempRequestObj.aestheticDesignFeatures) {
      changedData.push({
        key: "Aesthetic Design Features",
        oldValue: tempRequestObj.aestheticDesignFeatures
          ? tempRequestObj.aestheticDesignFeatures
          : this.emptyText,
        newValue: requestObj.aestheticDesignFeatures,
      });
    }

    if (requestObj.inspectionArrangements !== tempRequestObj.inspectionArrangements) {
      changedData.push({
        key: "Inspection Arrangements",
        oldValue: tempRequestObj.inspectionArrangements
          ? tempRequestObj.inspectionArrangements
          : this.emptyText,
        newValue: requestObj.inspectionArrangements,
      });
    }

       if (_.isEqual(requestObj.data.promotionItems, tempRequestObj.data.promotionItems) === false) {
      const promotionItem =
        requestObj.data.promotionItems.length > 0
          ? requestObj.data.promotionItems
            .map((promotionItem) => `${promotionItem.name} : ${promotionItem.description}`)
            .join(", ")
          : this.emptyText;
      const tempPromotionItem = (tempRequestObj.data.promotionItems && 
        tempRequestObj.data.promotionItems.length > 0)
        
          ? tempRequestObj.data.promotionItems
            .map((promotionItems) => `${promotionItems.name} : ${promotionItems.description}`)
            .join(", ")
          : this.emptyText;

      changedData.push({
        key: "Promotion Items",
        oldValue: tempPromotionItem,
        newValue: promotionItem ,
      });
    }



    if (requestObj.description !== tempRequestObj.description) {
      changedData.push({
        key: "Comment",
        oldValue: tempRequestObj.description
          ? tempRequestObj.description
          : this.emptyText,
        newValue: requestObj.description,
      });
    }



    return changedData;

  }
}

export default PropertyValidation;
