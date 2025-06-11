export const buyerActions = [
    { action: "Called", color: "pink" },
    { action: "Link Shared", color: "#880E4F" },
    { action: "Visit", color: "blue" },
    { action: "No interest", color: "#DD2C00" },
    { action: "Offer", color: "purple" },
    { action: "Agreed to buy", color: "#004D40" },
    { action: "Declined", color: "orange" },
    { action: "Complained", color: "red" },
    // { action: "Call Recording", color: "green" },
];

export const sellerActions =  [
    { action: "Called", color: "pink" },
    { action: "Offer decline", color: "#FFA602" },
    { action: "Close", color: "#6F1220" },
    { action: "Visit", color: "blue" },
    { action: "Non Exclusive Agreed", color: "#740DB8" },
    { action: "Exclusive Agreed", color: "#007427" },
    { action: "Terms shared", color: "#0277BD" },
    { action: "Document shared", color: "#33196E" },
    // { action: "Call Recording", color: "green" },
  ];


  export const selfActions = {
    FRANCHISEE: [
      { action: "Inspection", color: "blue" },
      { action: "Call Seller", color: "teal" },
      { action: "Documents Collected", color: "deep-purple" },
      { action: "Promo", color: "pink" },
      { action: "Call Buyer", color: "#FF8F00" },
      { action: "Documents Requested", color: "brown" },
      { action: "Information Requested", color: "#0277BD" },
      { action: "Terms shared", color: "orange" },
    ],
    MANAGER: [
      { action: "Call Franchisee", color: "blue" },
      { action: "Call Seller", color: "teal" },
      { action: "Call Buyer", color: "#FF8F00" },
      { action: "Documents Collected", color: "deep-purple" },
      { action: "Call TC", color: "#D84315" },
    ],
    CEO: [
      { action: "Call Franchisee", color: "blue" },
      { action: "Call Seller", color: "teal" },
      { action: "Call Buyer", color: "#FF8F00" },
      { action: "Documents Collected", color: "deep-purple" },
      { action: "Call TC", color: "#D84315" },
      
    ],
    SUPER_ADMIN: [],
    STAFF_GENERAL: [],
    TC: [
      { action: "Call Seller", color: "teal" },
      { action: "Call Buyer", color: "#FF8F00" },
      { action: "Call Attorney", color: "blue" },
      { action: "Documents Collected", color: "deep-purple" },
      { action: "Transaction Completed", color: "green" },
      { action: "Call Manager", color: "blue" },
    ],
    BDE: [],
    DATA_ENTRY: [],
  };
