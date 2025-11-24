
const sampleProperties = [
  { id:1, ownerEmail: "owner1@example.com", title:"Luxury 3BHK", price:45000, location:"Sialkot", type:"apartment", bedrooms:3, image:"../img/property1.jpeg", description:"Spacious 3BHK close to metro.", amenities:["Gym","Parking","24x7 Security"]},
  { id:2, ownerEmail: "owner2@example.com", title:"Cozy 1BHK near Clifton", price:20000, location:"Karachi", type:"apartment", bedrooms:1, image:"../img/property2.jpg", description:"Bright one bedroom with balcony.", amenities:["Parking"]},
  { id:3, ownerEmail: "owner3@example.com", title:"Family House Gulberg", price:60000, location:"Lahore", type:"house", bedrooms:4, image:"../img/property3.jpg", description:"Large garden and parking.", amenities:["Garden","Parking"]},
  { id:4, ownerEmail: "owner1@example.com", title:"Studio Room Saddar", price:12000, location:"Karachi", type:"room", bedrooms:1, image:"../img/property4.jpg", description:"Affordable studio ideal for students.", amenities:["Internet"]},
  { id:5, ownerEmail: "owner4@example.com", title:"Sea-view 2BHK", price:55000, location:"Karachi", type:"apartment", bedrooms:2, image:"../img/property5.jpg", description:"Balcony with sea view.", amenities:["Balcony","Parking"]},
  { id:6, ownerEmail: "owner5@example.com", title:"Downtown Office Space", price:80000, location:"Islamabad", type:"house", bedrooms:0, image:"../img/property6.jpg", description:"Commercial property ideal for office.", amenities:["Parking","AC"]},
  { id:7, ownerEmail: "owner6@example.com", title:"Modern 2BHK Near Market", price:35000, location:"Murree", type:"apartment", bedrooms:2, image:"../img/property7.jpg", description:"Close to market and transport.", amenities:["Gym"]},
  { id:8, ownerEmail: "owner2@example.com", title:"Penthouse with Terrace", price:120000, location:"Quetta", type:"apartment", bedrooms:4, image:"../img/property8.jpg", description:"Luxury penthouse with terrace.", amenities:["Terrace","Parking","Gym"]},
  { id:9, ownerEmail: "owner7@example.com", title:"Small Room for Rent", price:8000, location:"Lahore", type:"room", bedrooms:1, image:"../img/property9.jpg", description:"Shared kitchen available.", amenities:[]},
  { id:10, ownerEmail: "owner8@example.com", title:"Suburban Family Home", price:40000, location:"Hyderabad", type:"house", bedrooms:3, image:"../img/property10.jpg", description:"Quiet neighborhood.", amenities:["Garden","Parking"]},
  { id:11, ownerEmail: "owner9@example.com", title:"Budget 2BHK", price:22000, location:"Peshawar", type:"apartment", bedrooms:2, image:"../img/property11.jpg", description:"Affordable, near bus stop.", amenities:["Parking"]},
  { id:12, ownerEmail: "owner7@example.com", title:"Luxury Villa with Pool", price:250000, location:"Islamabad", type:"house", bedrooms:6, image:"../img/property12.jpg", description:"Private pool and garden.", amenities:["Pool","Garden","Parking"]}
];

function loadProperties(){
  const stored = localStorage.getItem('rentease_properties');
  if(stored) {
    try { return JSON.parse(stored); } catch(e){}
  }

  const seeded = sampleProperties.map(p=> ({...p}));
  localStorage.setItem('rentease_properties', JSON.stringify(seeded));
  return seeded;
}

function saveProperties(arr){
  localStorage.setItem('rentease_properties', JSON.stringify(arr));
}
