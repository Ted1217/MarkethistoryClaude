// ============================================================
// TYPES
// ============================================================

export type EventCategory =
  | "political"
  | "geopolitical"
  | "economic"
  | "financial"
  | "technological"
  | "pandemic";

export interface IndexDataPoint {
  year: number;
  sp500: number | null;
  nasdaq: number | null;
}

export interface BearMarket {
  name: string;
  startDate: string;
  endDate: string;
  startYear: number;
  endYear: number;
  peakToTroughDeclinePct: number;
  recoveryDate: string | null;
  durationMonths: number;
}

export interface HistoricalEvent {
  year: number;
  date: string;
  title: string;
  category: EventCategory;
  shortDescription: string;
  longDescription: string;
}

export interface BullMarket {
  name: string;
  startDate: string;
  endDate: string;
  startYear: number;
  endYear: number;
  totalReturnPct: number;
  durationMonths: number;
  drivers: string;
  keyStocks: string[];
}

export interface TechRevolution {
  name: string;
  startYear: number;
  endYear: number;
  description: string;
  keyCompaniesOrInventions: string[];
}

// ============================================================
// CATEGORY COLORS
// ============================================================

export const categoryColors: Record<EventCategory, string> = {
  political: "#60a5fa",
  geopolitical: "#fb923c",
  economic: "#4ade80",
  financial: "#f87171",
  technological: "#22d3ee",
  pandemic: "#facc15",
};

export const categoryLabels: Record<EventCategory, string> = {
  political: "Political",
  geopolitical: "Geopolitical",
  economic: "Economic",
  financial: "Financial",
  technological: "Technological",
  pandemic: "Pandemic",
};

// ============================================================
// S&P 500 / S&P COMPOSITE & NASDAQ ANNUAL CLOSE DATA
// ============================================================

export const indexData: IndexDataPoint[] = [
  { year: 1900, sp500: 6.2, nasdaq: null },
  { year: 1901, sp500: 7.7, nasdaq: null },
  { year: 1902, sp500: 8.1, nasdaq: null },
  { year: 1903, sp500: 6.2, nasdaq: null },
  { year: 1904, sp500: 7.9, nasdaq: null },
  { year: 1905, sp500: 10.0, nasdaq: null },
  { year: 1906, sp500: 10.1, nasdaq: null },
  { year: 1907, sp500: 6.6, nasdaq: null },
  { year: 1908, sp500: 8.6, nasdaq: null },
  { year: 1909, sp500: 10.3, nasdaq: null },
  { year: 1910, sp500: 9.4, nasdaq: null },
  { year: 1911, sp500: 9.0, nasdaq: null },
  { year: 1912, sp500: 9.2, nasdaq: null },
  { year: 1913, sp500: 8.0, nasdaq: null },
  { year: 1914, sp500: 7.4, nasdaq: null },
  { year: 1915, sp500: 8.5, nasdaq: null },
  { year: 1916, sp500: 9.1, nasdaq: null },
  { year: 1917, sp500: 6.6, nasdaq: null },
  { year: 1918, sp500: 7.9, nasdaq: null },
  { year: 1919, sp500: 8.8, nasdaq: null },
  { year: 1920, sp500: 6.8, nasdaq: null },
  { year: 1921, sp500: 6.9, nasdaq: null },
  { year: 1922, sp500: 8.7, nasdaq: null },
  { year: 1923, sp500: 8.1, nasdaq: null },
  { year: 1924, sp500: 10.5, nasdaq: null },
  { year: 1925, sp500: 12.7, nasdaq: null },
  { year: 1926, sp500: 13.5, nasdaq: null },
  { year: 1927, sp500: 15.3, nasdaq: null },
  { year: 1928, sp500: 24.4, nasdaq: null },
  { year: 1929, sp500: 21.5, nasdaq: null },
  { year: 1930, sp500: 15.3, nasdaq: null },
  { year: 1931, sp500: 8.1, nasdaq: null },
  { year: 1932, sp500: 6.9, nasdaq: null },
  { year: 1933, sp500: 10.1, nasdaq: null },
  { year: 1934, sp500: 9.8, nasdaq: null },
  { year: 1935, sp500: 13.5, nasdaq: null },
  { year: 1936, sp500: 17.2, nasdaq: null },
  { year: 1937, sp500: 10.6, nasdaq: null },
  { year: 1938, sp500: 13.2, nasdaq: null },
  { year: 1939, sp500: 12.5, nasdaq: null },
  { year: 1940, sp500: 10.6, nasdaq: null },
  { year: 1941, sp500: 8.7, nasdaq: null },
  { year: 1942, sp500: 9.8, nasdaq: null },
  { year: 1943, sp500: 11.7, nasdaq: null },
  { year: 1944, sp500: 13.3, nasdaq: null },
  { year: 1945, sp500: 17.4, nasdaq: null },
  { year: 1946, sp500: 15.3, nasdaq: null },
  { year: 1947, sp500: 15.2, nasdaq: null },
  { year: 1948, sp500: 15.2, nasdaq: null },
  { year: 1949, sp500: 16.8, nasdaq: null },
  { year: 1950, sp500: 20.4, nasdaq: null },
  { year: 1951, sp500: 23.8, nasdaq: null },
  { year: 1952, sp500: 26.6, nasdaq: null },
  { year: 1953, sp500: 24.8, nasdaq: null },
  { year: 1954, sp500: 35.6, nasdaq: null },
  { year: 1955, sp500: 45.5, nasdaq: null },
  { year: 1956, sp500: 46.6, nasdaq: null },
  { year: 1957, sp500: 39.9, nasdaq: null },
  { year: 1958, sp500: 55.2, nasdaq: null },
  { year: 1959, sp500: 59.9, nasdaq: null },
  { year: 1960, sp500: 58.1, nasdaq: null },
  { year: 1961, sp500: 71.6, nasdaq: null },
  { year: 1962, sp500: 63.1, nasdaq: null },
  { year: 1963, sp500: 75.0, nasdaq: null },
  { year: 1964, sp500: 84.8, nasdaq: null },
  { year: 1965, sp500: 92.4, nasdaq: null },
  { year: 1966, sp500: 80.3, nasdaq: null },
  { year: 1967, sp500: 96.5, nasdaq: null },
  { year: 1968, sp500: 103.9, nasdaq: null },
  { year: 1969, sp500: 92.1, nasdaq: null },
  { year: 1970, sp500: 92.2, nasdaq: null },
  { year: 1971, sp500: 102.1, nasdaq: 114.1 },
  { year: 1972, sp500: 118.1, nasdaq: 133.7 },
  { year: 1973, sp500: 97.6, nasdaq: 92.2 },
  { year: 1974, sp500: 68.6, nasdaq: 59.6 },
  { year: 1975, sp500: 90.2, nasdaq: 77.6 },
  { year: 1976, sp500: 107.5, nasdaq: 97.9 },
  { year: 1977, sp500: 95.1, nasdaq: 105.1 },
  { year: 1978, sp500: 96.1, nasdaq: 117.5 },
  { year: 1979, sp500: 107.9, nasdaq: 152.3 },
  { year: 1980, sp500: 135.8, nasdaq: 202.3 },
  { year: 1981, sp500: 122.6, nasdaq: 195.8 },
  { year: 1982, sp500: 140.6, nasdaq: 232.4 },
  { year: 1983, sp500: 164.9, nasdaq: 278.6 },
  { year: 1984, sp500: 167.2, nasdaq: 247.4 },
  { year: 1985, sp500: 211.3, nasdaq: 324.9 },
  { year: 1986, sp500: 242.2, nasdaq: 348.8 },
  { year: 1987, sp500: 247.1, nasdaq: 330.5 },
  { year: 1988, sp500: 277.7, nasdaq: 381.4 },
  { year: 1989, sp500: 353.4, nasdaq: 454.8 },
  { year: 1990, sp500: 330.2, nasdaq: 373.8 },
  { year: 1991, sp500: 417.1, nasdaq: 586.3 },
  { year: 1992, sp500: 435.7, nasdaq: 676.9 },
  { year: 1993, sp500: 466.5, nasdaq: 776.8 },
  { year: 1994, sp500: 459.3, nasdaq: 751.4 },
  { year: 1995, sp500: 615.9, nasdaq: 1052.1 },
  { year: 1996, sp500: 740.7, nasdaq: 1291.0 },
  { year: 1997, sp500: 970.4, nasdaq: 1570.4 },
  { year: 1998, sp500: 1229.2, nasdaq: 2192.7 },
  { year: 1999, sp500: 1469.3, nasdaq: 4069.3 },
  { year: 2000, sp500: 1320.3, nasdaq: 2470.5 },
  { year: 2001, sp500: 1148.1, nasdaq: 1950.4 },
  { year: 2002, sp500: 879.8, nasdaq: 1335.5 },
  { year: 2003, sp500: 1111.9, nasdaq: 2003.4 },
  { year: 2004, sp500: 1211.9, nasdaq: 2175.4 },
  { year: 2005, sp500: 1248.3, nasdaq: 2205.3 },
  { year: 2006, sp500: 1418.3, nasdaq: 2415.3 },
  { year: 2007, sp500: 1468.4, nasdaq: 2652.3 },
  { year: 2008, sp500: 903.3, nasdaq: 1577.0 },
  { year: 2009, sp500: 1115.1, nasdaq: 2269.2 },
  { year: 2010, sp500: 1257.6, nasdaq: 2652.9 },
  { year: 2011, sp500: 1257.6, nasdaq: 2605.2 },
  { year: 2012, sp500: 1426.2, nasdaq: 3019.5 },
  { year: 2013, sp500: 1848.4, nasdaq: 4176.6 },
  { year: 2014, sp500: 2058.9, nasdaq: 4736.1 },
  { year: 2015, sp500: 2043.9, nasdaq: 5007.4 },
  { year: 2016, sp500: 2238.8, nasdaq: 5383.1 },
  { year: 2017, sp500: 2673.6, nasdaq: 6903.4 },
  { year: 2018, sp500: 2506.9, nasdaq: 6635.3 },
  { year: 2019, sp500: 3230.8, nasdaq: 8972.6 },
  { year: 2020, sp500: 3756.1, nasdaq: 12888.3 },
  { year: 2021, sp500: 4766.2, nasdaq: 15644.9 },
  { year: 2022, sp500: 3839.5, nasdaq: 10466.5 },
  { year: 2023, sp500: 4769.8, nasdaq: 15011.4 },
  { year: 2024, sp500: 5881.6, nasdaq: 19310.8 },
  { year: 2025, sp500: 6050, nasdaq: 19500 },
];

// ============================================================
// BEAR MARKETS & CORRECTIONS
// ============================================================

