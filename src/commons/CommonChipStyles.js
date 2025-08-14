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
    STAFF_GENERAL: [
      { action: "Ads removed", color: "blue" },
      { action: "Ads published", color: "teal" },
      { action: "Ads modified", color: "#FF8F00" },
    ],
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

  
export const callTypes = [
  {
    shortName: "T- New Ref ID",   
    type: "New buyer with reference ad ID",
    color: "#2B6EF6" 
  },
  {
    shortName: "T- New Req", 
    type: "New buyer with requirement",
    color: "#2B6EF6"  
  },
  {
    shortName: "T- Follow up",    
    type: "Follow up call - buyer",
    color: "#2B6EF6"  
  },
  {
    shortName: "L- Follow up", 
    type: "Follow up call - seller",
    color: "#F62B9A"  
  },
  {
    shortName: "L- New: Sell",  
    type: "New seller listing - sell property",
    color: "#F62B9A"  
  },
  {
    shortName: "L- New: Rent",   
    type: "New seller listing - rent property",
    color: "#F62B9A"  
  },
  {
    shortName: "L- Exist: Sell",    
    type: "Existing seller listing - sell property",
    color: "#F62B9A"  
  },
  {
    shortName: "L- Exist: Rent",   
    type: "Existing seller listing - rent property",
    color: "#F62B9A"  
  },
  {
    shortName: "O- Follow up",    
    type: "Follow up - property related",
    color: "#D57207"  
  },
  {
    shortName: "Close case",   
    type: "Close the case (note about the reason)",
    color: "#8D0505"  
  }
];

