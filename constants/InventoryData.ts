export interface InventoryItem {
  id: number;
  itemName: string;
  description: string;
  detailedDescription: string;
  images: string[];
  status: 'Active' | 'Pending' | 'Completed' | 'Not Scheduled';
  category: string;
  caseNumber: string;
  location: string;
  dateAdded: string;
  estimatedValue: number;
  startingBid?: number;
  currentHighestBid?: number;
  minimumIncrement?: number;
  totalBids?: number;
  auctionStartDate?: string;
  auctionStartTime?: string;
  endingDate?: string;
  endingTime?: string;
  winner?: {
    name: string;
    bidAmount: number;
    contactInfo: string;
    paymentStatus: 'Pending' | 'Paid' | 'Overdue';
    paymentDate?: string;
    collectionStatus: 'Pending' | 'Collected' | 'Overdue';
    collectionDate?: string;
  };
  seller: {
    name: string;
    contactInfo: string;
    rating: number;
    verified: boolean;
  };
  specifications: {
    name: string;
    value: string;
  }[];
  bidHistory: {
    bidder: string;
    amount: number;
    time: string;
    status: 'Winning' | 'Outbid';
  }[];
  documents: {
    name: string;
    type: string;
    url: string;
  }[];
  inspections: {
    date: string;
    time: string;
    inspectorName: string;
    inspectorContact: string;
    purpose: string;
    status: 'Scheduled' | 'Completed' | 'Cancelled';
    notes?: string;
  }[];
  yardOperations: {
    storageLocation: string;
    storageFee: number;
    handlingInstructions: string;
    securityLevel: 'Low' | 'Medium' | 'High';
    releaseInstructions?: string;
  };
  financialSummary?: {
    finalSalePrice: number;
    buyerPremium: number;
    sellerCommission: number;
    storageFees: number;
    handlingFees: number;
    netProceeds: number;
    taxes: number;
  };
  condition: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  reservePrice?: number;
  fees: {
    buyerPremium: number;
    processingFee: number;
    storageFeePerDay: number;
  };
  paymentDeadline?: string;
  collectionDeadline?: string;
  releaseAuthorization?: {
    authorizedBy: string;
    authorizationDate: string;
    releaseDate?: string;
    releasedBy?: string;
    releaseNotes?: string;
  };
}