export const bearMarkets: BearMarket[] = [
  {
    name: "Panic of 1907",
    startDate: "1907-01",
    endDate: "1907-11",
    startYear: 1907,
    endYear: 1908,
    peakToTroughDeclinePct: -49,
    recoveryDate: "1909-01",
    durationMonths: 10,
  },
  {
    name: "1919-1921 Bear Market",
    startDate: "1919-11",
    endDate: "1921-06",
    startYear: 1919,
    endYear: 1921,
    peakToTroughDeclinePct: -46,
    recoveryDate: "1924-12",
    durationMonths: 21,
  },
  {
    name: "1929 Crash / Great Depression",
    startDate: "1929-09",
    endDate: "1932-06",
    startYear: 1929,
    endYear: 1932,
    peakToTroughDeclinePct: -86,
    recoveryDate: "1954-11",
    durationMonths: 34,
  },
  {
    name: "1937-1938 Recession",
    startDate: "1937-03",
    endDate: "1938-03",
    startYear: 1937,
    endYear: 1938,
    peakToTroughDeclinePct: -54,
    recoveryDate: "1945-01",
    durationMonths: 13,
  },
  {
    name: "1946-1947 Post-War Correction",
    startDate: "1946-05",
    endDate: "1947-05",
    startYear: 1946,
    endYear: 1947,
    peakToTroughDeclinePct: -28,
    recoveryDate: "1950-10",
    durationMonths: 12,
  },
  {
    name: "1961-1962 Kennedy Slide",
    startDate: "1961-12",
    endDate: "1962-06",
    startYear: 1961,
    endYear: 1962,
    peakToTroughDeclinePct: -28,
    recoveryDate: "1963-09",
    durationMonths: 6,
  },
  {
    name: "1966 Credit Crunch",
    startDate: "1966-02",
    endDate: "1966-10",
    startYear: 1966,
    endYear: 1966,
    peakToTroughDeclinePct: -22,
    recoveryDate: "1967-05",
    durationMonths: 8,
  },
  {
    name: "1968-1970 Bear Market",
    startDate: "1968-11",
    endDate: "1970-05",
    startYear: 1968,
    endYear: 1970,
    peakToTroughDeclinePct: -36,
    recoveryDate: "1972-03",
    durationMonths: 18,
  },
  {
    name: "1973-1974 Oil Crisis Bear Market",
    startDate: "1973-01",
    endDate: "1974-10",
    startYear: 1973,
    endYear: 1974,
    peakToTroughDeclinePct: -48,
    recoveryDate: "1980-07",
    durationMonths: 21,
  },
  {
    name: "1980-1982 Volcker Recession",
    startDate: "1980-11",
    endDate: "1982-08",
    startYear: 1980,
    endYear: 1982,
    peakToTroughDeclinePct: -27,
    recoveryDate: "1982-11",
    durationMonths: 21,
  },
  {
    name: "1987 Black Monday",
    startDate: "1987-08",
    endDate: "1987-12",
    startYear: 1987,
    endYear: 1987,
    peakToTroughDeclinePct: -34,
    recoveryDate: "1989-07",
    durationMonths: 4,
  },
  {
    name: "1990 Gulf War Correction",
    startDate: "1990-07",
    endDate: "1990-10",
    startYear: 1990,
    endYear: 1990,
    peakToTroughDeclinePct: -20,
    recoveryDate: "1991-02",
    durationMonths: 3,
  },
  {
    name: "2000-2002 Dot-com Crash",
    startDate: "2000-03",
    endDate: "2002-10",
    startYear: 2000,
    endYear: 2002,
    peakToTroughDeclinePct: -49,
    recoveryDate: "2007-05",
    durationMonths: 31,
  },
  {
    name: "2007-2009 Great Financial Crisis",
    startDate: "2007-10",
    endDate: "2009-03",
    startYear: 2007,
    endYear: 2009,
    peakToTroughDeclinePct: -57,
    recoveryDate: "2013-03",
    durationMonths: 17,
  },
  {
    name: "2011 Euro Debt Correction",
    startDate: "2011-04",
    endDate: "2011-10",
    startYear: 2011,
    endYear: 2011,
    peakToTroughDeclinePct: -19,
    recoveryDate: "2012-03",
    durationMonths: 5,
  },
  {
    name: "2018 Q4 Correction",
    startDate: "2018-09",
    endDate: "2018-12",
    startYear: 2018,
    endYear: 2018,
    peakToTroughDeclinePct: -20,
    recoveryDate: "2019-04",
    durationMonths: 3,
  },
  {
    name: "2020 COVID Crash",
    startDate: "2020-02",
    endDate: "2020-03",
    startYear: 2020,
    endYear: 2020,
    peakToTroughDeclinePct: -34,
    recoveryDate: "2020-08",
    durationMonths: 1,
  },
  {
    name: "2022 Bear Market",
    startDate: "2022-01",
    endDate: "2022-10",
    startYear: 2022,
    endYear: 2022,
    peakToTroughDeclinePct: -25,
    recoveryDate: "2023-07",
    durationMonths: 10,
  },
];

// ============================================================
// BULL MARKETS
// ============================================================

export const bullMarkets: BullMarket[] = [
  {
    name: "1921-1929 Roaring Twenties",
    startDate: "1921-06",
    endDate: "1929-09",
    startYear: 1921,
    endYear: 1929,
    totalReturnPct: 497,
    durationMonths: 97,
    drivers:
      "The greatest speculative boom of the early 20th century was fueled by electrification of factories and homes, mass production via the assembly line, the rise of consumer credit (buying on installment), and the explosion of radio as a new industry. Margin lending allowed investors to buy stocks with just 10% down, amplifying gains. The U.S. emerged from WWI as the world's creditor nation, and prosperity seemed limitless.",
    keyStocks: [
      "RCA (Radio Corp of America)",
      "General Motors",
      "U.S. Steel",
      "AT&T",
      "General Electric",
    ],
  },
  {
    name: "1932-1937 New Deal Recovery",
    startDate: "1932-07",
    endDate: "1937-03",
    startYear: 1932,
    endYear: 1937,
    totalReturnPct: 324,
    durationMonths: 57,
    drivers:
      "The massive rally off the Depression bottom was driven by FDR's New Deal programs, which restored confidence in the banking system (FDIC), put millions to work through public works projects (WPA, CCC, TVA), and reflated the economy through dollar devaluation. The Glass-Steagall Act and SEC creation reassured investors that markets would be better regulated. Industrial production rebounded sharply from its Depression nadir.",
    keyStocks: [
      "Utilities sector",
      "U.S. Steel",
      "General Motors",
      "Chrysler",
      "DuPont",
    ],
  },
  {
    name: "1942-1946 WWII Bull",
    startDate: "1942-04",
    endDate: "1946-05",
    startYear: 1942,
    endYear: 1946,
    totalReturnPct: 158,
    durationMonths: 49,
    drivers:
      "Full wartime mobilization ended the Depression definitively, with unemployment dropping below 2%. Government spending on war production drove corporate profits to record levels. Wartime rationing forced household savings rates above 25%, creating massive pent-up demand. The market rallied on the expectation of Allied victory and post-war prosperity, with investors front-running the peace dividend.",
    keyStocks: [
      "Boeing",
      "Douglas Aircraft",
      "General Motors (war production)",
      "Bethlehem Steel",
      "Standard Oil",
    ],
  },
  {
    name: "1949-1956 Post-War Boom",
    startDate: "1949-06",
    endDate: "1956-08",
    startYear: 1949,
    endYear: 1956,
    totalReturnPct: 267,
    durationMonths: 86,
    drivers:
      "The great post-war expansion was powered by suburban sprawl (Levittown), the baby boom, the Interstate Highway Act, and the rise of television and consumer culture. The GI Bill created a massive educated middle class. Cold War defense spending provided a steady economic underpinning. American corporations faced virtually no foreign competition as Europe and Japan rebuilt from wartime devastation.",
    keyStocks: [
      "General Motors",
      "General Electric",
      "AT&T",
      "IBM",
      "Sears Roebuck",
    ],
  },
  {
    name: "1957-1961 Sputnik-Era Recovery",
    startDate: "1957-10",
    endDate: "1961-12",
    startYear: 1957,
    endYear: 1961,
    totalReturnPct: 86,
    durationMonths: 50,
    drivers:
      "The Soviet launch of Sputnik in 1957 triggered massive U.S. government investment in science, technology, and education (the National Defense Education Act). NASA was created and the space race began. The semiconductor industry was born with the integrated circuit. Defense and aerospace spending surged, while the 'Nifty Fifty' growth stock concept began taking shape.",
    keyStocks: [
      "IBM",
      "Texas Instruments",
      "Xerox",
      "Polaroid",
      "Lockheed",
    ],
  },
  {
    name: "1962-1966 Go-Go Years",
    startDate: "1962-06",
    endDate: "1966-02",
    startYear: 1962,
    endYear: 1966,
    totalReturnPct: 80,
    durationMonths: 43,
    drivers:
      "The 'Go-Go' market of the mid-1960s was driven by aggressive growth investing, the conglomerate merger wave, and President Kennedy's investment tax credit and pro-growth policies. Young portfolio managers embraced performance-oriented strategies and speculative growth stocks. The economy boomed on Great Society spending and the early stages of Vietnam War expenditures before inflation became a problem.",
    keyStocks: [
      "IBM",
      "Xerox",
      "Litton Industries",
      "Polaroid",
      "Fairchild Semiconductor",
    ],
  },
  {
    name: "1970-1973 Nifty Fifty",
    startDate: "1970-05",
    endDate: "1973-01",
    startYear: 1970,
    endYear: 1973,
    totalReturnPct: 74,
    durationMonths: 31,
    drivers:
      "The 'Nifty Fifty' era saw institutional investors pile into a narrow group of large-cap growth stocks that were considered 'one-decision' buys — you bought them and never sold. These blue-chip companies traded at 50-90x earnings on the belief that their growth rates justified any price. The rally masked underlying economic problems including rising inflation, the breakdown of Bretton Woods, and growing Vietnam War costs.",
    keyStocks: [
      "McDonald's",
      "Walt Disney",
      "Coca-Cola",
      "IBM",
      "Avon Products",
    ],
  },
  {
    name: "1974-1980 Inflation-Era Recovery",
    startDate: "1974-10",
    endDate: "1980-11",
    startYear: 1974,
    endYear: 1980,
    totalReturnPct: 126,
    durationMonths: 74,
    drivers:
      "The recovery from the brutal 1973-74 bear market was a grinding, volatile affair in an era of high inflation, energy crises, and political turmoil. Real returns were poor as inflation eroded nominal gains. Energy stocks and hard assets outperformed as oil prices surged. Small-cap value stocks significantly outperformed large-caps. The era taught investors about the destructive power of inflation on financial assets.",
    keyStocks: [
      "Exxon",
      "Schlumberger",
      "Halliburton",
      "Gold mining stocks",
      "Small-cap value names",
    ],
  },
  {
    name: "1982-1987 Reagan Bull Market",
    startDate: "1982-08",
    endDate: "1987-08",
    startYear: 1982,
    endYear: 1987,
    totalReturnPct: 229,
    durationMonths: 60,
    drivers:
      "The great secular bull market began in August 1982 as Volcker's conquest of inflation sent interest rates plummeting from 15%+ to single digits. Reagan's tax cuts, deregulation of industries (airlines, telecom, banking), and massive defense buildup boosted corporate profits. The leveraged buyout (LBO) boom and corporate raiders like Carl Icahn and T. Boone Pickens drove M&A activity that lifted stock prices. This was the era of 'greed is good' Wall Street culture.",
    keyStocks: [
      "IBM",
      "General Electric (Jack Welch era)",
      "Philip Morris",
      "Merck",
      "AT&T (post-breakup Baby Bells)",
    ],
  },
  {
    name: "1987-2000 Great 1990s Bull",
    startDate: "1987-12",
    endDate: "2000-03",
    startYear: 1987,
    endYear: 2000,
    totalReturnPct: 582,
    durationMonths: 148,
    drivers:
      "The longest bull market of the 20th century was fueled by multiple mega-trends: the end of the Cold War and its peace dividend, globalization and free trade (NAFTA, WTO), the personal computer revolution maturing into the Internet age, the Greenspan Fed's accommodative monetary policy, and massive productivity gains from technology adoption. The 1990s saw the federal budget swing from deficit to surplus. The final phase became the dot-com bubble, with speculation in internet stocks reaching fever pitch in 1998-2000.",
    keyStocks: [
      "Microsoft",
      "Intel",
      "Cisco Systems",
      "Dell Computer",
      "General Electric",
      "Walmart",
      "AOL (late 1990s)",
    ],
  },
  {
    name: "2002-2007 Credit/Housing Bull",
    startDate: "2002-10",
    endDate: "2007-10",
    startYear: 2002,
    endYear: 2007,
    totalReturnPct: 101,
    durationMonths: 60,
    drivers:
      "The post-dot-com recovery was driven by the Federal Reserve's aggressive rate cuts (to 1%) and the resulting housing and credit boom. Financial engineering (CDOs, MBS, CDS) expanded credit availability dramatically. Home prices soared as lending standards collapsed, creating a wealth effect that boosted consumer spending. Emerging markets, especially China's industrialization, drove a commodities supercycle. Private equity and hedge funds proliferated. The bull ended as the subprime mortgage crisis revealed the fragility underlying the boom.",
    keyStocks: [
      "ExxonMobil",
      "Goldman Sachs",
      "Countrywide Financial",
      "Google (IPO 2004)",
      "Apple (iPod era)",
      "Blackstone Group",
    ],
  },
  {
    name: "2009-2020 QE / ZIRP Bull",
    startDate: "2009-03",
    endDate: "2020-02",
    startYear: 2009,
    endYear: 2020,
    totalReturnPct: 401,
    durationMonths: 132,
    drivers:
      "The longest bull market in history was fundamentally built on the Federal Reserve's unprecedented monetary policy: zero interest rates (ZIRP) and multiple rounds of quantitative easing (QE) that pumped trillions into the financial system. With bonds yielding near zero, investors were forced into stocks ('TINA' — There Is No Alternative). Corporate share buybacks, funded by cheap debt, became the single largest source of equity demand. Technology disruption accelerated as smartphones, cloud computing, social media, and e-commerce transformed entire industries. Profit margins expanded to record levels through globalization, automation, and tech-driven efficiency.",
    keyStocks: [
      "Apple",
      "Amazon",
      "Google/Alphabet",
      "Facebook/Meta",
      "Netflix",
      "Microsoft (Nadella turnaround)",
    ],
  },
  {
    name: "2020-2021 COVID Recovery / Stimulus Bull",
    startDate: "2020-03",
    endDate: "2022-01",
    startYear: 2020,
    endYear: 2021,
    totalReturnPct: 114,
    durationMonths: 22,
    drivers:
      "The fastest bear market in history was followed by the fastest recovery, fueled by the most aggressive fiscal and monetary stimulus ever deployed. The Fed cut rates to zero and launched unlimited QE, while Congress passed over $5 trillion in stimulus (CARES Act, PPP, direct payments). Zero-commission trading apps like Robinhood brought millions of new retail investors into the market. Stay-at-home stocks surged as COVID accelerated digital transformation by years. SPACs, meme stocks, and cryptocurrencies added a speculative frenzy atop the fundamental recovery.",
    keyStocks: [
      "Tesla",
      "Zoom Video",
      "Peloton",
      "Shopify",
      "Moderna",
      "GameStop (meme stock)",
      "Nvidia (early AI hype)",
    ],
  },
  {
    name: "2022-2025 AI / Magnificent 7 Bull",
    startDate: "2022-10",
    endDate: "2025-02",
    startYear: 2022,
    endYear: 2025,
    totalReturnPct: 70,
    durationMonths: 28,
    drivers:
      "The current bull market has been driven overwhelmingly by the artificial intelligence revolution, sparked by ChatGPT's launch in November 2022. Unprecedented capital expenditure on AI infrastructure — data centers, GPU chips, and cloud computing — has powered extraordinary earnings growth at a handful of mega-cap technology companies. The 'Magnificent 7' stocks have accounted for a disproportionate share of index returns, echoing the Nifty Fifty and dot-com eras. The Fed's pivot toward rate cuts in late 2024 and resilient economic growth have supported broader market participation.",
    keyStocks: [
      "Nvidia",
      "Microsoft",
      "Apple",
      "Alphabet/Google",
      "Amazon",
      "Meta",
      "Broadcom",
    ],
  },
];

