
export type Farm = {
    name: string;
    area: string;
    deviceId: string;
    crop: string;
    stage: string;
    daysToHarvest: number;
    moisture: number;
    temperature: number;
    humidity: number;
    status: string;
    alerts: string[];
    image: string;
    imageHint: string;
};

export const farms: Farm[] = [
  {
    name: "Green Valley Farms",
    area: "50 Acres",
    deviceId: "GVF-001",
    crop: "Tomatoes",
    stage: "Flowering",
    daysToHarvest: 45,
    moisture: 55,
    temperature: 28,
    humidity: 60,
    status: "Needs Attention",
    alerts: ["Low Moisture", "High Temperature"],
    image: "https://placehold.co/600x400",
    imageHint: "tomato farm",
  },
  {
    name: "Sunrise Meadows",
    area: "120 Acres",
    deviceId: "SM-007",
    crop: "Corn",
    stage: "Vegetative",
    daysToHarvest: 70,
    moisture: 70,
    temperature: 26,
    humidity: 65,
    status: "Healthy",
    alerts: [],
    image: "https://placehold.co/600x400",
    imageHint: "corn field",
  },
  {
    name: "Riverbend Fields",
    area: "75 Acres",
    deviceId: "RF-003",
    crop: "Potatoes",
    stage: "Tuber Initiation",
    daysToHarvest: 60,
    moisture: 65,
    temperature: 22,
    humidity: 70,
    status: "Healthy",
    alerts: [],
    image: "https://placehold.co/600x400",
    imageHint: "potato field",
  },
];

export const cropTimelines = {
  tomatoes: {
    stages: [
      { name: "Seedling", duration: "2-3 weeks", tasks: ["Water regularly", "Provide ample light", "Check for early pests"] },
      { name: "Vegetative Growth", duration: "3-4 weeks", tasks: ["Transplant to larger pots", "Start regular fertilization", "Prune lower leaves"] },
      { name: "Flowering", duration: "2-3 weeks", tasks: ["Ensure pollination (shake plants gently)", "Monitor for blossom end rot", "Maintain consistent watering"] },
      { name: "Fruiting", duration: "4-6 weeks", tasks: ["Support heavy branches", "Protect from birds", "Check for ripeness"] },
      { name: "Harvest", duration: "Ongoing", tasks: ["Pick ripe tomatoes regularly", "Check for late-season pests"] },
    ]
  },
  corn: {
    stages: [
      { name: "Seedling", duration: "1-2 weeks", tasks: ["Ensure proper spacing", "Protect from birds", "Water consistently"] },
      { name: "Vegetative", duration: "4-6 weeks", tasks: ["Side-dress with nitrogen fertilizer", "Keep free of weeds", "Monitor for corn borers"] },
      { name: "Tasseling/Silking", duration: "1-2 weeks", tasks: ["Ensure good pollination", "Avoid water stress", "Check for earworms"] },
      { name: "Grain Fill", duration: "6-8 weeks", tasks: ["Maintain soil moisture", "Protect from raccoons", "Test kernels for milk stage"] },
      { name: "Harvest", duration: "1-2 weeks", tasks: ["Harvest when kernels are plump and milky", "Dry ears properly for storage"] },
    ]
  },
  potatoes: {
    stages: [
        { name: "Sprouting", duration: "2-4 weeks", tasks: ["Plant seed potatoes", "Ensure well-drained soil"] },
        { name: "Vegetative Growth", duration: "4-6 weeks", tasks: ["Hill soil around plants", "Water consistently", "Fertilize as needed"] },
        { name: "Tuber Initiation", duration: "2-3 weeks", tasks: ["Continue hilling", "Monitor for pests like potato beetles"] },
        { name: "Tuber Bulking", duration: "6-8 weeks", tasks: ["Maintain even moisture", "Watch for signs of blight"] },
        { name: "Harvest", duration: "Varies", tasks: ["Harvest after vines die back", "Cure potatoes before storage"] },
    ]
  }
}
