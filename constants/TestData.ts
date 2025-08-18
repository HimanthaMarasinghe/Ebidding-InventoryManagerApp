  interface itemCardProps {
    id: number;
    itemName: string;
    description: string;
    image: string; 
    status: string;
    category: string;
  }

export const testItmes: itemCardProps[] = [
  { id: 1, itemName: "Honda Civic", description: "Red sedan, 2018 model", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Active", category: "Vehicle" },
  { id: 2, itemName: "Toyota Corolla", description: "White sedan, 2020 model", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Pending", category: "Vehicle" },
  { id: 3, itemName: "Diamond Ring", description: "18K gold ring with diamonds", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Completed", category: "Jewelry" },
  { id: 4, itemName: "Rolex Watch", description: "Luxury wristwatch", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Active", category: "Jewelry" },
  { id: 5, itemName: "Mountain Bike", description: "All-terrain bike", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Not Scheduled", category: "General" },
  { id: 6, itemName: "Laptop", description: "Intel i7, 16GB RAM", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Pending", category: "General" },
  { id: 7, itemName: "BMW X5", description: "SUV, black color", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Ending Soon", category: "Vehicle" },
  { id: 8, itemName: "Gold Necklace", description: "22K gold necklace", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Active", category: "Jewelry" },
  { id: 9, itemName: "iPhone 14", description: "128GB, black", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Completed", category: "General" },
  { id: 10, itemName: "Honda Bike", description: "Red motorbike", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Pending", category: "Vehicle" },
  { id: 11, itemName: "Diamond Earrings", description: "Pair of earrings", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Active", category: "Jewelry" },
  { id: 12, itemName: "Desk Chair", description: "Ergonomic office chair", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Not Scheduled", category: "General" },
  { id: 13, itemName: "Toyota Hilux", description: "White pickup truck", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Ending Soon", category: "Vehicle" },
  { id: 14, itemName: "Gold Bracelet", description: "18K gold bracelet", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Pending", category: "Jewelry" },
  { id: 15, itemName: "Camera", description: "Canon DSLR", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Completed", category: "General" },
  { id: 16, itemName: "Kia Sportage", description: "SUV, blue color", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Active", category: "Vehicle" },
  { id: 17, itemName: "Diamond Pendant", description: "18K gold pendant with diamond", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Ending Soon", category: "Jewelry" },
  { id: 18, itemName: "Tablet", description: "iPad Air", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Pending", category: "General" },
  { id: 19, itemName: "Ford Ranger", description: "Pickup truck, grey", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Active", category: "Vehicle" },
  { id: 20, itemName: "Silver Ring", description: "Sterling silver ring", image: "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png", status: "Completed", category: "Jewelry" },
];

interface inspecProps {
    name: string;
    nic: string;
    date: Date;
    to: Date;
    items?: string[];
}

export const testInspections: inspecProps[] = [
  { name: "Alice Smith", nic: "901234567V", date: new Date(2025, 7, 18, 11), to: new Date(2025, 7, 20, 11), items: ["Item A", "Item B"] },
  { name: "Bob Johnson", nic: "921234568V", date: new Date(2025, 7, 19, 12), to: new Date(2025, 7, 21, 12), items: ["Item C"] },
  { name: "Charlie Brown", nic: "931234569V", date: new Date(2025, 7, 20, 13), to: new Date(2025, 7, 22, 13), items: ["Item D", "Item E"] },
  { name: "Diana Prince", nic: "941234560V", date: new Date(2025, 7, 21, 14), to: new Date(2025, 7, 23, 14) },
  { name: "Edward King", nic: "951234561V", date: new Date(2025, 7, 22, 15), to: new Date(2025, 7, 24, 15), items: ["Item F"] },
  { name: "Fiona White", nic: "961234562V", date: new Date(2025, 7, 23, 11), to: new Date(2025, 7, 25, 11), items: ["Item G", "Item H"] },
  { name: "George Martin", nic: "971234563V", date: new Date(2025, 7, 24, 12), to: new Date(2025, 7, 26, 12) },
  { name: "Hannah Lee", nic: "981234564V", date: new Date(2025, 7, 25, 13), to: new Date(2025, 7, 27, 13), items: ["Item I"] },
  { name: "Ian Scott", nic: "991234565V", date: new Date(2025, 7, 26, 14), to: new Date(2025, 7, 28, 14), items: ["Item J", "Item K"] },
  { name: "Julia Roberts", nic: "001234566V", date: new Date(2025, 7, 27, 15), to: new Date(2025, 7, 29, 15) },
  { name: "Kevin Hart", nic: "011234567V", date: new Date(2025, 7, 28, 11), to: new Date(2025, 7, 30, 11), items: ["Item L"] },
  { name: "Laura Kim", nic: "021234568V", date: new Date(2025, 7, 29, 12), to: new Date(2025, 7, 31, 12) },
  { name: "Michael Chen", nic: "031234569V", date: new Date(2025, 7, 30, 13), to: new Date(2025, 8, 1, 13), items: ["Item M", "Item N"] },
  { name: "Nina Patel", nic: "041234560V", date: new Date(2025, 7, 31, 14), to: new Date(2025, 8, 2, 14) },
  { name: "Oliver Stone", nic: "051234561V", date: new Date(2025, 8, 1, 15), to: new Date(2025, 8, 3, 15), items: ["Item O"] },
  { name: "Paula Reed", nic: "061234562V", date: new Date(2025, 8, 2, 11), to: new Date(2025, 8, 4, 11), items: ["Item P", "Item Q"] },
  { name: "Quentin Blake", nic: "071234563V", date: new Date(2025, 8, 3, 12), to: new Date(2025, 8, 5, 12) },
  { name: "Rachel Green", nic: "081234564V", date: new Date(2025, 8, 4, 13), to: new Date(2025, 8, 6, 13), items: ["Item R"] },
  { name: "Sam Wilson", nic: "091234565V", date: new Date(2025, 8, 5, 14), to: new Date(2025, 8, 7, 14), items: ["Item S", "Item T"] },
  { name: "Tina Fey", nic: "101234566V", date: new Date(2025, 8, 6, 15), to: new Date(2025, 8, 8, 15) },
];