// ============================================================
// HISTORICAL EVENTS
// ============================================================

export const historicalEvents: HistoricalEvent[] = [
  // --- Pre-WWII ---
  {
    year: 1906,
    date: "April 18, 1906",
    title: "San Francisco Earthquake",
    category: "geopolitical",
    shortDescription:
      "A magnitude 7.9 earthquake devastated San Francisco, causing massive economic disruption and insurance losses that rippled through global financial markets.",
    longDescription:
      "The 1906 San Francisco earthquake struck on April 18 at 5:12 AM, leveling much of the city and sparking fires that burned for three days. Over 3,000 people died and 80% of San Francisco was destroyed, making it the deadliest natural disaster in California history. The estimated property damage exceeded $400 million (over $13 billion in today's dollars).\n\nThe financial impact extended far beyond California. British insurance companies faced enormous payouts, forcing them to liquidate American securities and repatriate gold from New York banks. This drain on gold reserves tightened credit conditions across the United States, contributing to the fragile financial conditions that would trigger the Panic of 1907 the following year. The disaster demonstrated how interconnected global financial markets had become, even in the early 20th century.",
  },
  {
    year: 1907,
    date: "October 1907",
    title: "Bankers' Panic of 1907",
    category: "financial",
    shortDescription:
      "A failed attempt to corner the copper market triggered bank runs and a severe financial panic, leading J.P. Morgan to personally organize a private bailout.",
    longDescription:
      "The Panic of 1907 began when F. Augustus Heinze and Charles W. Morse attempted to corner the stock of United Copper Company. When their scheme collapsed, it triggered a cascade of bank runs as depositors lost confidence in banks associated with the speculators. The Knickerbocker Trust Company, the third-largest trust in New York, was forced to suspend operations, intensifying the panic.\n\nJ.P. Morgan, then 70 years old, personally stepped in to organize a rescue. He summoned leading bankers to his private library on Madison Avenue, locked the doors, and refused to let anyone leave until they pledged their own money to shore up the financial system. Morgan's intervention ultimately stabilized markets, but the crisis exposed the dangerous absence of a central bank. The panic directly led to the creation of the National Monetary Commission and ultimately the Federal Reserve Act of 1913.",
  },
  {
    year: 1913,
    date: "December 23, 1913",
    title: "Federal Reserve Act",
    category: "economic",
    shortDescription:
      "Congress established the Federal Reserve System, creating America's central bank to provide monetary stability and serve as lender of last resort.",
    longDescription:
      "The Federal Reserve Act, signed by President Woodrow Wilson on December 23, 1913, created the Federal Reserve System after years of debate about how to prevent financial panics like those of 1893 and 1907. The Act established twelve regional Federal Reserve Banks supervised by a Board of Governors in Washington, creating a uniquely American compromise between centralized and distributed monetary authority.\n\nThe Fed was designed to provide an \"elastic currency\" that could expand and contract with the needs of commerce, and to serve as a lender of last resort during financial crises. While the Fed's early history was marked by policy mistakes — notably its role in deepening the Great Depression — the institution would become the most powerful central bank in the world, with its interest rate decisions eventually moving trillions of dollars in global markets.",
  },
  {
    year: 1914,
    date: "July 28, 1914",
    title: "World War I Begins",
    category: "geopolitical",
    shortDescription:
      "The outbreak of WWI caused the NYSE to close for over four months — the longest shutdown in its history — as European investors liquidated American holdings.",
    longDescription:
      "When Austria-Hungary declared war on Serbia on July 28, 1914, the resulting cascade of alliance obligations plunged Europe into total war within days. European investors rushed to sell American securities and convert the proceeds to gold, threatening to drain U.S. gold reserves. The New York Stock Exchange closed on July 31, 1914, and did not fully reopen until April 1915 — a closure of nearly four and a half months.\n\nThe war initially disrupted American trade and finance, but the U.S. quickly became the primary supplier of war materials to the Allied powers. American banks, led by J.P. Morgan & Co., arranged massive loans to Britain and France. By war's end, the United States had transformed from a debtor nation to the world's largest creditor, fundamentally shifting the global balance of economic power from London to New York.",
  },
  {
    year: 1918,
    date: "November 11, 1918",
    title: "WWI Ends / Spanish Flu",
    category: "pandemic",
    shortDescription:
      "The armistice ended WWI while the Spanish Flu pandemic killed an estimated 50-100 million worldwide, yet markets rallied on peace prospects.",
    longDescription:
      "The armistice signed on November 11, 1918, ended four years of devastating warfare that killed over 17 million people. Markets initially rallied on peace, but the economic transition from wartime to peacetime production proved difficult. Millions of soldiers returned home seeking jobs, war-related government contracts evaporated, and Europe lay in ruins.\n\nSimultaneously, the Spanish Flu pandemic — which had begun in early 1918 — was killing millions worldwide. The pandemic infected roughly one-third of the world's population and killed an estimated 50-100 million people. Despite this staggering death toll, the pandemic's direct impact on stock markets was surprisingly muted compared to the effects of the war itself. The post-war economic adjustment, combined with the Fed's tight monetary policy, would lead to the sharp recession of 1920-1921.",
  },
  {
    year: 1920,
    date: "August 18, 1920",
    title: "Women's Suffrage / Post-War Recession",
    category: "political",
    shortDescription:
      "The 19th Amendment granted women the right to vote, while the economy plunged into a severe but short deflation that saw prices drop over 35%.",
    longDescription:
      "The ratification of the 19th Amendment on August 18, 1920, represented one of the most significant expansions of democracy in American history, granting roughly 26 million women the right to vote. Economically, 1920 marked the onset of a severe recession as the post-war economic boom collapsed.\n\nThe recession of 1920-1921 was one of the sharpest deflationary episodes in American history, with wholesale prices falling over 36% and industrial production dropping nearly 32%. The Federal Reserve, still in its infancy, raised interest rates aggressively to combat post-war inflation, exacerbating the downturn. However, the recession was also remarkably short — the economy recovered quickly without significant government intervention, a fact often cited by advocates of laissez-faire economics. The rapid recovery set the stage for the Roaring Twenties.",
  },
  {
    year: 1929,
    date: "October 29, 1929",
    title: "Black Tuesday",
    category: "financial",
    shortDescription:
      "The stock market crashed catastrophically on Black Tuesday, wiping out billions in wealth and triggering the Great Depression that would last a decade.",
    longDescription:
      "October 29, 1929 — Black Tuesday — remains the most infamous day in Wall Street history. The Dow Jones Industrial Average plummeted 12% in a single session, following Black Thursday (October 24) and Black Monday (October 28). Over $30 billion in market value was erased in two days, equivalent to roughly $500 billion today. Trading volume hit a then-record 16.4 million shares, overwhelming the exchange's ability to process trades.\n\nThe crash punctuated the end of the Roaring Twenties, a decade of speculative excess fueled by margin lending — investors could buy stocks with as little as 10% down. The ensuing bear market would not bottom until July 1932, by which time the market had lost approximately 86% of its peak value. The S&P Composite would not recover its 1929 high until November 1954, a full quarter century later.\n\nThe crash accelerated the onset of the Great Depression, though economists debate whether it was a cause or symptom. Bank failures cascaded through the economy as depositors panicked, the money supply contracted by a third, and unemployment eventually reached 25%. The political consequences were equally profound, sweeping FDR into office and ushering in the New Deal era of expanded government intervention in the economy.",
  },
  {
    year: 1932,
    date: "November 8, 1932",
    title: "FDR Elected / Depression Bottom",
    category: "political",
    shortDescription:
      "Franklin Roosevelt's landslide victory over Hoover promised a 'New Deal' for Americans as the Depression reached its nadir with 25% unemployment.",
    longDescription:
      "Franklin Delano Roosevelt won the 1932 presidential election in a historic landslide, carrying 42 of 48 states against the deeply unpopular Herbert Hoover. The election occurred near the absolute bottom of the Great Depression — unemployment had reached 25%, industrial production had fallen by half, and thousands of banks had failed.\n\nFDR's inauguration on March 4, 1933, began the most dramatic peacetime transformation of the American government in history. His first act was declaring a national bank holiday to stem the tide of bank runs. The subsequent \"Hundred Days\" produced an avalanche of legislation including the Emergency Banking Act, the Securities Act, the Agricultural Adjustment Act, and the creation of the Tennessee Valley Authority. The New Deal fundamentally redefined the relationship between the federal government and the economy, establishing precedents for regulation, social insurance, and counter-cyclical fiscal policy that endure to this day.",
  },
  {
    year: 1933,
    date: "June 16, 1933",
    title: "Glass-Steagall Act / Gold Confiscation",
    category: "financial",
    shortDescription:
      "The Glass-Steagall Act separated commercial and investment banking, while Executive Order 6102 required Americans to surrender their gold holdings.",
    longDescription:
      "The Banking Act of 1933 (Glass-Steagall) was the centerpiece of Depression-era financial reform, erecting a wall between commercial banking and securities underwriting. The law also created the Federal Deposit Insurance Corporation (FDIC) to guarantee bank deposits, directly addressing the bank runs that had destroyed public confidence. These reforms reshaped American finance for over six decades.\n\nEarlier that year, President Roosevelt issued Executive Order 6102, requiring citizens to surrender their gold coins, bullion, and certificates to the Federal Reserve in exchange for $20.67 per ounce. The government then revalued gold to $35 per ounce, effectively devaluing the dollar by 40%. This controversial move was intended to combat deflation and give the Fed more flexibility to expand the money supply. Glass-Steagall's separation of banking activities would remain law until its repeal in 1999, and some economists argue that repeal contributed to the 2008 financial crisis.",
  },
  {
    year: 1935,
    date: "August 14, 1935",
    title: "Social Security Act",
    category: "political",
    shortDescription:
      "FDR signed the Social Security Act, creating the federal retirement insurance system and establishing the foundation of the American social safety net.",
    longDescription:
      "The Social Security Act, signed on August 14, 1935, created the largest and most enduring component of the American social safety net. The law established old-age retirement insurance, unemployment insurance, and aid to dependent children. It was funded through payroll taxes on workers and employers, creating a self-sustaining system that President Roosevelt deliberately designed to be politically durable.\n\nThe Act represented a fundamental philosophical shift in American governance — the federal government for the first time accepted responsibility for the economic security of its citizens. The program has since expanded to include disability insurance (1956) and Medicare (1965), and today provides benefits to over 70 million Americans. Social Security remains the largest single expenditure in the federal budget and one of the most popular government programs in history, though debates about its long-term solvency continue.",
  },
  {
    year: 1939,
    date: "September 1, 1939",
    title: "WWII Begins in Europe",
    category: "geopolitical",
    shortDescription:
      "Germany's invasion of Poland triggered World War II in Europe. U.S. markets initially dropped but soon rallied as America became the 'Arsenal of Democracy.'",
    longDescription:
      "Nazi Germany's invasion of Poland on September 1, 1939, plunged Europe into the Second World War. The United States initially maintained official neutrality, but the economic effects were immediate. American markets initially dipped on the news but quickly recovered as investors anticipated massive demand for American industrial output.\n\nThe war proved transformative for the U.S. economy. The enormous demand for military equipment and supplies finally ended the Great Depression, as unemployment dropped from 14.6% in 1940 to under 2% by 1943. American GDP roughly doubled during the war years. President Roosevelt's Lend-Lease program channeled billions in war materials to Britain and the Soviet Union, and American factories produced staggering quantities of ships, aircraft, tanks, and ammunition. The war established the United States as the world's dominant economic and military power.",
  },
  {
    year: 1941,
    date: "December 7, 1941",
    title: "Pearl Harbor",
    category: "geopolitical",
    shortDescription:
      "Japan's surprise attack on Pearl Harbor drew the United States into WWII. The Dow fell 6.5% over two days before beginning a war-driven recovery.",
    longDescription:
      "The Japanese attack on Pearl Harbor on December 7, 1941, killed 2,403 Americans and destroyed much of the Pacific Fleet at anchor. President Roosevelt declared it \"a date which will live in infamy\" and Congress declared war the following day. The Dow fell 2.9% on December 8 and continued declining for several weeks, ultimately bottoming in April 1942.\n\nParadoxically, America's entry into WWII was broadly positive for the stock market and economy. Full wartime mobilization eliminated the remaining unemployment from the Depression, corporate profits surged on war contracts, and the government's massive spending program (financed largely by war bonds and taxation) created the foundation for post-war prosperity. The stock market bottom of April 1942 marked the beginning of a secular bull market that would continue for decades, interrupted only by cyclical corrections.",
  },
  {
    year: 1944,
    date: "July 1944",
    title: "Bretton Woods Agreement",
    category: "economic",
    shortDescription:
      "Allied nations established the post-war international monetary system at Bretton Woods, pegging currencies to the dollar and the dollar to gold.",
    longDescription:
      "In July 1944, delegates from 44 Allied nations gathered at the Mount Washington Hotel in Bretton Woods, New Hampshire, to design the post-war international monetary system. The conference, dominated by American and British negotiators (Harry Dexter White and John Maynard Keynes), established a system of fixed exchange rates anchored to the U.S. dollar, which was in turn convertible to gold at $35 per ounce.\n\nThe Bretton Woods system also created the International Monetary Fund (IMF) and the International Bank for Reconstruction and Development (World Bank). The agreement formalized America's position as the center of the global financial system, with the dollar replacing the British pound as the world's reserve currency. This system would govern international monetary relations for nearly three decades until President Nixon suspended dollar-gold convertibility in 1971.",
  },
  {
    year: 1945,
    date: "August 15, 1945",
    title: "WWII Ends",
    category: "geopolitical",
    shortDescription:
      "Japan's surrender ended WWII. The post-war period launched the greatest economic boom in American history, transforming the U.S. into a global superpower.",
    longDescription:
      "Japan's unconditional surrender on August 15, 1945, following the atomic bombings of Hiroshima and Nagasaki, ended the deadliest conflict in human history. The war had killed an estimated 70-85 million people worldwide. The United States emerged as the world's undisputed economic and military superpower, its industrial base intact while Europe and Asia lay in ruins.\n\nThe transition to a peacetime economy proved smoother than many had feared. The GI Bill of 1944 provided education and housing benefits to millions of returning veterans, creating a massive new middle class. Pent-up consumer demand, accumulated wartime savings, and the baby boom fueled an unprecedented era of prosperity. The post-war decades saw the rise of suburbs, the interstate highway system, and American consumer culture, while the U.S. dollar's position as the world's reserve currency under Bretton Woods gave America extraordinary economic influence globally.",
  },
  // --- Post-WWII ---
  {
    year: 1947,
    date: "June 5, 1947",
    title: "Marshall Plan / Truman Doctrine",
    category: "geopolitical",
    shortDescription:
      "The Marshall Plan committed $13 billion to rebuild war-torn Europe while the Truman Doctrine pledged to contain Soviet communism, launching the Cold War.",
    longDescription:
      "Secretary of State George Marshall's June 1947 speech at Harvard University outlined a plan for massive American economic aid to rebuild war-devastated Europe. The Marshall Plan ultimately channeled over $13 billion (roughly $170 billion in today's dollars) to 16 European countries between 1948 and 1952. The program was both humanitarian and strategic, designed to prevent economic despair from driving European nations toward communism.\n\nThe Truman Doctrine, announced in March 1947, complemented the Marshall Plan by pledging American military and economic support to nations threatened by Soviet expansion. Together, these policies defined the Cold War framework that would shape global politics and economics for the next four decades. For American markets, the Cold War created sustained demand for defense spending while the rebuilding of Europe and Japan created enormous export markets for American goods.",
  },
  {
    year: 1950,
    date: "June 25, 1950",
    title: "Korean War Begins",
    category: "geopolitical",
    shortDescription:
      "North Korea's invasion of South Korea sparked the first major military conflict of the Cold War, causing a brief market selloff before defense spending boosted the economy.",
    longDescription:
      "North Korea's invasion of South Korea on June 25, 1950, caught the United States off guard and marked the Cold War's transition from political and economic competition to armed conflict. President Truman committed American forces under a United Nations mandate, and the Dow initially dropped about 12% over three weeks on fears of a wider war with China or the Soviet Union.\n\nHowever, the massive military mobilization proved economically stimulative. Defense spending surged from $13 billion to $50 billion annually, unemployment fell below 3%, and corporate profits grew strongly. The Korean War boom demonstrated a pattern that would recur throughout the Cold War: geopolitical tensions that initially spooked markets ultimately drove the defense spending and economic growth that supported higher stock prices.",
  },
  {
    year: 1954,
    date: "November 1954",
    title: "S&P 500 Recovers 1929 Peak",
    category: "financial",
    shortDescription:
      "The S&P 500 finally recovered its September 1929 all-time high — a full 25 years after the crash that began the Great Depression.",
    longDescription:
      "In November 1954, the S&P Composite Index finally surpassed its September 1929 peak, completing one of the longest recovery periods in market history. Investors who bought at the 1929 peak and held on through the Depression, World War II, and the post-war adjustment waited a quarter century just to break even in nominal terms (and even longer when adjusted for inflation).\n\nThe milestone underscored both the extreme danger of buying at speculative peaks and the ultimate resilience of American capitalism. The post-war economic boom — driven by suburban expansion, consumer spending, the baby boom, and Cold War defense spending — had propelled corporate earnings far beyond their pre-Depression levels. This recovery also marked the beginning of a new era of popular stock market participation, as a generation that had grown up during the Depression began to cautiously re-enter the market.",
  },
  {
    year: 1955,
    date: "September 24, 1955",
    title: "Eisenhower Heart Attack",
    category: "political",
    shortDescription:
      "President Eisenhower's heart attack triggered the largest one-day point drop in Dow history at the time, demonstrating markets' sensitivity to political stability.",
    longDescription:
      "On September 24, 1955, President Dwight Eisenhower suffered a serious heart attack while vacationing in Colorado. The news sent shockwaves through financial markets — the following Monday, the Dow Jones Industrial Average fell 6.5%, its largest one-day percentage decline since 1929. Approximately $14 billion in market value was erased in a single session.\n\nThe selloff reflected investors' confidence in Eisenhower's pro-business policies and their fear that his incapacitation might lead to political instability or policy changes. Markets recovered relatively quickly as Eisenhower recuperated and eventually returned to full duties. The episode demonstrated how dependent markets can become on individual political leaders and the outsized impact that sudden health events can have on investor sentiment.",
  },
  {
    year: 1961,
    date: "April 17, 1961",
    title: "Bay of Pigs Invasion",
    category: "geopolitical",
    shortDescription:
      "The CIA-backed invasion of Cuba failed spectacularly, embarrassing the Kennedy administration and escalating Cold War tensions with the Soviet Union.",
    longDescription:
      "The Bay of Pigs invasion on April 17, 1961, was a disastrous attempt by CIA-trained Cuban exiles to overthrow Fidel Castro's revolutionary government. The operation, planned under Eisenhower and inherited by President Kennedy, collapsed within three days as the invasion force was overwhelmed. The failure humiliated the new Kennedy administration and emboldened the Soviet Union.\n\nThe immediate market impact was relatively modest — the S&P 500 had been in the midst of a strong rally and barely paused. However, the Bay of Pigs set the stage for the far more dangerous Cuban Missile Crisis 18 months later by convincing Soviet Premier Khrushchev that Kennedy was weak and inexperienced. The episode illustrated how foreign policy miscalculations could escalate Cold War tensions in ways that would eventually threaten both global security and market stability.",
  },
  {
    year: 1962,
    date: "October 16-28, 1962",
    title: "Cuban Missile Crisis",
    category: "geopolitical",
    shortDescription:
      "The world came closest to nuclear war as the U.S. and Soviet Union confronted each other over Soviet missiles in Cuba. Markets dropped 7% before the crisis resolved.",
    longDescription:
      "The Cuban Missile Crisis of October 1962 brought the world closer to nuclear annihilation than at any other point in history. When American reconnaissance aircraft discovered Soviet nuclear missiles being installed in Cuba, President Kennedy imposed a naval blockade and demanded their removal. For 13 days, the two superpowers stood at the brink of thermonuclear war.\n\nThe S&P 500 had already been declining since March 1962 (the \"Kennedy Slide\") and the missile crisis accelerated the selloff. However, when the Soviets agreed to remove the missiles on October 28, markets rallied sharply. The crisis resolution actually marked the bottom of the 1962 bear market. The episode demonstrated that even existential geopolitical threats tend to create buying opportunities for investors with the fortitude to act during maximum fear — a pattern that would repeat throughout market history.",
  },
  {
    year: 1963,
    date: "November 22, 1963",
    title: "JFK Assassination",
    category: "political",
    shortDescription:
      "President Kennedy's assassination in Dallas shocked the nation. The Dow fell 2.9% before the exchange closed early, but recovered all losses within days.",
    longDescription:
      "President John F. Kennedy was assassinated in Dallas, Texas, on November 22, 1963, shocking the nation and the world. The New York Stock Exchange closed at 2:07 PM, about 30 minutes after the first reports, with the Dow down 2.9%. Trading volume had surged as panicked investors rushed to sell.\n\nRemarkably, the market reversed course almost immediately. When the NYSE reopened on Monday, November 25, the Dow surged 4.5%, more than recovering its losses. The rapid recovery reflected confidence in the orderly transfer of power to President Lyndon Johnson, who moved quickly to assure continuity of Kennedy's economic policies. Johnson's subsequent legislative agenda — including major tax cuts and the Great Society programs — proved broadly supportive of economic growth and corporate profits.",
  },
  {
    year: 1964,
    date: "July 2, 1964",
    title: "Civil Rights Act / Gulf of Tonkin",
    category: "political",
    shortDescription:
      "The Civil Rights Act banned discrimination while the Gulf of Tonkin Resolution authorized military escalation in Vietnam, defining the decade's two great upheavals.",
    longDescription:
      "The Civil Rights Act of 1964, signed by President Johnson on July 2, outlawed discrimination based on race, color, religion, sex, or national origin. It was the most sweeping civil rights legislation since Reconstruction and fundamentally transformed American society. Just weeks later, the Gulf of Tonkin Resolution gave Johnson broad authority to escalate military operations in Vietnam.\n\nThese two events defined the central tensions of the 1960s. The Civil Rights Act, along with the Voting Rights Act of 1965, gradually opened economic opportunities for millions of Americans and expanded the consumer base. Meanwhile, escalation in Vietnam would eventually drain government resources, fuel inflation, erode public trust in government, and contribute to the social upheaval that unsettled markets in the late 1960s.",
  },
  {
    year: 1965,
    date: "July 30, 1965",
    title: "Medicare and Medicaid Created",
    category: "political",
    shortDescription:
      "President Johnson signed Medicare and Medicaid into law, creating government health insurance for the elderly and poor that would reshape the U.S. healthcare economy.",
    longDescription:
      "On July 30, 1965, President Johnson signed the Social Security Amendments creating Medicare (health insurance for Americans 65+) and Medicaid (health coverage for low-income Americans). The signing ceremony was held in Independence, Missouri, with former President Harry Truman — who had first proposed national health insurance in 1945 — receiving the first Medicare card.\n\nMedicare and Medicaid represented the largest expansion of the social safety net since Social Security itself. The programs would grow to become among the largest expenditures in the federal budget, profoundly shaping the healthcare industry, pharmaceutical companies, and hospital systems. For investors, the creation of a massive government-funded healthcare market laid the groundwork for the modern healthcare sector's emergence as one of the largest components of the U.S. economy and stock market.",
  },
  {
    year: 1968,
    date: "April-June 1968",
    title: "MLK & RFK Assassinations",
    category: "political",
    shortDescription:
      "The assassinations of Martin Luther King Jr. and Robert F. Kennedy convulsed the nation with grief and unrest, deepening the social crisis of the late 1960s.",
    longDescription:
      "The assassinations of Dr. Martin Luther King Jr. on April 4, 1968, and Senator Robert F. Kennedy on June 5, 1968, plunged the nation into profound turmoil. King's murder sparked riots in over 100 cities, while Kennedy's death eliminated the most compelling anti-war presidential candidate. Combined with the Tet Offensive in Vietnam and the chaos of the 1968 Democratic Convention, these events made 1968 one of the most traumatic years in modern American history.\n\nDespite the social upheaval, the stock market proved surprisingly resilient, with the S&P 500 actually gaining about 8% in 1968. However, the deepening divisions over Vietnam, rising inflation from LBJ's \"guns and butter\" fiscal policy, and growing social unrest set the stage for the bear market of 1968-1970. The political and economic turbulence of the late 1960s would cast a long shadow over the 1970s.",
  },
  {
    year: 1971,
    date: "August 15, 1971",
    title: "Nixon Ends Gold Standard",
    category: "economic",
    shortDescription:
      "President Nixon unilaterally ended dollar-gold convertibility, destroying the Bretton Woods system and ushering in the era of floating exchange rates.",
    longDescription:
      "On August 15, 1971, President Nixon announced that the United States would no longer convert dollars to gold at the fixed rate of $35 per ounce, effectively ending the Bretton Woods international monetary system that had governed global finance since 1944. The decision, made without consulting international allies, became known as the \"Nixon Shock.\"\n\nThe immediate market reaction was positive — the Dow jumped 3.3% the next day as investors welcomed the accompanying wage and price controls designed to fight inflation. However, the long-term consequences were profound. The end of the gold standard removed a critical discipline on monetary policy, contributing to the inflationary spiral of the 1970s. The shift to floating exchange rates created entirely new markets (currency trading) and risks (currency crises). The dollar's value relative to gold would eventually rise from $35 to over $2,000, reflecting decades of monetary expansion.",
  },
  {
    year: 1972,
    date: "June 17, 1972",
    title: "Watergate Break-in",
    category: "political",
    shortDescription:
      "The bungled burglary at Democratic headquarters in the Watergate complex began a political scandal that would ultimately force President Nixon's resignation.",
    longDescription:
      "Five men connected to President Nixon's re-election campaign were arrested breaking into the Democratic National Committee headquarters at the Watergate complex on June 17, 1972. What initially seemed like a minor political burglary would unravel over the next two years into the greatest political scandal in American history, revealing systematic abuse of power, obstruction of justice, and corruption at the highest levels of government.\n\nThe stock market initially ignored Watergate — the S&P 500 rose 15% in 1972 as Nixon won re-election in a landslide. However, as the scandal deepened through 1973 and 1974, combining with the oil crisis and rising inflation, the political uncertainty contributed to one of the worst bear markets of the 20th century. The S&P 500 ultimately fell 48% from its January 1973 peak to its October 1974 trough.",
  },
  {
    year: 1973,
    date: "October 1973",
    title: "Oil Embargo / OPEC Crisis",
    category: "geopolitical",
    shortDescription:
      "Arab OPEC members imposed an oil embargo against the U.S. for supporting Israel, quadrupling oil prices and triggering stagflation and a severe bear market.",
    longDescription:
      "In October 1973, Arab members of OPEC imposed an oil embargo against the United States and other Western nations in retaliation for their support of Israel during the Yom Kippur War. The price of oil quadrupled from $3 to $12 per barrel, sending shockwaves through the global economy. Americans faced gasoline shortages, long lines at filling stations, and a sudden realization of their dependence on foreign oil.\n\nThe oil shock triggered a devastating period of \"stagflation\" — simultaneous economic stagnation and high inflation — that confounded policymakers trained to see inflation and unemployment as inversely related. The S&P 500 fell 48% from peak to trough during the 1973-1974 bear market, one of the worst declines of the post-war era. The crisis permanently reshaped American energy policy, industrial strategy, and consumer behavior, while OPEC emerged as a powerful force in global economics and geopolitics.",
  },
  {
    year: 1974,
    date: "August 9, 1974",
    title: "Nixon Resigns",
    category: "political",
    shortDescription:
      "Richard Nixon became the first U.S. president to resign, ending the Watergate crisis. The market was mid-crash but would bottom two months later.",
    longDescription:
      "Facing near-certain impeachment and removal from office, President Richard Nixon resigned on August 9, 1974, becoming the only U.S. president to do so. Vice President Gerald Ford assumed the presidency and controversially pardoned Nixon one month later. The ordeal had consumed American politics for over two years and severely damaged public trust in government.\n\nThe stock market was already in the grip of a severe bear market driven by the oil crisis, inflation, and economic recession. Nixon's resignation actually removed some political uncertainty, but the market continued falling until October 1974. The 1973-1974 bear market ultimately destroyed nearly half the value of the S&P 500 and traumatized a generation of investors. The combination of Watergate, the oil crisis, and stagflation made the early-to-mid 1970s one of the most difficult periods in modern market history.",
  },
  {
    year: 1979,
    date: "January-November 1979",
    title: "Iranian Revolution / Second Oil Crisis",
    category: "geopolitical",
    shortDescription:
      "The Iranian Revolution disrupted global oil supplies for a second time in the decade, doubling oil prices and deepening the era of stagflation.",
    longDescription:
      "The Iranian Revolution of 1979, which overthrew the U.S.-backed Shah and installed Ayatollah Khomeini's theocratic government, disrupted Iranian oil production and triggered the second major oil shock of the decade. Oil prices more than doubled from $14 to $35 per barrel, reigniting inflation just as the economy was struggling to recover from the first oil crisis.\n\nThe revolution had profound geopolitical consequences beyond oil markets. The seizure of 52 American hostages at the U.S. Embassy in Tehran in November 1979 dominated the final year of the Carter presidency. The loss of Iran as an American ally fundamentally reshaped Middle Eastern geopolitics. For the economy, the second oil shock pushed inflation above 13% and forced the Federal Reserve into the aggressive rate hikes under Paul Volcker that would define the early 1980s.",
  },
  {
    year: 1980,
    date: "March 1980",
    title: "Volcker Raises Rates to 20%",
    category: "economic",
    shortDescription:
      "Fed Chairman Paul Volcker raised the federal funds rate to an unprecedented 20% to crush double-digit inflation, deliberately inducing a severe recession.",
    longDescription:
      "Federal Reserve Chairman Paul Volcker, appointed by President Carter in August 1979, embarked on the most aggressive monetary tightening in Fed history. By March 1980, the federal funds rate hit 20%, the highest level ever. Volcker's explicit goal was to break the back of entrenched inflation, even at the cost of a severe recession — a radical approach after a decade of failed gradual measures.\n\nThe \"Volcker shock\" plunged the economy into back-to-back recessions in 1980 and 1981-1982. Unemployment peaked at 10.8% in late 1982, the highest since the Great Depression. Interest-rate-sensitive industries like housing and auto manufacturing were devastated. However, Volcker's policy ultimately succeeded — inflation fell from 13.5% in 1980 to 3.2% by 1983. The conquest of inflation set the stage for the great secular bull market that would begin in August 1982 and continue, with interruptions, for nearly two decades.",
  },
  {
    year: 1981,
    date: "August 13, 1981",
    title: "Reagan Tax Cuts",
    category: "economic",
    shortDescription:
      "President Reagan signed the Economic Recovery Tax Act, cutting the top income tax rate from 70% to 50% and launching the era of supply-side economics.",
    longDescription:
      "President Ronald Reagan signed the Economic Recovery Tax Act of 1981 on August 13, implementing the largest tax cut in American history at that time. The top marginal income tax rate was slashed from 70% to 50%, with further reductions planned. The legislation embodied the \"supply-side\" economic theory that lower tax rates would stimulate enough economic growth to offset lost revenue.\n\nThe tax cuts, combined with Volcker's conquest of inflation and deregulation of key industries, helped launch a prolonged period of economic expansion. However, the immediate effect was a ballooning federal deficit as revenue fell while defense spending increased sharply. The national debt tripled during the Reagan years. For the stock market, the combination of falling inflation, declining interest rates, and pro-business policies created an extraordinarily favorable environment. The great bull market that began in August 1982 would see the S&P 500 rise more than tenfold over the next 18 years.",
  },
  {
    year: 1986,
    date: "October 22, 1986",
    title: "Tax Reform Act of 1986",
    category: "economic",
    shortDescription:
      "A sweeping bipartisan overhaul of the tax code lowered the top rate from 50% to 28% while eliminating many deductions and loopholes.",
    longDescription:
      "The Tax Reform Act of 1986 represented a rare bipartisan achievement, dramatically simplifying the tax code by lowering rates and broadening the base. The top individual rate fell from 50% to 28%, the lowest since 1931, while many deductions, shelters, and loopholes were eliminated. Corporate tax rates were also reduced, though some business tax breaks were curtailed.\n\nThe reform reshaped investment incentives across the economy. The elimination of real estate tax shelters contributed to overbuilding in commercial real estate, which would lead to the savings and loan crisis. The lower capital gains rates encouraged stock market investment and entrepreneurship. The 1986 reform established principles — lower rates, broader base — that would influence every subsequent tax debate, though the simplicity it achieved would gradually erode as Congress reintroduced complexity.",
  },
  {
    year: 1987,
    date: "October 19, 1987",
    title: "Black Monday Crash",
    category: "financial",
    shortDescription:
      "The Dow crashed 22.6% in a single day — the largest one-day percentage decline in history — driven by portfolio insurance and computerized trading.",
    longDescription:
      "On October 19, 1987 — \"Black Monday\" — the Dow Jones Industrial Average plummeted 508 points, a staggering 22.6% decline in a single trading session. It remains the largest one-day percentage drop in the Dow's history. The crash was amplified by \"portfolio insurance\" — computerized trading strategies that automatically sold futures as prices fell, creating a self-reinforcing cascade of selling.\n\nThe crash erased roughly $500 billion in market value in hours. Fears of a repeat of 1929 gripped Wall Street, and many expected a severe recession to follow. However, Federal Reserve Chairman Alan Greenspan moved swiftly to provide liquidity, announcing before markets opened the next day that the Fed stood ready to support the financial system. This decisive central bank intervention — a template that would be repeated in future crises — helped stabilize markets. The S&P 500 recovered its pre-crash high by mid-1989, and the economy avoided recession entirely. Black Monday led to the introduction of circuit breakers and other market safeguards designed to prevent similar cascading crashes.",
  },
  {
    year: 1989,
    date: "November 9, 1989",
    title: "Fall of the Berlin Wall",
    category: "geopolitical",
    shortDescription:
      "The Berlin Wall fell, symbolizing the end of the Cold War and opening new markets in Eastern Europe that would fuel global economic integration.",
    longDescription:
      "The fall of the Berlin Wall on November 9, 1989, was the defining moment of the Cold War's end. As East Germans flooded through newly opened border crossings, the physical and ideological divide that had separated Europe for 28 years crumbled. Within a year, Germany was reunified; within two years, the Soviet Union itself would dissolve.\n\nFor financial markets, the end of the Cold War was profoundly positive. Defense spending could be reduced (the \"peace dividend\"), freeing resources for private investment. Billions of new consumers and workers in former communist countries were integrated into the global market economy. The collapse of the Soviet model discredited central planning and accelerated the global trend toward market-oriented policies, privatization, and trade liberalization. These forces contributed to the extraordinary global economic expansion of the 1990s.",
  },
  {
    year: 1990,
    date: "August 2, 1990",
    title: "Iraq Invades Kuwait",
    category: "geopolitical",
    shortDescription:
      "Saddam Hussein's invasion of Kuwait sparked a 20% market correction as oil prices spiked, though the swift Gulf War victory led to a rapid recovery.",
    longDescription:
      "Iraq's invasion of Kuwait on August 2, 1990, triggered an immediate spike in oil prices from $21 to $46 per barrel and sent the S&P 500 into a 20% correction over the following three months. The invasion threatened Saudi Arabia and the stability of global oil supplies, raising fears of a prolonged conflict in the Middle East.\n\nThe U.S.-led coalition's decisive military victory in Operation Desert Storm (January-February 1991) resolved the crisis far more quickly than markets had feared. Oil prices collapsed, the stock market rallied sharply, and the brief recession of 1990-1991 gave way to the longest economic expansion in American history at that time. The Gulf War established the post-Cold War pattern of American military dominance and demonstrated the market's ability to recover quickly from geopolitical shocks with clear resolutions.",
  },
  {
    year: 1991,
    date: "December 26, 1991",
    title: "Soviet Union Dissolves",
    category: "geopolitical",
    shortDescription:
      "The dissolution of the Soviet Union ended the Cold War, eliminating the existential threat of superpower nuclear conflict and reshaping global markets.",
    longDescription:
      "The Soviet Union officially dissolved on December 26, 1991, ending 74 years of communist rule and the 45-year Cold War. The dissolution created 15 independent republics and marked the definitive end of the bipolar world order that had shaped global politics, economics, and military strategy since 1945.\n\nThe end of the Soviet Union had far-reaching economic consequences. The \"peace dividend\" allowed defense budgets to shrink, while former Soviet states and Eastern European countries opened to Western trade and investment. The ideological triumph of capitalism and free markets accelerated globalization, deregulation, and financial market integration worldwide. These forces helped fuel the remarkable economic and market performance of the 1990s.",
  },
  {
    year: 1993,
    date: "December 8, 1993",
    title: "NAFTA Signed",
    category: "economic",
    shortDescription:
      "The North American Free Trade Agreement created the world's largest free trade zone, eliminating most tariffs between the U.S., Canada, and Mexico.",
    longDescription:
      "The North American Free Trade Agreement, signed into law by President Clinton on December 8, 1993, created a free trade zone encompassing 450 million people and over $17 trillion in combined GDP. NAFTA phased out most tariffs on goods traded between the United States, Canada, and Mexico over a 15-year period.\n\nNAFTA became one of the most controversial trade agreements in American history. Supporters credited it with boosting trade, lowering consumer prices, and promoting economic growth. Critics blamed it for accelerating the loss of manufacturing jobs to Mexico and suppressing American wages. The agreement reshaped North American supply chains, particularly in the automotive and agricultural sectors, and set the template for subsequent U.S. trade agreements. NAFTA was eventually replaced by the USMCA in 2020 under the Trump administration.",
  },
  {
    year: 1994,
    date: "February-November 1994",
    title: "Bond Massacre / Tequila Crisis",
    category: "financial",
    shortDescription:
      "The Fed's surprise rate hikes devastated global bond markets, while Mexico's peso crisis triggered the first emerging market bailout of the modern era.",
    longDescription:
      "In February 1994, the Federal Reserve began unexpectedly raising interest rates, triggering a global bond market selloff that became known as the \"Great Bond Massacre.\" Long-term Treasury yields surged from 5.8% to over 8%, inflicting massive losses on bond investors worldwide. Orange County, California, declared bankruptcy after its investment pool lost $1.7 billion on leveraged bond bets.\n\nLater that year, Mexico devalued the peso in December, triggering a severe financial crisis that threatened to spread across Latin America and emerging markets globally. The Clinton administration organized a controversial $50 billion rescue package, establishing the precedent of international financial bailouts for countries experiencing currency crises. The \"Tequila Crisis\" was a harbinger of the larger emerging market crises that would strike Asia, Russia, and Brazil later in the decade.",
  },
  {
    year: 1997,
    date: "July 1997",
    title: "Asian Financial Crisis",
    category: "financial",
    shortDescription:
      "Currency collapses swept across Southeast Asia as the Thai baht, Indonesian rupiah, and Korean won plunged, threatening global financial stability.",
    longDescription:
      "The Asian Financial Crisis began in July 1997 when Thailand was forced to float the baht after running out of foreign reserves to defend its fixed exchange rate. The crisis rapidly spread to Indonesia, South Korea, Malaysia, and the Philippines as investors fled emerging market assets. Currencies collapsed, stock markets crashed, and several Asian economies fell into deep recessions.\n\nThe crisis exposed the dangers of fixed exchange rates, crony capitalism, and excessive foreign-currency borrowing that had characterized the \"Asian miracle\" economies. The IMF provided controversial bailout packages totaling over $100 billion, but the conditions attached — fiscal austerity and structural reforms — deepened the initial downturns. The U.S. stock market experienced brief volatility but ultimately shrugged off the crisis, as lower commodity prices and a flight to safety into U.S. assets actually benefited American markets.",
  },
  {
    year: 1998,
    date: "August-September 1998",
    title: "LTCM Collapse / Russian Default",
    category: "financial",
    shortDescription:
      "Russia's debt default triggered the near-collapse of hedge fund LTCM, requiring a Fed-orchestrated rescue to prevent systemic financial meltdown.",
    longDescription:
      "Russia's default on its domestic debt in August 1998 sent shockwaves through global markets, but the real systemic threat came from Long-Term Capital Management (LTCM), a highly leveraged hedge fund whose positions unraveled catastrophically. LTCM, founded by Nobel laureates and former Salomon Brothers traders, had built $125 billion in positions on just $4.7 billion in equity, with derivatives exposure exceeding $1 trillion.\n\nThe Federal Reserve Bank of New York orchestrated a private rescue, convincing 14 major banks to inject $3.6 billion to prevent LTCM's chaotic liquidation from destabilizing the entire financial system. Fed Chairman Greenspan also cut interest rates three times in quick succession. The episode foreshadowed the much larger financial crisis of 2008 and raised critical questions about \"too big to fail,\" the risks of excessive leverage, and the limitations of sophisticated financial models. Despite the turmoil, the S&P 500 finished 1998 with a 27% gain.",
  },
  {
    year: 1999,
    date: "January 1, 1999",
    title: "Euro Introduced / Gramm-Leach-Bliley",
    category: "economic",
    shortDescription:
      "The euro launched as a new common currency for 11 European nations, while the U.S. repealed Glass-Steagall, allowing banks to combine commercial and investment banking.",
    longDescription:
      "The euro was introduced on January 1, 1999, initially as an electronic currency for 11 European Union member states (physical coins and notes followed in 2002). The creation of a common currency for much of Europe was an unprecedented monetary experiment, designed to deepen economic integration and rival the dollar's global dominance.\n\nIn November 1999, President Clinton signed the Gramm-Leach-Bliley Act, repealing the Glass-Steagall Act's 66-year-old separation between commercial banking, investment banking, and insurance. The law ratified consolidation that was already occurring in the financial industry and enabled the creation of financial supermarkets like Citigroup. Critics would later argue that the repeal contributed to the excessive risk-taking that led to the 2008 financial crisis, though this connection remains debated among economists.",
  },
  {
    year: 2000,
    date: "March 10, 2000",
    title: "Dot-com Bubble Peak",
    category: "financial",
    shortDescription:
      "The NASDAQ hit its all-time high of 5,048, marking the peak of the dot-com bubble. The subsequent crash would destroy $5 trillion in market value.",
    longDescription:
      "The NASDAQ Composite reached 5,048.62 on March 10, 2000, the apex of the dot-com bubble that had seen technology stocks soar to extraordinary valuations. Companies with no revenue or profits commanded multi-billion-dollar market capitalizations based on \"eyeballs,\" \"clicks,\" and promises of revolutionary business models. The price-to-earnings ratio of the S&P 500 reached 44, more than double its historical average.\n\nThe bubble's collapse was swift and devastating. The NASDAQ would ultimately fall 78% to 1,114 in October 2002, destroying roughly $5 trillion in market value. Hundreds of dot-com startups went bankrupt, and even legitimate technology companies like Cisco, Intel, and Amazon lost 80-90% of their value. The crash wiped out the retirement savings of millions of Americans who had concentrated their portfolios in tech stocks. Yet the bubble also funded the buildout of fiber-optic networks, data centers, and internet infrastructure that would enable the genuine digital transformation of the following decades.",
  },
  {
    year: 2001,
    date: "September 11, 2001",
    title: "9/11 Attacks",
    category: "geopolitical",
    shortDescription:
      "Terrorist attacks destroyed the World Trade Center and struck the Pentagon, killing nearly 3,000. Markets closed for four days and fell 12% on reopening.",
    longDescription:
      "The terrorist attacks of September 11, 2001, were the deadliest on American soil in history. Nineteen hijackers crashed four commercial airliners into the World Trade Center towers, the Pentagon, and a field in Pennsylvania, killing 2,977 people. The attacks fundamentally altered American foreign policy, domestic security, and the national psyche.\n\nThe New York Stock Exchange closed for four trading days — the longest shutdown since the Great Depression. When markets reopened on September 17, the Dow fell 684 points (7.1%), beginning a week that saw the index lose 14.3%. The S&P 500 dropped 12% in its first week of trading. However, the Fed aggressively cut interest rates, and Congress passed a $15 billion airline bailout and stimulus measures. The market bottomed not from 9/11 itself but from the broader bear market in October 2002.\n\nThe attacks launched the \"War on Terror,\" including the invasions of Afghanistan and Iraq, which would cost trillions of dollars and reshape global politics for decades. The massive increase in defense and security spending had significant implications for government budgets and affected multiple sectors of the economy.",
  },
  {
    year: 2001,
    date: "December 2, 2001",
    title: "Enron Collapse",
    category: "financial",
    shortDescription:
      "Energy giant Enron filed for bankruptcy in the largest corporate fraud scandal in U.S. history, destroying $74 billion in shareholder value and exposing systemic accounting failures.",
    longDescription:
      "Enron Corporation, once the seventh-largest company in America and a Wall Street darling, filed for bankruptcy on December 2, 2001, after revelations of systematic accounting fraud. The company had used off-balance-sheet entities to hide billions in debt and inflate profits, with the complicity of its auditor Arthur Andersen and the willful blindness of Wall Street analysts and rating agencies.\n\nThe Enron scandal destroyed $74 billion in shareholder value and wiped out the retirement savings of thousands of employees who had been encouraged to hold company stock in their 401(k) plans. Arthur Andersen, one of the \"Big Five\" accounting firms, was convicted of obstruction of justice and collapsed. The scandal, along with subsequent frauds at WorldCom and Tyco, led directly to the Sarbanes-Oxley Act of 2002, which imposed strict new requirements on corporate governance, financial reporting, and auditor independence.",
  },
  {
    year: 2002,
    date: "July 30, 2002",
    title: "Sarbanes-Oxley Act",
    category: "financial",
    shortDescription:
      "Congress passed sweeping corporate governance reforms in response to Enron and WorldCom scandals, imposing new accountability requirements on public companies.",
    longDescription:
      "The Sarbanes-Oxley Act, signed by President George W. Bush on July 30, 2002, was the most significant reform of corporate governance since the securities laws of the 1930s. The law required CEOs and CFOs to personally certify financial statements, established the Public Company Accounting Oversight Board, and imposed criminal penalties for corporate fraud.\n\nSarbanes-Oxley was passed in direct response to the wave of corporate scandals — Enron, WorldCom, Tyco, and others — that had destroyed investor confidence during the dot-com bust. While critics argued the law imposed excessive compliance costs (particularly on smaller public companies) and contributed to a decline in U.S. IPOs, supporters credited it with restoring investor trust and improving the quality of financial reporting. The law established new standards for corporate accountability that influenced governance reforms worldwide.",
  },
  {
    year: 2003,
    date: "March 20, 2003",
    title: "Iraq War Begins",
    category: "geopolitical",
    shortDescription:
      "The U.S. invaded Iraq, citing weapons of mass destruction. Markets initially rallied on the 'certainty' of action after months of uncertainty.",
    longDescription:
      "The United States invaded Iraq on March 20, 2003, launching \"Operation Iraqi Freedom\" with a \"shock and awe\" bombing campaign. The Bush administration justified the war by claiming Iraq possessed weapons of mass destruction — claims that were later proven false. The initial military campaign toppled Saddam Hussein's government within weeks, but the subsequent occupation and insurgency would continue for years.\n\nParadoxically, the stock market rallied strongly once the invasion began. The S&P 500 had been declining amid uncertainty about whether war would occur, and the market followed the Wall Street adage to \"buy the war\" once the uncertainty resolved. The S&P 500 bottomed in March 2003 — the final low of the dot-com bear market — and began a four-year bull run. However, the Iraq War's eventual cost (over $2 trillion) and the geopolitical instability it created had lasting economic consequences.",
  },
  {
    year: 2007,
    date: "February-August 2007",
    title: "Subprime Crisis Begins",
    category: "financial",
    shortDescription:
      "Rising mortgage defaults exposed the fragility of the housing bubble, with HSBC and Bear Stearns hedge funds providing early warning signs of the coming financial catastrophe.",
    longDescription:
      "The first signs of the subprime mortgage crisis appeared in February 2007 when HSBC announced unexpectedly large losses on U.S. mortgage-related investments. In June, two Bear Stearns hedge funds heavily invested in subprime mortgage-backed securities collapsed, and by August, the crisis had spread globally as BNP Paribas froze three investment funds citing inability to value their subprime assets.\n\nThese early tremors revealed the vast hidden risks embedded in the global financial system. Years of lax lending standards, financial engineering (CDOs, CDO-squareds), and the assumption that housing prices could never decline nationwide had created a massive, interconnected web of toxic assets. Rating agencies had stamped AAA ratings on securities that would soon be worthless. The S&P 500 actually reached its all-time high in October 2007, even as the foundation of the financial system was crumbling — a testament to market complacency in the face of mounting evidence of systemic risk.",
  },
  {
    year: 2008,
    date: "September 15, 2008",
    title: "Lehman Brothers Collapse / TARP",
    category: "financial",
    shortDescription:
      "Lehman Brothers' bankruptcy triggered the worst financial crisis since the Great Depression. The $700B TARP bailout and Fed emergency measures prevented total system collapse.",
    longDescription:
      "The bankruptcy of Lehman Brothers on September 15, 2008, transformed a serious financial crisis into an existential threat to the global economic system. As the fourth-largest U.S. investment bank collapsed, counterparty risk cascaded through the financial system, credit markets froze, and the commercial paper market — the lifeblood of corporate short-term financing — virtually shut down. AIG, the world's largest insurance company, required an $85 billion government rescue the next day.\n\nCongress initially rejected the $700 billion Troubled Asset Relief Program (TARP) on September 29, sending the Dow down 778 points — its largest single-day point drop in history. A revised TARP passed on October 3, but the damage was done. The S&P 500 would fall 57% from its October 2007 peak to its March 2009 trough, erasing trillions in household wealth. Unemployment peaked at 10%, millions of homes were foreclosed, and the global economy experienced its worst recession since the 1930s.\n\nThe crisis prompted extraordinary policy responses: the Fed slashed rates to zero, launched quantitative easing (QE), and created emergency lending facilities. The government bailed out banks, auto manufacturers, and AIG. These interventions prevented a complete financial system collapse but sparked fierce debates about moral hazard, inequality, and the power of financial institutions that continue to this day.",
  },
  {
    year: 2009,
    date: "March 9, 2009",
    title: "Market Bottom / QE1 Begins",
    category: "financial",
    shortDescription:
      "The S&P 500 hit 666, marking the crisis bottom. The Fed's first round of quantitative easing began to stabilize markets and launch the longest bull market in history.",
    longDescription:
      "On March 9, 2009, the S&P 500 touched an intraday low of 666.79 — down 57% from its October 2007 peak and at levels not seen since 1996. The market had fallen so far that many feared a complete collapse of the financial system. Yet this moment of maximum despair marked the exact bottom of the bear market.\n\nThe Federal Reserve had launched its first round of quantitative easing (QE1) in November 2008, eventually purchasing $1.75 trillion in mortgage-backed securities and Treasury bonds. Combined with TARP, stress tests for major banks, and coordinated global stimulus, these measures gradually restored confidence. The bull market that began on March 9, 2009, would become the longest in history, lasting until the COVID crash of February 2020 — nearly 11 years during which the S&P 500 rose over 400%. The recovery also inaugurated an era of unconventional monetary policy that would reshape markets and fuel debates about asset inflation, inequality, and the limits of central bank power.",
  },
  {
    year: 2010,
    date: "May-July 2010",
    title: "Flash Crash / Dodd-Frank Act",
    category: "financial",
    shortDescription:
      "The Dow plunged 1,000 points in minutes during the Flash Crash, while the Dodd-Frank Act imposed the most sweeping financial regulations since the 1930s.",
    longDescription:
      "On May 6, 2010, the Dow Jones Industrial Average plunged nearly 1,000 points in minutes before largely recovering, in what became known as the \"Flash Crash.\" Individual stocks briefly traded at absurd prices — Accenture fell to one cent while Apple hit $100,000. The crash exposed the risks of high-frequency trading and the fragility of modern electronic markets.\n\nTwo months later, President Obama signed the Dodd-Frank Wall Street Reform and Consumer Protection Act, the most comprehensive financial regulation since the New Deal. The law created the Consumer Financial Protection Bureau, imposed new capital requirements on banks, restricted proprietary trading (the Volcker Rule), and mandated central clearing of derivatives. While supporters argued Dodd-Frank made the financial system safer, critics contended it imposed excessive compliance costs and reduced credit availability.",
  },
  {
    year: 2011,
    date: "August 5, 2011",
    title: "U.S. Credit Downgrade / European Debt Crisis",
    category: "financial",
    shortDescription:
      "S&P downgraded the U.S. credit rating for the first time in history amid a debt ceiling crisis, while Europe's sovereign debt crisis threatened the eurozone.",
    longDescription:
      "Standard & Poor's downgraded the United States' credit rating from AAA to AA+ on August 5, 2011, citing political dysfunction around the debt ceiling debate. The downgrade — the first in American history — came after a bruising political battle in which Congressional Republicans threatened to allow a government default. The S&P 500 fell 17% over three weeks.\n\nSimultaneously, Europe's sovereign debt crisis intensified as investors questioned the solvency of Greece, Ireland, Portugal, Spain, and Italy. Fears that the eurozone might break apart drove government bond yields to unsustainable levels. The combined U.S. and European crises created a 19% correction in the S&P 500, though the market recovered relatively quickly as the Fed signaled continued easy monetary policy and European authorities scrambled to contain their crisis.",
  },
  {
    year: 2012,
    date: "July 26, 2012",
    title: "ECB 'Whatever It Takes'",
    category: "economic",
    shortDescription:
      "ECB President Mario Draghi pledged to do 'whatever it takes' to preserve the euro, instantly calming markets and marking the turning point of the European debt crisis.",
    longDescription:
      "On July 26, 2012, European Central Bank President Mario Draghi delivered what may be the most consequential sentence in central banking history: \"Within our mandate, the ECB is ready to do whatever it takes to preserve the euro. And believe me, it will be enough.\" The statement immediately calmed markets that had been pricing in a possible eurozone breakup.\n\nDraghi's words, backed by the subsequent announcement of the Outright Monetary Transactions (OMT) program, effectively served as an unlimited backstop for eurozone sovereign debt. Bond yields in Spain and Italy dropped sharply, and the existential crisis of the euro receded. The episode demonstrated the extraordinary power of central bank communication and forward guidance. It also reinforced the post-2008 paradigm in which central banks served as the ultimate backstop for financial markets.",
  },
  {
    year: 2013,
    date: "May 22, 2013",
    title: "Taper Tantrum",
    category: "economic",
    shortDescription:
      "Fed Chairman Bernanke's suggestion that the Fed might begin tapering QE triggered a sharp selloff in bonds, revealing markets' deep dependence on central bank support.",
    longDescription:
      "On May 22, 2013, Fed Chairman Ben Bernanke testified before Congress that the Fed might begin reducing (\"tapering\") its monthly bond purchases if the economic outlook continued to improve. The mere suggestion of slightly less accommodative monetary policy triggered a violent reaction: the 10-year Treasury yield surged from 1.6% to 3.0% over the following four months, and emerging market currencies and bonds sold off sharply.\n\nThe \"Taper Tantrum\" revealed how dependent financial markets had become on quantitative easing and ultra-low interest rates. The episode demonstrated that unwinding unconventional monetary policy would be extraordinarily difficult, as markets had become conditioned to expect perpetual central bank support. The Fed ultimately delayed its taper until December 2013, and the experience shaped its future communications strategy, with policymakers taking great care to prepare markets gradually for any policy changes.",
  },
  {
    year: 2015,
    date: "August 2015",
    title: "China Devaluation / Market Turmoil",
    category: "financial",
    shortDescription:
      "China's surprise currency devaluation and slowing growth fears sparked a global market selloff, with the Dow falling over 1,000 points at the open on August 24.",
    longDescription:
      "On August 11, 2015, the People's Bank of China unexpectedly devalued the yuan by nearly 2%, sparking fears about the health of the Chinese economy — the world's second largest. Global markets sold off sharply as investors worried that China's slowing growth could drag down the world economy. The S&P 500 dropped 11% in just six trading days.\n\nOn August 24, dubbed \"Black Monday,\" the Dow Jones plunged over 1,000 points at the market open before partially recovering. The extreme volatility exposed risks in exchange-traded funds (ETFs) and automated trading systems. The selloff proved short-lived, however, as economic data remained solid and central banks signaled continued accommodation. The episode highlighted the growing importance of China to global markets and the potential for dislocations when the world's major economies move in unexpected directions.",
  },
  {
    year: 2016,
    date: "June 23 / November 8, 2016",
    title: "Brexit Vote / Trump Elected",
    category: "political",
    shortDescription:
      "Two shocking political upsets — Britain's vote to leave the EU and Trump's presidential election — initially rattled markets before triggering strong rallies.",
    longDescription:
      "The year 2016 delivered two of the most unexpected political outcomes in modern Western history. On June 23, the United Kingdom voted 52-48% to leave the European Union, shocking markets and political establishments worldwide. The British pound fell to its lowest level in 31 years, and global stocks dropped sharply before recovering within days.\n\nOn November 8, Donald Trump defeated Hillary Clinton to win the U.S. presidency, defying polls and predictions. Dow futures initially plunged 800 points on election night but reversed sharply once investors concluded that Trump's agenda of tax cuts, deregulation, and infrastructure spending would benefit corporate profits. The post-election \"Trump Rally\" added over $1 trillion in market value by year end. Both events reflected rising populist sentiment against globalization, immigration, and established political institutions — forces that would continue to reshape politics and markets.",
  },
  {
    year: 2018,
    date: "January-December 2018",
    title: "Trade War Begins / Vol-mageddon",
    category: "economic",
    shortDescription:
      "The U.S.-China trade war escalated through tariffs and threats, while a volatility blowup in February destroyed short-volatility funds and presaged Q4's 20% correction.",
    longDescription:
      "The year 2018 began with a dramatic volatility event on February 5, when the VIX (volatility index) spiked from 17 to 37 in a single day, destroying several inverse-volatility products and inflicting billions in losses. The event, dubbed \"Vol-mageddon,\" exposed the risks of strategies that had profited from years of low volatility in the post-crisis era.\n\nMore fundamentally, 2018 was defined by the escalating U.S.-China trade war. The Trump administration imposed tariffs on over $250 billion of Chinese goods, and China retaliated with tariffs on American products. Combined with the Federal Reserve's ongoing interest rate hikes, trade uncertainty drove the S&P 500 down 20% from its September peak to its Christmas Eve trough. The Q4 correction was the worst December for stocks since the Great Depression, and it ultimately prompted the Fed to pause and then reverse its rate hikes in 2019.",
  },
  {
    year: 2020,
    date: "February-March 2020",
    title: "COVID-19 Pandemic",
    category: "pandemic",
    shortDescription:
      "COVID-19 triggered the fastest bear market in history — a 34% crash in just 23 trading days — followed by the most rapid recovery ever, fueled by unprecedented fiscal and monetary stimulus.",
    longDescription:
      "The COVID-19 pandemic triggered the most rapid bear market in stock market history. The S&P 500 fell 34% in just 23 trading days from February 19 to March 23, 2020, as the world confronted an unprecedented global shutdown. Economic activity collapsed almost overnight as lockdowns halted commerce, travel, and social interaction. Unemployment claims surged to nearly 7 million per week, shattering all previous records.\n\nThe policy response was equally unprecedented in speed and scale. The Federal Reserve slashed rates to zero, launched unlimited quantitative easing, and created emergency lending facilities for corporate bonds, municipal bonds, and small businesses. Congress passed the $2.2 trillion CARES Act, providing direct payments to citizens, enhanced unemployment benefits, and forgivable loans to businesses. Combined fiscal and monetary stimulus exceeded $5 trillion.\n\nThe market's recovery was as dramatic as its decline. The S&P 500 regained its all-time high by August 2020 — a five-month recovery from the fastest bear market in history. The rally was led by technology stocks that benefited from the shift to remote work, e-commerce, and digital services. The pandemic accelerated years of digital transformation into months, permanently altering how people work, shop, communicate, and invest.",
  },
  {
    year: 2021,
    date: "January 2021",
    title: "Meme Stock Mania / Infrastructure Bill",
    category: "financial",
    shortDescription:
      "Retail traders organized on Reddit to create short squeezes in GameStop and other 'meme stocks,' while Congress passed a $1.2 trillion infrastructure package.",
    longDescription:
      "In January 2021, millions of retail traders organized through the Reddit forum WallStreetBets orchestrated a massive short squeeze in GameStop, driving the stock from $20 to over $480 in weeks. The episode forced hedge fund Melvin Capital to accept a $2.75 billion bailout and prompted Robinhood, the popular trading app, to controversially restrict buying — sparking Congressional hearings and accusations of market manipulation.\n\nThe meme stock phenomenon was fueled by stimulus checks, commission-free trading, pandemic boredom, and social media virality. It represented a fundamental shift in market dynamics as retail traders gained the ability to coordinate en masse and challenge institutional investors. Later in 2021, President Biden signed the $1.2 trillion Infrastructure Investment and Jobs Act, the largest infrastructure spending package in decades, promising investments in roads, bridges, broadband, and electric vehicle charging networks.",
  },
  {
    year: 2022,
    date: "February-October 2022",
    title: "Russia Invades Ukraine / Fed Rate Hikes",
    category: "geopolitical",
    shortDescription:
      "Russia's invasion of Ukraine disrupted global energy and food markets, while the Fed launched its most aggressive rate hike cycle in 40 years to combat surging inflation.",
    longDescription:
      "Russia's full-scale invasion of Ukraine on February 24, 2022, triggered the largest military conflict in Europe since World War II. The invasion and subsequent Western sanctions disrupted global energy markets, sending oil prices above $130 per barrel and European natural gas prices to record highs. Global food prices also surged as Ukraine and Russia — major grain exporters — saw their exports curtailed.\n\nThe geopolitical crisis compounded an inflation problem that had been building since 2021. U.S. inflation reached 9.1% in June 2022, the highest in 40 years, driven by pandemic stimulus, supply chain disruptions, and now energy price shocks. The Federal Reserve responded with the most aggressive rate hike cycle since the early 1980s, raising the federal funds rate from near zero to 4.5% by year end. The resulting bear market saw the S&P 500 fall 25% and the NASDAQ plunge 33%, with high-growth technology stocks and speculative assets like cryptocurrencies suffering particularly severe losses.",
  },
  {
    year: 2023,
    date: "March 10, 2023",
    title: "SVB Collapse / Regional Bank Crisis",
    category: "financial",
    shortDescription:
      "Silicon Valley Bank's sudden collapse sparked a regional banking crisis, forcing the Fed to create emergency lending facilities to prevent contagion.",
    longDescription:
      "Silicon Valley Bank (SVB), the 16th-largest bank in the United States, collapsed on March 10, 2023, in the second-largest bank failure in American history. SVB had invested heavily in long-duration bonds that plunged in value as the Fed raised rates, creating massive unrealized losses. When the bank announced a capital raise to cover losses, depositors — primarily tech startups — panicked and withdrew $42 billion in a single day, enabled by the speed of digital banking.\n\nThe failure of SVB was followed within days by the closure of Signature Bank and the near-failure of First Republic Bank (which was eventually seized and sold to JPMorgan). The FDIC guaranteed all deposits at failed banks, while the Fed created the Bank Term Funding Program to provide liquidity to other banks facing similar unrealized losses. The crisis raised fundamental questions about bank regulation, the impact of social media on bank runs, and the risks created by the rapid rise in interest rates. Despite the banking turmoil, the broader stock market proved resilient, with the S&P 500 gaining 24% for the full year 2023.",
  },
  {
    year: 2024,
    date: "Throughout 2024",
    title: "AI Boom / Magnificent 7 Dominance",
    category: "technological",
    shortDescription:
      "The AI revolution drove the 'Magnificent 7' tech stocks to dominate market returns, with Nvidia alone adding over $2 trillion in market cap.",
    longDescription:
      "The year 2024 was defined by the artificial intelligence boom, as massive investments in AI infrastructure, chips, and applications drove extraordinary gains in a narrow group of mega-cap technology stocks. The \"Magnificent 7\" — Apple, Microsoft, Alphabet, Amazon, Nvidia, Meta, and Tesla — accounted for a disproportionate share of the S&P 500's returns, raising concerns about market concentration not seen since the dot-com era.\n\nNvidia emerged as the poster child of the AI boom, its stock rising dramatically as demand for its GPU chips from data centers, cloud providers, and AI startups seemed insatiable. The company briefly became the world's most valuable by market capitalization. The AI investment cycle drew comparisons to previous technology bubbles, though proponents argued that AI's transformative potential justified elevated valuations. The S&P 500 gained over 23% in 2024, though the concentration of gains in a handful of stocks sparked debate about the health and breadth of the bull market.",
  },
  {
    year: 2025,
    date: "January-February 2025",
    title: "Tariff Escalation",
    category: "economic",
    shortDescription:
      "A new wave of U.S. tariffs on Chinese, Canadian, and Mexican goods rattled global markets, reigniting fears of trade wars and economic fragmentation.",
    longDescription:
      "In early 2025, the Trump administration announced sweeping new tariffs on imports from China, Canada, and Mexico, escalating trade tensions that had simmered since 2018. The tariffs, targeting a broad range of goods including electronics, automobiles, and agricultural products, prompted immediate retaliatory measures from affected nations. Global supply chains, still recovering from pandemic disruptions, faced renewed uncertainty.\n\nFinancial markets reacted with increased volatility as investors assessed the potential impact on corporate earnings, consumer prices, and global economic growth. The tariff escalation raised fundamental questions about the future of the rules-based international trading system that had underpinned decades of globalization. Businesses faced difficult decisions about supply chain restructuring, with some accelerating plans to diversify manufacturing away from China while others absorbed higher costs or passed them to consumers.",
  },
];

