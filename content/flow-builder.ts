export interface FlowNodeData {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  type: "start" | "image" | "interactive" | "button" | "product" | "text" | "end";
  title: string;
  body: string;
  keyword?: string;
  price?: string;
  icon: string;
}

export interface FlowEdge {
  from: string;
  to: string;
}

export const flowBuilderContent = {
  ariaLabel: "Sample chatbot flow from a keyword to a purchase",
  sampleLabel: "Sample data",
  panel: {
    title: "Flow blocks",
    subtitle: "Drag a block onto the canvas",
    searchPlaceholder: "Search blocks...",
    groups: [
      {
        label: "MESSAGES",
        items: [
          { name: "Text", icon: "Type" },
          { name: "Image", icon: "Image" },
          { name: "Video", icon: "Video" },
          { name: "File", icon: "File" },
          { name: "Location", icon: "MapPin" },
          { name: "AI reply", icon: "Sparkles" },
        ],
      },
      {
        label: "COLLECT",
        items: [
          { name: "User input", icon: "UserRound" },
          { name: "WhatsApp Flow", icon: "ClipboardList" },
          { name: "Appointment", icon: "CalendarCheck" },
        ],
      },
      {
        label: "INTERACT",
        items: [
          { name: "Buttons", icon: "MousePointerClick" },
          { name: "Template message", icon: "LayoutTemplate" },
        ],
      },
    ],
  },
  toolbar: {
    demoChip: "WhatsApp: Demo number",
    saveLabel: "Save",
    savedLabel: "Saved",
  },
  nodes: [
    {
      id: "N1",
      x: 22,
      y: 232,
      w: 128,
      h: 100,
      type: "start",
      title: "Start flow",
      body: "Store assistant",
      keyword: "shop",
      icon: "Play",
    },
    {
      id: "N2",
      x: 174,
      y: 60,
      w: 128,
      h: 150,
      type: "image",
      title: "Image",
      body: "New arrivals",
      icon: "Image",
    },
    {
      id: "N3",
      x: 174,
      y: 320,
      w: 128,
      h: 130,
      type: "interactive",
      title: "Interactive",
      body: "Welcome! What do you need?",
      icon: "MessagesSquare",
    },
    {
      id: "N4",
      x: 326,
      y: 90,
      w: 128,
      h: 90,
      type: "button",
      title: "Button",
      body: "Browse products",
      icon: "MousePointerClick",
    },
    {
      id: "N5",
      x: 326,
      y: 390,
      w: 128,
      h: 90,
      type: "button",
      title: "Button",
      body: "Track order",
      icon: "MousePointerClick",
    },
    {
      id: "N6",
      x: 478,
      y: 50,
      w: 128,
      h: 170,
      type: "product",
      title: "Product",
      body: "Linen shirt",
      price: "₹1,299",
      icon: "ShoppingBag",
    },
    {
      id: "N7",
      x: 478,
      y: 390,
      w: 128,
      h: 90,
      type: "text",
      title: "Text",
      body: "Share your order number",
      icon: "Type",
    },
    {
      id: "N8",
      x: 630,
      y: 90,
      w: 128,
      h: 90,
      type: "end",
      title: "End button",
      body: "Buy now",
      icon: "CheckCircle2",
    },
    {
      id: "N9",
      x: 630,
      y: 390,
      w: 128,
      h: 90,
      type: "end",
      title: "End button",
      body: "Talk to agent",
      icon: "Headset",
    },
  ] as FlowNodeData[],
  edges: [
    { from: "N1", to: "N2" },
    { from: "N1", to: "N3" },
    { from: "N2", to: "N4" },
    { from: "N3", to: "N5" },
    { from: "N4", to: "N6" },
    { from: "N5", to: "N7" },
    { from: "N6", to: "N8" },
    { from: "N7", to: "N9" },
  ] as FlowEdge[],
  chatPreview: {
    N2: "Here are our new arrivals",
    N6: "Linen shirt, ₹1,299",
    N8: "Great choice! Tap to pay.",
  } as Record<string, string>,
  activePath: ["N1", "N2", "N4", "N6", "N8"],
};
