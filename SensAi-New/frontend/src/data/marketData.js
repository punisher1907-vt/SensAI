// ===============================
// 1) src/data/marketData.js
// ===============================
// Static demo dataset for first 5 domains:
// - Automation Testing
// - Blockchain
// - Business Analyst
// - Cloud Computing
// - Data Science
//
// Notes:
// - Salary is in LPA (India)
// - hiringLastYearMonthly is month-wise hires count (demo numbers)
// - inDemandSkills is optional (nice for UI)


export const marketData = {
"Automation Testing": {
salaryLPA: { min: 3.5, avg: 6.5, max: 12 },
hiringLastYearMonthly: {
Jan: 820,
Feb: 760,
Mar: 910,
Apr: 870,
May: 940,
Jun: 980,
Jul: 1020,
Aug: 960,
Sep: 1100,
Oct: 1180,
Nov: 1210,
Dec: 1260,
},
inDemandSkills: [
"Selenium",
"Cypress",
"Playwright",
"API Testing",
"Postman",
"JMeter",
"TestNG",
"CI/CD",
"Git",
],
},


"Blockchain": {
salaryLPA: { min: 6, avg: 12, max: 28 },
hiringLastYearMonthly: {
Jan: 140,
Feb: 155,
Mar: 170,
Apr: 165,
May: 180,
Jun: 210,
Jul: 240,
Aug: 230,
Sep: 260,
Oct: 290,
Nov: 310,
Dec: 330,
},
inDemandSkills: [
"Solidity",
"Smart Contracts",
"Ethereum",
"Web3.js",
"Ethers.js",
"Hardhat",
"Truffle",
"Security Auditing",
"DeFi",
],
},


"Business Analyst": {
salaryLPA: { min: 4, avg: 8, max: 18 },
hiringLastYearMonthly: {
Jan: 980,
Feb: 940,
Mar: 1010,
Apr: 990,
May: 1060,
Jun: 1100,
Jul: 1170,
Aug: 1140,
Sep: 1250,
Oct: 1320,
Nov: 1380,
Dec: 1420,
},
inDemandSkills: [
"Requirement Gathering",
"BRD",
"FRD",
"Stakeholder Management",
"SQL",
"Excel",
"Power BI",
"JIRA",
"Agile",
],
},

"Cloud Computing": {
salaryLPA: { min: 5, avg: 10, max: 24 },
hiringLastYearMonthly: {
Jan: 720,
Feb: 690,
Mar: 760,
Apr: 740,
May: 810,
Jun: 880,
Jul: 950,
Aug: 920,
Sep: 1040,
Oct: 1120,
Nov: 1180,
Dec: 1240,
},
inDemandSkills: [
"AWS",
"Azure",
"GCP",
"Docker",
"Kubernetes",
"Terraform",
"Linux",
"Networking",
"Cloud Security",
],
},


"Data Science": {
salaryLPA: { min: 6, avg: 12.5, max: 30 },
hiringLastYearMonthly: {
Jan: 610,
Feb: 590,
Mar: 640,
Apr: 620,
May: 690,
Jun: 740,
Jul: 810,
Aug: 780,
Sep: 880,
Oct: 960,
Nov: 1020,
Dec: 1100,
},
inDemandSkills: [
"Python",
"Machine Learning",
"Pandas",
"NumPy",
"Scikit-learn",
"Deep Learning",
"NLP",
"SQL",
"Power BI",
],
},
};