// ============================================================
// TECHNOLOGY REVOLUTIONS
// ============================================================

export const techRevolutions: TechRevolution[] = [
  {
    name: "Electrification & Mass Production",
    startYear: 1900,
    endYear: 1930,
    description:
      "The widespread adoption of electricity and assembly-line manufacturing transformed American industry and daily life, enabling mass production of consumer goods.",
    keyCompaniesOrInventions: [
      "General Electric",
      "Ford Motor Company",
      "Assembly Line (1913)",
      "Electrification of factories",
      "U.S. Steel",
    ],
  },
  {
    name: "Radio & Telecommunications",
    startYear: 1920,
    endYear: 1940,
    description:
      "Commercial radio broadcasting created the first mass media, transforming entertainment, news, and advertising while spawning new industries.",
    keyCompaniesOrInventions: [
      "RCA",
      "NBC",
      "CBS",
      "AT&T Long Distance",
      "Commercial broadcasting (1920)",
    ],
  },
  {
    name: "Television Era",
    startYear: 1948,
    endYear: 1965,
    description:
      "Television became the dominant medium for entertainment and information, reshaping consumer culture, advertising, and politics.",
    keyCompaniesOrInventions: [
      "RCA/NBC",
      "CBS",
      "ABC",
      "Color TV (1953)",
      "TV advertising industry",
    ],
  },
  {
    name: "Mainframe Computing",
    startYear: 1955,
    endYear: 1975,
    description:
      "Large-scale computers transformed business operations, enabling automated data processing, financial calculations, and scientific research at unprecedented scale.",
    keyCompaniesOrInventions: [
      "IBM System/360",
      "UNIVAC",
      "COBOL/FORTRAN",
      "Mainframe leasing",
      "Data processing industry",
    ],
  },
  {
    name: "Semiconductor Revolution",
    startYear: 1965,
    endYear: 1985,
    description:
      "The invention and miniaturization of integrated circuits launched the semiconductor industry and enabled the computing revolution that followed.",
    keyCompaniesOrInventions: [
      "Intel (founded 1968)",
      "Texas Instruments",
      "Fairchild Semiconductor",
      "Microprocessor (1971)",
      "Moore's Law",
    ],
  },
  {
    name: "Personal Computer Revolution",
    startYear: 1975,
    endYear: 1995,
    description:
      "Personal computers moved computing power from mainframe rooms to desktops, democratizing information technology and creating new software industries.",
    keyCompaniesOrInventions: [
      "Apple II (1977)",
      "IBM PC (1981)",
      "Microsoft Windows",
      "Lotus 1-2-3",
      "Dell, Compaq, HP",
    ],
  },
  {
    name: "Internet & World Wide Web",
    startYear: 1990,
    endYear: 2005,
    description:
      "The commercialization of the Internet and World Wide Web connected billions of people, disrupted traditional industries, and created entirely new business models.",
    keyCompaniesOrInventions: [
      "Netscape",
      "Amazon (1994)",
      "Google (1998)",
      "eBay",
      "Dot-com boom and bust",
    ],
  },
  {
    name: "Mobile & Smartphone Era",
    startYear: 2007,
    endYear: 2020,
    description:
      "The iPhone and subsequent smartphones put powerful computers in billions of pockets, enabling mobile commerce, social media, and the app economy.",
    keyCompaniesOrInventions: [
      "Apple iPhone (2007)",
      "Android/Google",
      "App Store ecosystem",
      "Uber, Instagram, Snapchat",
      "Mobile payments",
    ],
  },
  {
    name: "Cloud Computing & SaaS",
    startYear: 2006,
    endYear: 2025,
    description:
      "Cloud infrastructure replaced on-premises computing, enabling scalable, on-demand computing resources and the software-as-a-service business model.",
    keyCompaniesOrInventions: [
      "Amazon AWS (2006)",
      "Microsoft Azure",
      "Google Cloud",
      "Salesforce",
      "Snowflake, Datadog",
    ],
  },
  {
    name: "AI & Machine Learning Revolution",
    startYear: 2020,
    endYear: 2025,
    description:
      "Breakthroughs in large language models and generative AI launched a new computing paradigm, promising to transform every industry and redefine human-computer interaction.",
    keyCompaniesOrInventions: [
      "OpenAI / ChatGPT",
      "Nvidia GPU dominance",
      "Google DeepMind",
      "Anthropic Claude",
      "Microsoft Copilot",
    ],
  },
];

// ============================================================
// TECH REVOLUTION COLORS
// ============================================================

export const techRevolutionColors: string[] = [
  "rgba(239, 68, 68, 0.06)",   // red
  "rgba(249, 115, 22, 0.06)",  // orange
  "rgba(234, 179, 8, 0.06)",   // yellow
  "rgba(34, 197, 94, 0.06)",   // green
  "rgba(6, 182, 212, 0.06)",   // cyan
  "rgba(59, 130, 246, 0.06)",  // blue
  "rgba(139, 92, 246, 0.06)",  // violet
  "rgba(236, 72, 153, 0.06)",  // pink
  "rgba(20, 184, 166, 0.06)",  // teal
  "rgba(168, 85, 247, 0.06)",  // purple
];
