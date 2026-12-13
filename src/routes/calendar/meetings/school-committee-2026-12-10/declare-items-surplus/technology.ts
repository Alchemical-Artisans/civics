/**
 * The district's list of technology to be declared surplus under item 7 (B):
 * every row of the four landscape pages the portfolio carries after the
 * Consentino music room's form and its photographs, as the city prints them.
 * A data file for the reason the warrant keeps one -- fifty-nine rows of one
 * shape, the Notes column running to hundreds of serial numbers.
 *
 * The list has no heading, no memo over it and no signature: it opens on its
 * own column headings, which the page's table uses, and ends on a TOTAL of
 * 1,202, which `technology.spec.ts` checks the Total Qty column adds up to.
 *
 * The Notes column is two lines in every row, a condition line and then
 * either the serials or "Tracked by count only.", and is kept as those two
 * strings. A row lists fewer serials than its quantity more often than not
 * (Chromebook 11A G8 EE: 546 units, some two hundred serials); that is the
 * list's own, not a cut.
 *
 * Two rows needed reading off the page rather than the text layer:
 *
 * - The Chromebook 11A G8 EE row's serials overflow its cell. The printed
 *   cell stops at "5CD1083YJF, 5CD105JSZJ," -- the trailing comma is the
 *   print's -- and the text layer carries ten more serials that the page
 *   draws underneath the next row and never shows. What is transcribed is
 *   what the page shows.
 * - The Chromebook 11A G8 WW row's own text is interleaved with that
 *   overflow in the text layer; its condition line and its ten serials are
 *   read off the rendered page.
 *
 * Every other row is the text layer, checked against renders of all four
 * pages. The serials are the list's own, including the ones that cannot be
 * right as serials -- "5CDI08HWKQ" with a letter I, "SCD108J1JC" with an S,
 * "167958", "v9-02h573" in lower case -- and the duplicates it carries
 * ("5CD031HDK4" twice in the ProBook 445 G7 row). "Doesnt" is the list's
 * spelling.
 */

/** One row of the list. */
export type Device = {
  category: string
  make: string
  model: string
  quantity: string
  condition: string
  /** "Serials: ..." or "Tracked by count only.", as the list prints it. */
  detail: string
}

/** The list's own TOTAL, which the Total Qty column adds up to. */
export const TOTAL = "1202"

