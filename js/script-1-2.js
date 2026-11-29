const resources = {
  ece1205: {
    notes: "1PhxjtL1EETCbCD1FYFhL7zfLbJjCGbHV",
    books: "1jGkAuGKc-mgb-CYCb3udkgAb8mPF03tw",
    questions: "1BDMV1Bx5uUIkTqahT0zEvxPt0RnC1MJs",
    slides: "1h-vAkYzecYRuaz7J0T-M9KCxqN4cIKEU",
    labs: null,
    labManuals: null,
    materials2k23: null,
  },
  ece1209: {
    notes: "1Vx-ye2uNAByRwt95K6p5uzXarJ7_mdAQ",
    books: "164hYF4LvsRupRXg-wycOOkuxLOkBEe0a",
    questions: "1maBIe67VT2fgVo94DfKmfGDZ0iZhU6Ur",
    slides: "1lOyvFrY1TJWxvMLff7Uk_3komg3m35_h",
    labs: "1yTOBzyIjsLv9gLKDZUWpe8JphJoDH7bf", // ECE 1210
    labManuals: "1mHm-5Oyy0KN41tU8VPvoU9zxBvcPbQdz",
    materials2k23: null,
  },
  ch1209: {
    notes: "1kahBwsrnsq6OGKu5d-PLxXrf6s00WpVE",
    books: "1sTC0ZE6vW8rSxo1RMXuvw4I31GoaBEaK",
    questions: "1ihTCnyQSMDKuEoxtaftOjQ3Uu9DJTsL4",
    slides: "1F8Gc-3b7jKtebbGoIH8dt-EeHcJPUJN4",
    labs: "1gYX90IbTgmdfvU-7hZY2xQLcw5EHKokE", // CH 1210
    labManuals: "1T8aNjAQPpn1Qxmd3A393jfz3ydpu6PmK",
    materials2k23: null,
  },
  math1209: {
    notes: "1zmtCWptQIE6J25Vmv0Lwd3a4k03F4V1P",
    books: "1mpgqNLLk6ibF-hP59YZXg8nrvXZz7jd9",
    questions: "1cUFPrmOzGKiIbN4pFV3B3DDEEoDASgHx",
    slides: null,
    labs: null,
    labManuals: null,
    materials2k23: null,
  },
  cse1209: {
    notes: null,
    books: "1URrhXwJAUr_zK1qRNXiHAuQyP3MbZemO",
    questions: "1pR-zN1qeFuD7nINuli2a9emtkzHNwvXm",
    slides: "1sH6cNZJ5P26-8z26MUFHw36eTcoLCCwt",
    labs: "1bMIky21ClCIxF0C0mQ0z1gZ2kE3jRA_f", // CSE 1210
    labManuals: "1dfWuuhUfYP84J0aVyvctLpF6_XZv4iJz",
    materials2k23: null,
  },
  hum1210: {
    notes: null,
    books: null,
    questions: null,
    slides: null,
    labs: "1zQFbAbtdb2VRqxQJtAnmpj6SI0dG1Y7W",
    labManuals: null,
    materials2k23: null,
  },
  materials2k23: {
    notes: null,
    books: null,
    questions: null,
    slides: null,
    labs: null,
    labManuals: null,
    materials2k23: "1YAvYrXZLTf4h1_LfrPvqQ7Cki9f6Fl5m",
  },
};

initSemesterViewer({
  scriptName: "script-1-2.js",
  resources,
  defaultLabLabel: "Labs (1210)",
  labLabels: {
    ece1209: "Lab (ECE 1210)",
    ch1209: "Lab (CH 1210)",
    cse1209: "Lab (CSE 1210)",
    hum1210: "Lab",
  },
  tabIds: {
    notes: "notesBtn",
    books: "booksBtn",
    questions: "questionsBtn",
    slides: "slidesBtn",
    labManuals: "labManualsBtn",
    labs: "labTabBtn",
    materials2k23: "materials2k23Btn",
  },
});
