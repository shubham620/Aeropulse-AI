const flights = [
  {
    id: 1,
    flight: "AI204",

    from: "London",
    to: "Dubai",

    path: [
      [51.50, -0.12],
      [41.00, 28.97],
      [25.20, 55.27],
    ],

    status: "NORMAL",
  },

  {
    id: 2,
    flight: "BA918",

    from: "New York",
    to: "Paris",

    path: [
      [40.71, -74.00],
      [48.85, 2.35],
    ],

    status: "SAFE",
  },

  {
    id: 3,
    flight: "JL302",

    from: "Tokyo",
    to: "Singapore",

    path: [
      [35.67, 139.65],
      [1.35, 103.82],
    ],

    status: "NORMAL",
  },
];

export default flights;