export const DEVICES: Device[] = [
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 11 3180",
    quantity: "1",
    condition: "Condition - No condition noted: 1",
    detail: "Serials: G2NFNH2",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 11 G5",
    quantity: "2",
    condition: "Condition - EOL: 1; No condition noted: 1",
    detail: "Serials: 8CG7383VTK",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 11 G6 EE",
    quantity: "30",
    condition: "Condition - EOL: 23; No condition noted: 7",
    detail:
      "Serials: 5CD9090GYR, 5CD8367WKZ, 5CD9090FDT, 5CD83653L7, 5CD836513P, 5CD8364H93, 5CD0472RV6, 5CD836504W, 5CD8369K1F, 5CD8451CHQ, 5CD8369JYC, 5CD8365171, 5CD9110MTZ, 5CD8369K40, 5CD9126YM1, 5CD9130P4F, 5CD9126YV3, 5CD8369K8K, 5CD9110M9Q, 5CD836514Y",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 11 G8 EE",
    quantity: "384",
    condition:
      "Condition - No condition noted: 142; EOL: 122; Damaged: 105; Damaged beyond repair: 15",
    detail:
      "Serials: 5CD108J2Z2, 5CD1083L6S, 5CD108HXRS, 5CD108J2C6, 5CD1110MZP, 5CD108MR93, 5CD108GKMC, 5CD108HXZG, 5CD108J32K, 5CD108J2DT, 5CD108J2F1, 5CD108GKK1, 5CD108HX70, 5CD10884YR, 5CD1083Y94, 5CD108GKM2, 5CD108GKCY, 5CD108H12T, 5D029C2LP, 5CD108J2G2, 5CD11BR9X, 5CD105K7JH, 5CD029CTWQ, 5CD108HXZ8, 5CD108HXYM, 5CD108HXDE, 5CD029CS5C, 5CD108HY2R, 5CD105S7W3, 5CD108J20K, 5CD105S8FY, 5CD105K7PJ, 5CD029GHPW, 5CD105JRM0, 5CD105S7GS, 5CD116KFDT, 5CD029CSL5, 5CD108HVT4, 5CD105RYM8, 5CD108H0VK, 5CD116KFY7, 5CD029C2PW, 5CD105K2YC, 5CD1038PQK, 5CD029CVC3, 5CD107NK13, 5CD1037DNJ, 5CD108HXC9, 5CD1038PM2, 5CD1083Y9W, 5CD107NJVL, 5CD029GZ6M, 5CD105LVLH, 5CD105K717, 5CD105JRGS, 5CD108GKNT, 5CD108H1J8, 5CD108HY47, 5CD12H1BL1R1KL, 5CD107NKTO, 5CD108H1BL, 5CD108GKP4, 5CD108J2HP, 5CD029CSGD, 5CD116HGJ0, 5CD108H13R, 5CD108J87T, 5CD108HX84, 5CD029CS04, 5CD105RZ39, 5CD107NKR0, 5CD108H1QZ, 5CD108H0QC, 5CD116KGF4, 5CD105JSDL, 5CD029CHLD, 5CD029C20X, 5CD105SN815, 5CD108HY3F, 5CD108J250, 5CD029CTND, 5CD1033WQJ, 5CD108H0XW, 5CD105K7RC, 5CD108J27D, 5CD105K7T4, 5CD029CS0G, 5CD108J33M, 5CD107NJY7, 5CD108HXVC, 5CD029CS12, 5CD108HY02, 5CD029CYM1, 5CD108H0WR, 5CD107NK1T, 5CD029CSKH, 5CD1037DSW, 5CD029CQZ5, 5CD104GL4B, 5CD029CGRJ, 5CD108GKG4, 5CD029CS0Q, 5CD105NFRW, 5CD105S7PF, 5CD105K7RB, 5CD108HX89, 5CD029CTRS, 5CD108HX44, 5CD105K7R1, 5CD108J1F1, 5CD108GK0M, 5CD108GG2T, 5CD108HWL4, 5CD105K0DT, 5CD107NKRV, 5CD1110MTW, 5CD121R10Z, 5CD108HX9C, 5CD108HY5V, 5CD108MRH2, 5CD1083Y81, 5CD108J35Y, 5CD108HXHT, 5CD108HXYH, 5CD108GCV0, 5CD108HX79, 5CD108H13K, 5CD108HXY8, 5CD108HWMG, 5CD121R187, 5CD108J2L0, 5CD108HWJ2, 5CD108GKM7, 5CD1083YCJ, 5CD0189RPY, 5CD108HY75, 5CD121R16L, 5CD108HX82, 5CD108HWPM, 5CD1083Y9C, 5CD108HY01, 5CD108HVVP, 5CD108H12K, 5CD108J2HY, 5CD108J21W, 5CD108J39X, 5CD121R5ZT, 5CD108H12D, 5CD108J2K6, 5CD108GHHD, 5CD108J1P6, 5CD108J2HJ, 5CD108H132, 5CD108HW66, 5CD108HY13, 5CD108HX5Y, 5CD108HX6F, 5CD108GG2V, 5CD108J34P, 5CD108J1SR, 5CD108J32X, 5CD108GCTY, 5CD108MR6N, 5CD108HX64, 5CD108HWMQ, 5CD108HXW7, 5CD108J321, 5CD108J2ZN, 5CD121QQZ1, 5CD108HY5N, 5CD108HWNL, SCD108J1JC, SCD1083LVR, 5CD108J3CC, SCD108HY0Z, 5CD108MRHC, 5CD108GG29, 5CD108HY54, 5CD108H1GM, 5CD108HWPZ, 5CD108MRB0, 5CD108J377, 5CD108J1SK, 5CD107NJW9, 5CD108HX7F, 5CD108GKNT, 5CD10885NQ, 5CD108J355, 5CD108H0SW, 5CD108HY8C, 5CD108H18L, 5CD108GKMK, 5CD108HWH6, 5CD108J5W4, 5CD108HXFH, 5CD108J2CG, 5CD108MR7T, 5CD039HJ01, 5CD108J1SF, 5CD108HY2L, 5CD108HY37, 5CD108HWB4, 5CD0189Q1S, 5CD108J33Q",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 11A",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Serials: 5CD1083YFR",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 11A G6 EE",
    quantity: "51",
    condition: "Condition - EOL: 32; No condition noted: 19",
    detail:
      "Serials: 5CD9126X6Z, 5CD9130PN5, 5CD91260KZ, 5CD91264DZ, 5CD9126YSW, 5CD107MMG9, 5CD91303NM, 5CD9126XF5, 5CD91263M6, 5CD91262Z3, 5CD9111QX9, 5CD91261PX, 5CD91260SN, 5CD9111NG0, 5CD9110SMV, 5CD9110SS5, 5CD9132FYV, 5CD9126XB7, 5CD9111PS6, 5CD9126X70, 5CD9CE301, 5CD9219361, 5CD9111CWC, 5CD9130PLW, 5CD052M69N, 5CD9126YMX, 5CD9110M9Q, 5CD9110QM2, 5CD9110M8L, 5CD9126X0F",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 11A G8 EE",
    quantity: "546",
    condition:
      "Condition - EOL: 262; No condition noted: 194; Damaged beyond repair: 60; Damaged: 30",
    detail:
      "Serials: 5CD029CSH6, 5CD105RYW7, 5CD10685ZM, 5CD107NJS0, 5CD112R2RJ, 5CD105N7TW, 5CD029CYGC, 5CD029CRZV, 5CD0407LVK, 5CD029CS5Z, 5CD105S98S, 5CD105JRSD, 5CD029CSFT, 5CD105K67N, 5CD029GHSR, 5CD105JRP8, 5CD105RYX4, 5CD105K7QG, 5CD105LVDT, 5CD029GHRR, 5CD034FLH6, 5CD029CS1X, 5CD029CTY, 5CD105S7Y6, 5CD105SBQQ, 5CD029CTQ2, 5CD105NB2G, 5CD02987BQ, 5CD105RYMZ, 5CD108GFWJ, 5CD107NKF3, 5CD105K7NM, 5CD105JRKB, 5CD029CTVW, 5CD029CTW4, 5CD029CYPH, 5CD116HGTB, 5CD105RYZL, 5CD105N7VL, 5CD1083YCD, 5CD1038PGF, 5CD107NKQH, 5CD029CTPG, 5CD108HWN1, 5CD105213CS, 5CD1083Y92, 5CD108HX97, 5CD108J22M, 5CD105JRHB, 5CD1038PFJ, 5CD116KG9D, 5CD108HX9H, 5CD1083YHP, 5CD029CYMT, 5CD108J336, 5CD029CS7S, 5CD029CHMM, 5CD029CQZH, 5CD029CHFJ, 5CD1083LNN, 5CD029CTST, 5CD108GJ1S, 5CD105JR02, 5CD108HX60, 5CD1088PR1, 5CD029CS2W, 5CD116RDR8, 5CD116HQ54, 5CD105LTWW, 5CD029CSKC, 5CD029CS5N, 5CD108HXJM, 5CD029CTN3, 5CD029CTWC, 5CD108J351, 5CD105LVTZ, 5CD029CS6G, 5CD107NQ0J, 5CD107NK12, 5CD105LVSC, 5CD116KFV1, 5CD105K7TK, 5CD107NKT1, 5CD116KFJM, 5CD105S8NB, 5CD02987D7, 5CD029C2B5, 5CD105N297, 5CD108H12B, 5CD108HYSP, 5CD105S80C, 5CD1057KJ, 5CD108J335, 5CD108HY9M, 5CD105K7SQ, 5CD029CHFR, 5CD105N7W0, 5CD105K336, 5CD1118RB4, 5CD108HZRL, 5CD105RZ9H, 5CD108KMN, 5CD108GKQZ, 5CD029CSK9, 5CD105JS3F, 5CD116HH0R, 5CD105K7PQ, 5CD107NJZW, 5CD105S7XB, 5CD029CYLC, 5CD029CT7S, 5CD107M251, 5CD105S9FH, 5CD029CS0R, 5CD108HY7W, 5CD105SN9DD, 5CD124F3VC, 5CD108H1K8, 5CD108GDJY, 5CD029CR02, 5CD105JRHG, 5CD116KFHQ, 5CD107NKQW, 5CD108HV2C, 5CD105S9FQ, 5CD105RZ7X, 5CD108HY60, 5CD1038PJR, 5CD108GKG8, 5CD029CV80, 5CD107NJW3, 5CD108J2HS, 5CD105S7SY, 5CD029CQY7, 5CD108HY43, 5CD029CHKM, 5CD105NB2Y, 5CD108S7WW, 5CD124F3TC, 5CD108J2BR, 5CD108J2D4, 5CD107NJW4, 5CD105S82G, 5CD107HY06, 5CD116KGCP, 5CD105S90G, 5CD105N8FM, 5CD029CV8S, 5CD105LTXP, 5CD029CS0V, 5CD105N89W, 5CD105RZ5B, 5CD105S7XG, 5CD029CSLF, 5CD107NK1K, 5CD029CSJ3, 5CD033L2YS, 5CD029GX34, 5CD105K7RZ, 5CD05299PC, 5CD034FSDW, 5CD029CRZF, 5CD1037DS4, 5CD105NJPF, 5CD027BQLM, 5CD029C1X7, 5CD029CV9C, 5CD105JRPV, 5CD105N80C, 5CD105N7S4, 5CD029CR2J, 5CD104G6TY, 5CD105JRQT, 5CD029CTY2, 5CD029CHD0, 5CD107NJXM, 5CD029CS74, 5CD029C2R2, 5CD029GHST, 5CD05212RR, 5CD029C3FH, 5CD105RZ55, 5CD029CR7Y, 5CD105S9DS, 5CD105K7LT, 5CD029CHJD, 5CD105LTXH, 5CD029CHHS, 5CD029CSHY, 5CD0425D2H, 5CD105RYZ3, 5CD105S8VY, 5CD029CTV8, 5CD1037DP5, 5CD029CHMR, 5CD105N816, 5CD107NK18, 5CD105LVPX, 5CD104GP0B, 5CD105JRLS, 5CD105N9HT, 5CD029CSF8, 5CD105NH0D, 5CD105S7V9, 5CD0520GN4, 167958, 5C108J3BN, 5CD108J2F4, 5CD116HCYJ, 5CD029CQQK, 5CD029CTY3, 5CD029CQW5, 5CD105N7Y1, 5CD029CTVY, 5CD105N80L, 5CD029CTN2, 5CD105K36T, 5CD105RZ6T, 5CDI08HWKQ, 5CD105S7ZR, 5CD105K36G, 5CD108J2BN, 5CD105RZ3Z, 5CD105JRMS, 5CD029GHSP, 5CD105S7QS, 5CD108J331, 5CD029884X, 5CD108HX5M, 5CD105RYXH, 5CD108J2DW, 5CD105S7YZ, 5CD029CQW0, 5CD029GHR9, 5CD105JRJ2, 5CD029C9B0, 5CD029GHSY, 5CD107M29W, 5CD029CHUK, 5CD105LTVM, 5CD0298756, 5CD108HXKG, 5CD108H1WH, 5CD1083YJF, 5CD105JSZJ,",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 11A G8 WW",
    quantity: "10",
    condition: "Condition - No condition noted: 10",
    detail:
      "Serials: 5CD107NKRB, 5CD107NKIX, 5CD029GZ5B, 5CD029CS30, 5CD108HVSP, 5CD108HY3B, 5CD029C20G, 5CD029CHM7, 5CD105K7SL, 5CD105NB5T",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 11MK G9 EE",
    quantity: "3",
    condition: "Condition - MB's USB-C port is damaged: 1; EOL: 1; Damaged beyond repair: 1",
    detail: "Serials: 5CD1121R72, 5CD12459K9",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook 14 G5",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Tracked by count only.",
  },
  {
    category: "Chromebook",
    make: "HP",
    model: "Chromebook G9 EE",
    quantity: "4",
    condition: "Condition - Damaged beyond repair: 3; Damaged: 1",
    detail: "Serials: 5CD247FRYP, 5CD121SSZD, 5CD1121TGB, 5CD1207ZMT",
  },
  {
    category: "Chromebook",
    make: "Lenovo",
    model: "N22 Chromebook",
    quantity: "5",
    condition: "Condition - EOL: 4; No condition noted: 1",
    detail: "Serials: LR06YMC3",
  },
  {
    category: "Laptop",
    make: "HP",
    model: "ProBook",
    quantity: "2",
    condition: "Condition - EOL: 2",
    detail: "Serials: 5CD031HF2R, 5CD031HF1Q",
  },
  {
    category: "Laptop",
    make: "HP",
    model: "ProBook 440 G6",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Serials: 5CD90363RM",
  },
  {
    category: "Laptop",
    make: "HP",
    model: "ProBook 445 G7",
    quantity: "26",
    condition: "Condition - EOL: 26",
    detail:
      "Serials: 5CD031HDH8, 5CD031HD8G, 5CD031HDKT, 5CD031HF5S, 5CD031HF28, 5CD031HDHV, 5CD031HF58, 5CD031HD1S, 5CD031HF1X, 5CD031HDK7, 5CD031HDHL, 5CD031HDBX, 5CD031HF56, 5CD031HF69, 5CD031HDHH, 5CD031HF2S, 5CD031HF3Z, 5CD031HF5J, 5CD031HF47, 5CD031HD0G, 5CD031HDK4, 5CD031HF2D, 5CD031HF2F, 5CD031HDDC, 5CD031HDK4, 5CD031HF3X",
  },
  {
    category: "Laptop",
    make: "HP",
    model: "ProBook 450 G7",
    quantity: "10",
    condition: "Condition - EOL: 10",
    detail:
      "Serials: 5CD043779X, 5CD04377PR, 5CD04377L9, 5CD04377CV, 5CD04377C0, 5CD04377L2, 5CD043779Q, 5CD04377DH, 5CD04377M2, 5CD04377C5",
  },
  {
    category: "Laptop",
    make: "HP",
    model: "ProBook 450 G8",
    quantity: "2",
    condition: "Condition - EOL: 2",
    detail: "Serials: 5CD131447Z, 5CD13167FX",
  },
  {
    category: "Desktop / All-in-One",
    make: "PioneerPOS",
    model: "Asterix-Touch-X5",
    quantity: "2",
    condition: "Condition - EOL: 2",
    detail: "Serials: 5E14952, 5E14958",
  },
  {
    category: "Desktop / All-in-One",
    make: "Lenovo",
    model: "ThinkCentre M700 Tiny",
    quantity: "1",
    condition: "Condition - Won't boot to USB, can't reimage: 1",
    detail: "Serials: MJ03YXXF",
  },
  {
    category: "Desktop / All-in-One",
    make: "Lenovo",
    model: "ThinkCentre M73",
    quantity: "3",
    condition: "Condition - EOL: 3",
    detail: "Serials: MJ00WZS3, MJ00WZXK, MJ00WZS4",
  },
  {
    category: "Desktop / All-in-One",
    make: "Lenovo",
    model: "ThinkCentre Tiny-in-One 23",
    quantity: "4",
    condition: "Condition - EOL: 2; Defective: 1; Failing. Screen blue: 1",
    detail: "Serials: v9-02h573, V9-02H55Y, V9-02H57W, V9-02H5V8",
  },
  {
    category: "Desktop / All-in-One",
    make: "ViewSonic",
    model: "VPC10-WP",
    quantity: "7",
    condition: "Condition - EOL: 6; EOL - system board failure: 1",
    detail:
      "Serials: V1K180100014, V1K180100009, V1K180100025, V1K180100149, V1K180100077, V1K180100061, V1K180100107",
  },
  {
    category: "Desktop / All-in-One",
    make: "ViewSonic",
    model: "VPC10-WP-2",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Serials: VE7183140028",
  },
  {
    category: "Desktop / All-in-One",
    make: "ViewSonic",
    model: "VPC15-WP-4",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Serials: VQ6192940222",
  },
  {
    category: "Chromebox",
    make: "Acer",
    model: "Chromebox CXI3",
    quantity: "1",
    condition: "Condition - Defective. Won't power on even with a known good power cord: 1",
    detail: "Serials: DTZ17AA0029520E8347600",
  },
  {
    category: "Chromebox",
    make: "Acer",
    model: "Chromebox CXI4",
    quantity: "1",
    condition: "Condition - Damaged: 1",
    detail: "Serials: DTZ1MAA00124103C327600",
  },
  {
    category: "iPad",
    make: "Apple",
    model: "iPad 10th Generation",
    quantity: "1",
    condition: "Condition - Cracked screen: 1",
    detail: "Serials: X29KWYDH27",
  },
  {
    category: "iPad",
    make: "Apple",
    model: "iPad 2",
    quantity: "1",
    condition: "Condition - Cracked screen: 1",
    detail: "Serials: DMRJD7UXDFHW",
  },
  {
    category: "iPad",
    make: "Apple",
    model: "iPad 5th Generation",
    quantity: "6",
    condition: "Condition - EOL: 6",
    detail:
      "Serials: F9FTMLS9HLF9, GCGV4URHHLF9, DMPTGEZ9HLF9, F9GTMFMWHLF9, DMPTM7G1HLF9, DMPTJN1THLF9",
  },
  {
    category: "iPad",
    make: "Apple",
    model: "iPad 6th Generation",
    quantity: "13",
    condition: "Condition - EOL: 11; Cracked screen: 2",
    detail:
      "Serials: GG7YVTAMJF8J, GG8YV6J7JF8J, GG8YV7QSJF8J, GG7YVWGWJF8J, GG8YV1ZBJF8J, GG7YVWPRJF8J, GG7XKRCEJF8J, GG8YV78CJF8J, DMQXWB3BJF8J, GG7YVX90JF8J, GG8YV5NZJF8J, GG8YV5QAJF8J, GG8YV5M6JF8J",
  },
  {
    category: "iPad",
    make: "Apple",
    model: "iPad 7th Generation",
    quantity: "1",
    condition: "Condition - Cracked screen: 1",
    detail: "Serials: F9HZCP8PMF3M",
  },
  {
    category: "iPad",
    make: "Apple",
    model: "iPad 8th Generation",
    quantity: "4",
    condition: "Condition - Cracked screen: 3; EOL: 1",
    detail: "Serials: GG7FJ7WJQ1GC, GG7FKTFLQ1GC, GG7FKY3VQ1GC, GG7FK3P3Q1GC",
  },
  {
    category: "iPad",
    make: "Apple",
    model: "iPad 9th Generation",
    quantity: "26",
    condition: "Condition - Cracked screen: 22; Charging port: 3; Failed battery: 1",
    detail:
      "Serials: GXHLW75396, JJVD29P599, L6G71Y66MK, PQVYY7Q6KD, M57RXJQJ9G, K764N701W9, J7D9VV0NW1, DP9VJX6XF4, L4HH3742KD, CW7QH0C4TK, MPJ2FPDH21, GY2YYQLPYJ, K64Q05WQJR, D45KK999KT, FTXRD2F3CW, H5M6QK9WNP, HL7PN409M4, C2X6HQM7R7, G57QKJY9NL, LCVG3MYFYQ, LPHR7DL7JK, LHC7XM9GMV, CR6F63GWFX, M71YKH2MYW, QQMCWVX3VV, LM9GVXKR7K",
  },
  {
    category: "iPad",
    make: "Apple",
    model: "iPad Air",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Serials: DMPQ5CNSFK10",
  },
  {
    category: "iPad",
    make: "Apple",
    model: "iPad Air 2",
    quantity: "3",
    condition: "Condition - EOL: 2; Cracked screen: 1",
    detail: "Serials: F6QV60H0G5VJ, DMPS88FPHG5D, F6QZW0ARHG5D",
  },
  {
    category: "Interactive Flat Panel",
    make: "TouchView",
    model: "TVULTRA65-G1",
    quantity: "7",
    condition: "Condition - EOL: 6; Would not power on: 1",
    detail:
      "Serials: 65W21KU-217HE0061-00112E, 65W21KU-208X10019-002477, 65W21KU-208X10019-00237H, 65W21KU-208X10019-001586, 65W21KU-202X10022-00046H, 65W21KU-208X10019-00152C, 65W21KU-217HE0061-00090I",
  },
  {
    category: "Interactive Flat Panel",
    make: "ViewSonic",
    model: "ViewBoard IFP6550",
    quantity: "3",
    condition: "Condition - EOL: 3",
    detail: "Serials: V25180200364, V25180200262, V25180200113",
  },
  {
    category: "Projector",
    make: "Epson",
    model: "Epson LCD Projector H839A",
    quantity: "1",
    condition: "Condition - Damaged: 1",
    detail: "Serials: X4GK0500279",
  },
  {
    category: "Projector",
    make: "Epson",
    model: "Epson VS350",
    quantity: "1",
    condition:
      "Condition - Was overheating and the filter broke when it was removed to be cleaned: 1",
    detail: "Serials: X4GK9500261",
  },
  {
    category: "Projector",
    make: "Epson",
    model: "Powerlite X17",
    quantity: "5",
    condition: "Condition - EOL: 5",
    detail: "Tracked by count only.",
  },
  {
    category: "Projector Lamp/Bulb",
    make: "Epson",
    model: "ELPLP80",
    quantity: "2",
    condition: "Condition - EOL: 2",
    detail: "Tracked by count only.",
  },
  {
    category: "Projector Lamp/Bulb",
    make: "Epson",
    model: "ELPLP80-TM",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Tracked by count only.",
  },
  {
    category: "Projector Lamp/Bulb",
    make: "Brilliance",
    model: "ELPLP80-TM",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Tracked by count only.",
  },
  {
    category: "Document Camera",
    make: "AVer",
    model: "AVerVision F15",
    quantity: "2",
    condition: "Condition - Damaged: 2",
    detail: "Serials: 5305548400151, 5305548400163",
  },
  {
    category: "Document Camera",
    make: "AVer",
    model: "AVerVision F17-8M",
    quantity: "1",
    condition: "Condition - Damaged: 1",
    detail: "Serials: 53082920200311",
  },
  {
    category: "Document Camera",
    make: "AVer",
    model: "AVerVision F17HD",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Serials: 5307592100300",
  },
  {
    category: "Document Camera",
    make: "ELMO",
    model: "ELMO TT-1",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Tracked by count only.",
  },
  {
    category: "Document Camera",
    make: "IPEVO",
    model: "IPEVO VZ-R",
    quantity: "2",
    condition: "Condition - Damaged: 1; Does not display anything: 1",
    detail: "Serials: 332139VAD02105, 332039VAD00818",
  },
  {
    category: "Document Camera",
    make: "ELMO",
    model: "TT-02RX",
    quantity: "1",
    condition: "Condition - Power port is damaged: 1",
    detail: "Serials: 512710",
  },
  {
    category: "Monitor",
    make: "Dell",
    model: "E1909Wc",
    quantity: "1",
    condition: "Condition - EOL - dark screen: 1",
    detail: "Serials: CN-0R034G-64180-97U-00AM",
  },
  {
    category: "Monitor",
    make: "Dell",
    model: "E1909Wf",
    quantity: "2",
    condition: "Condition - EOL - dark screen: 2",
    detail: "Serials: CN-0Y858D-72872-96A-526L, CN-0Y858D-72872-96A-51JL",
  },
  {
    category: "Monitor",
    make: "HP",
    model: 'E24u G5 USB-C 24" Monitor 6N4D0AA',
    quantity: "2",
    condition: "Condition - Damaged: 2",
    detail: "Serials: CN44101RY7, CN44101RZ0",
  },
  {
    category: "Monitor",
    make: "ViewSonic",
    model: 'ViewSonic VA2446m 24"',
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Serials: TST16780366",
  },
  {
    category: "POS Terminal",
    make: "PioneerPOS",
    model: "DASH10AB",
    quantity: "6",
    condition: "Condition - EOL: 6",
    detail: "Serials: DT110168, DT110181, DT110184, DT110182, DT110173, DT110147",
  },
  {
    category: "Label Printer",
    make: "Dymo",
    model: "LabelWriter 400 Turbo",
    quantity: "1",
    condition:
      "Condition - Old model no longer supported by Raptor visitor system, and has failed: 1",
    detail: "Serials: 931762323105",
  },
  {
    category: "Label Printer",
    make: "Dymo",
    model: "LabelWriter 450 Turbo",
    quantity: "1",
    condition: "Condition - Doesnt work reliably even with known good power cord and usb cable: 1",
    detail: "Serials: 17502832469447",
  },
  {
    category: "Scanner",
    make: "Brother",
    model: "ADS-1200 Scanner",
    quantity: "1",
    condition: "Condition - Defective, worn out. Not repairable: 1",
    detail: "Serials: U65195G1X116751",
  },
  {
    category: "Television",
    make: "Pioneer",
    model: "Plasma TV",
    quantity: "1",
    condition: "Condition - Damaged, EOL: 1",
    detail: "Tracked by count only.",
  },
  {
    category: "AV Receiver",
    make: "Pioneer",
    model: "Video Receiver",
    quantity: "1",
    condition: "Condition - EOL: 1",
    detail: "Tracked by count only.",
  },
]