export const inventoryItems: InventoryItem[] = [
  {
    id: 82,
    itemName: "Honda Civic",
    description: "Red sedan, 2018 model",
    detailedDescription: "Well-maintained 2018 Honda Civic in excellent condition. This vehicle has been regularly serviced and comes with complete maintenance records. Currently live at auction with active bidding.",
    images: [
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png",
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png",
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"
    ],
    status: "Active",
    category: "Vehicle",
    caseNumber: "CV-2024-001",
    location: "Colombo Auction House",
    dateAdded: "2024-01-15",
    estimatedValue: 2800000,
    startingBid: 2500000,
    currentHighestBid: 2750000,
    minimumIncrement: 50000,
    totalBids: 12,
    auctionStartDate: "2024-02-01",
    auctionStartTime: "10:00 AM",
    endingDate: "2024-02-15",
    endingTime: "5:00 PM",
    seller: {
      name: "John Silva",
      contactInfo: "john.silva@email.com",
      rating: 4.8,
      verified: true
    },
    specifications: [
      { name: "Engine", value: "1.8L 4-cylinder" },
      { name: "Transmission", value: "CVT Automatic" },
      { name: "Mileage", value: "45,000 km" },
      { name: "Fuel Type", value: "Petrol" },
      { name: "Color", value: "Red" },
      { name: "Year", value: "2018" }
    ],
    bidHistory: [
      { bidder: "User123", amount: 2750000, time: "2 hours ago", status: "Winning" },
      { bidder: "AutoBuyer", amount: 2700000, time: "4 hours ago", status: "Outbid" },
      { bidder: "CarLover", amount: 2650000, time: "1 day ago", status: "Outbid" }
    ],
    documents: [
      { name: "Vehicle Registration", type: "PDF", url: "/docs/registration.pdf" },
      { name: "Service Records", type: "PDF", url: "/docs/service.pdf" },
      { name: "Insurance Documents", type: "PDF", url: "/docs/insurance.pdf" }
    ],
    condition: "Excellent",
    reservePrice: 2600000,
    fees: {
      buyerPremium: 10,
      processingFee: 25000,
      storageFeePerDay: 500
    },
    inspections: [
      {
        date: "2025-08-30",
        time: "10:00 AM",
        inspectorName: "Kumar Perera",
        inspectorContact: "kumar.perera@gmail.com",
        purpose: "Pre-auction condition assessment",
        status: "Completed",
        notes: "Vehicle in excellent condition, minor wear on tires"
      },
      {
        date: "2025-09-02",
        time: "2:00 PM",
        inspectorName: "ABC Motors Team",
        inspectorContact: "info@abcmotors.lk",
        purpose: "Purchase consideration inspection",
        status: "Scheduled"
      }
    ],
    yardOperations: {
      storageLocation: "Warehouse A - Bay 12",
      storageFee: 15000,
      handlingInstructions: "Use forklift for movement, check tire pressure monthly",
      securityLevel: "High",
      releaseInstructions: "Verify payment and ID before release"
    }
  },
  {
    id: 2,
    itemName: "Toyota Corolla",
    description: "White sedan, 2020 model",
    detailedDescription: "This item is currently under review for auction scheduling. All documentation is being prepared and verification processes are ongoing. Awaiting final inspection clearance.",
    images: [
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png",
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"
    ],
    status: "Pending",
    category: "Vehicle",
    caseNumber: "CV-2024-002",
    location: "Kandy Branch",
    dateAdded: "2024-01-20",
    estimatedValue: 3200000,
    seller: {
      name: "Maria Fernando",
      contactInfo: "maria.fernando@email.com",
      rating: 4.5,
      verified: true
    },
    specifications: [
      { name: "Engine", value: "1.8L 4-cylinder" },
      { name: "Transmission", value: "Manual" },
      { name: "Mileage", value: "30,000 km" },
      { name: "Fuel Type", value: "Petrol" },
      { name: "Color", value: "White" },
      { name: "Year", value: "2020" }
    ],
    bidHistory: [],
    documents: [
      { name: "Vehicle Registration", type: "PDF", url: "/docs/registration2.pdf" },
      { name: "Pending Verification", type: "PDF", url: "/docs/pending.pdf" }
    ],
    condition: "Good",
    fees: {
      buyerPremium: 10,
      processingFee: 25000,
      storageFeePerDay: 500
    },
    inspections: [
      {
        date: "2025-08-31",
        time: "9:00 AM",
        inspectorName: "Technical Inspector - David Kumar",
        inspectorContact: "david.kumar@inspection.lk",
        purpose: "Legal clearance verification",
        status: "Scheduled"
      },
      {
        date: "2025-09-01",
        time: "11:00 AM",
        inspectorName: "Interested Buyer - CarMax",
        inspectorContact: "inspect@carmax.lk",
        purpose: "Pre-auction inspection",
        status: "Scheduled"
      }
    ],
    yardOperations: {
      storageLocation: "Warehouse B - Bay 5",
      storageFee: 12000,
      handlingInstructions: "Standard vehicle handling, check engine weekly",
      securityLevel: "Medium",
      releaseInstructions: "Pending legal clearance approval"
    }
  },
  {
    id: 3,
    itemName: "Diamond Ring",
    description: "18K gold ring with diamonds",
    detailedDescription: "Exquisite 18K gold ring featuring a center diamond surrounded by smaller diamonds. This piece was successfully auctioned and payment has been collected. Ready for release to winner.",
    images: [
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png",
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png",
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"
    ],
    status: "Completed",
    category: "Jewelry",
    caseNumber: "JW-2024-001",
    location: "Colombo Auction House",
    dateAdded: "2023-12-01",
    estimatedValue: 450000,
    startingBid: 350000,
    currentHighestBid: 485000,
    minimumIncrement: 25000,
    totalBids: 18,
    auctionStartDate: "2023-12-15",
    auctionStartTime: "2:00 PM",
    endingDate: "2023-12-20",
    endingTime: "4:00 PM",
    winner: {
      name: "Sarah Johnson",
      bidAmount: 485000,
      contactInfo: "sarah.j@email.com",
      paymentStatus: "Paid",
      paymentDate: "2023-12-21",
      collectionStatus: "Pending",
      collectionDate: undefined
    },
    seller: {
      name: "Gems & Co",
      contactInfo: "info@gemsco.lk",
      rating: 4.9,
      verified: true
    },
    specifications: [
      { name: "Metal", value: "18K Gold" },
      { name: "Center Stone", value: "1.2ct Diamond" },
      { name: "Side Stones", value: "0.8ct Total" },
      { name: "Ring Size", value: "7" },
      { name: "Certification", value: "GIA Certified" }
    ],
    bidHistory: [
      { bidder: "Sarah Johnson", amount: 485000, time: "Final bid", status: "Winning" },
      { bidder: "JewelryLover", amount: 460000, time: "2 min before close", status: "Outbid" },
      { bidder: "DiamondCollector", amount: 435000, time: "5 min before close", status: "Outbid" }
    ],
    documents: [
      { name: "GIA Certificate", type: "PDF", url: "/docs/gia_cert.pdf" },
      { name: "Appraisal Report", type: "PDF", url: "/docs/appraisal.pdf" },
      { name: "Payment Receipt", type: "PDF", url: "/docs/payment_receipt.pdf" }
    ],
    condition: "Excellent",
    reservePrice: 400000,
    fees: {
      buyerPremium: 15,
      processingFee: 15000,
      storageFeePerDay: 100
    },
    paymentDeadline: "2023-12-22",
    collectionDeadline: "2023-12-27",
    inspections: [
      {
        date: "2023-12-10",
        time: "3:00 PM",
        inspectorName: "Jewelry Appraiser - Ms. Priya",
        inspectorContact: "priya@jewelryappraise.lk",
        purpose: "Authentication and valuation",
        status: "Completed",
        notes: "Authentic 18K gold with certified diamonds. Excellent condition."
      }
    ],
    yardOperations: {
      storageLocation: "Secure Vault - Section C",
      storageFee: 2000,
      handlingInstructions: "High-value item, requires manager approval for access",
      securityLevel: "High",
      releaseInstructions: "Verify payment receipt and valid ID before release"
    },
    financialSummary: {
      finalSalePrice: 485000,
      buyerPremium: 72750,
      sellerCommission: 48500,
      storageFees: 2000,
      handlingFees: 5000,
      netProceeds: 429250,
      taxes: 48500
    },
    releaseAuthorization: {
      authorizedBy: "Manager - Sunil Perera",
      authorizationDate: "2023-12-21",
      releaseDate: undefined,
      releasedBy: undefined,
      releaseNotes: "Payment verified, awaiting collection by winner"
    }
  },
  {
    id: 4,
    itemName: "Rolex Watch",
    description: "Luxury wristwatch",
    detailedDescription: "Authentic Rolex Submariner in excellent condition. This timepiece has been verified for authenticity and is currently live for bidding with strong interest from collectors.",
    images: [
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png",
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"
    ],
    status: "Active",
    category: "Jewelry",
    caseNumber: "JW-2024-002",
    location: "Colombo Auction House",
    dateAdded: "2024-01-10",
    estimatedValue: 1200000,
    startingBid: 950000,
    currentHighestBid: 1150000,
    minimumIncrement: 50000,
    totalBids: 8,
    auctionStartDate: "2024-01-25",
    auctionStartTime: "3:00 PM",
    endingDate: "2024-02-10",
    endingTime: "6:00 PM",
    seller: {
      name: "Luxury Timepieces Ltd",
      contactInfo: "sales@luxurytime.lk",
      rating: 4.7,
      verified: true
    },
    specifications: [
      { name: "Brand", value: "Rolex" },
      { name: "Model", value: "Submariner" },
      { name: "Movement", value: "Automatic" },
      { name: "Case Material", value: "Stainless Steel" },
      { name: "Water Resistance", value: "300m" },
      { name: "Year", value: "2019" }
    ],
    bidHistory: [
      { bidder: "WatchCollector", amount: 1150000, time: "30 min ago", status: "Winning" },
      { bidder: "TimepieceFan", amount: 1100000, time: "2 hours ago", status: "Outbid" },
      { bidder: "LuxuryBuyer", amount: 1050000, time: "5 hours ago", status: "Outbid" }
    ],
    documents: [
      { name: "Authenticity Certificate", type: "PDF", url: "/docs/rolex_auth.pdf" },
      { name: "Service History", type: "PDF", url: "/docs/service_history.pdf" }
    ],
    condition: "Excellent",
    reservePrice: 1000000,
    fees: {
      buyerPremium: 12,
      processingFee: 20000,
      storageFeePerDay: 200
    },
    inspections: [
      {
        date: "2025-08-29",
        time: "1:00 PM",
        inspectorName: "Watch Expert - Mr. Rathnayake",
        inspectorContact: "expert@watchauth.lk",
        purpose: "Authenticity verification",
        status: "Completed",
        notes: "Confirmed authentic Rolex with original components"
      },
      {
        date: "2025-09-03",
        time: "4:00 PM",
        inspectorName: "Potential Buyer - Time Collectors",
        inspectorContact: "info@timecollectors.lk",
        purpose: "Pre-purchase inspection",
        status: "Scheduled"
      }
    ],
    yardOperations: {
      storageLocation: "Secure Vault - Section A",
      storageFee: 5000,
      handlingInstructions: "High-value timepiece, handle with care, maintain temperature control",
      securityLevel: "High",
      releaseInstructions: "Manager approval required for access and release"
    }
  },
  {
    id: 5,
    itemName: "Mountain Bike",
    description: "All-terrain bike",
    detailedDescription: "High-quality mountain bike suitable for all terrains. This item has not yet been scheduled for auction and is currently undergoing initial assessment and documentation preparation.",
    images: [
      "https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"
    ],
    status: "Not Scheduled",
    category: "General",
    caseNumber: "GN-2024-001",
    location: "Galle Branch",
    dateAdded: "2024-01-25",
    estimatedValue: 180000,
    seller: {
      name: "Sports Equipment Store",
      contactInfo: "info@sportsstore.lk",
      rating: 4.3,
      verified: false
    },
    specifications: [
      { name: "Brand", value: "Trek" },
      { name: "Model", value: "Mountain Series X5" },
      { name: "Frame Material", value: "Aluminum" },
      { name: "Wheel Size", value: "29 inch" },
      { name: "Gears", value: "21-speed" },
      { name: "Condition", value: "Used - Good" }
    ],
    bidHistory: [],
    documents: [
      { name: "Purchase Receipt", type: "PDF", url: "/docs/bike_receipt.pdf" },
      { name: "Specification Sheet", type: "PDF", url: "/docs/bike_specs.pdf" }
    ],
    condition: "Good",
    fees: {
      buyerPremium: 8,
      processingFee: 10000,
      storageFeePerDay: 200
    },
    inspections: [
      {
        date: "2025-09-05",
        time: "10:00 AM",
        inspectorName: "Technical Assessor - Bike Expert Lanka",
        inspectorContact: "assess@bikeexpert.lk",
        purpose: "Condition assessment for auction listing",
        status: "Scheduled"
      }
    ],
    yardOperations: {
      storageLocation: "Open Storage - Section D",
      storageFee: 3000,
      handlingInstructions: "Standard handling, check tire pressure and chain lubrication weekly",
      securityLevel: "Low",
      releaseInstructions: "Standard release procedure after verification"
    }
  }
];

export const getInventoryItemById = (id: number): InventoryItem | undefined => {
  return inventoryItems.find(item => item.id === id);
};

export const getInventoryItemsByStatus = (status: string): InventoryItem[] => {
  return inventoryItems.filter(item => item.status === status);
};

export const getInventoryItemsByCategory = (category: string): InventoryItem[] => {
  return inventoryItems.filter(item => item.category === category);
};
