export type Word = { id: number; en: string; mn: string; category: number };
export const categories = [{id:1,name:"Санхүүгийн систем ба мөнгө",short:"Систем ба мөнгө",topics:"2–3"},{id:2,name:"Санхүүгийн байгууллагууд",short:"Санхүүгийн байгууллагууд",topics:"4–7"},{id:3,name:"Төв банк ба мөнгөний бодлого",short:"Төв банк ба бодлого",topics:"8–9"},{id:4,name:"Санхүүгийн зах зээл",short:"Санхүүгийн зах зээл",topics:"10–13"}];
export const words: Word[] = [
  {
    "id": 1,
    "en": "Adverse selection",
    "mn": "Сөрөг сонголт",
    "category": 1
  },
  {
    "id": 2,
    "en": "Asymmetric information",
    "mn": "Мэдээллийн тэгш бус байдал",
    "category": 1
  },
  {
    "id": 3,
    "en": "Brokers",
    "mn": "Зуучлагчид (брокер)",
    "category": 1
  },
  {
    "id": 4,
    "en": "Capital",
    "mn": "Капитал, хөрөнгө",
    "category": 1
  },
  {
    "id": 5,
    "en": "Capital market",
    "mn": "Хөрөнгийн зах зээл",
    "category": 1
  },
  {
    "id": 6,
    "en": "Conflicts of interest",
    "mn": "Ашиг сонирхлын зөрчил",
    "category": 1
  },
  {
    "id": 7,
    "en": "Dealers",
    "mn": "Дилерүүд",
    "category": 1
  },
  {
    "id": 8,
    "en": "Diversification",
    "mn": "Төрөлжүүлэлт",
    "category": 1
  },
  {
    "id": 9,
    "en": "Dividends",
    "mn": "Ногдол ашиг",
    "category": 1
  },
  {
    "id": 10,
    "en": "Equities",
    "mn": "Өмчийн үнэт цаас",
    "category": 1
  },
  {
    "id": 11,
    "en": "Eurobond",
    "mn": "Евробонд",
    "category": 1
  },
  {
    "id": 12,
    "en": "Eurodollars",
    "mn": "Евродоллар",
    "category": 1
  },
  {
    "id": 13,
    "en": "Financial intermediation",
    "mn": "Санхүүгийн зуучлал",
    "category": 1
  },
  {
    "id": 14,
    "en": "Foreign bonds",
    "mn": "Гадаадын бонд",
    "category": 1
  },
  {
    "id": 15,
    "en": "Intermediate-term",
    "mn": "Дунд хугацааны",
    "category": 1
  },
  {
    "id": 16,
    "en": "Investment bank",
    "mn": "Хөрөнгө оруулалтын банк",
    "category": 1
  },
  {
    "id": 17,
    "en": "Liabilities",
    "mn": "Өр төлбөр",
    "category": 1
  },
  {
    "id": 18,
    "en": "Liquid",
    "mn": "Хөрвөх чадвартай",
    "category": 1
  },
  {
    "id": 19,
    "en": "Long-term",
    "mn": "Урт хугацааны",
    "category": 1
  },
  {
    "id": 20,
    "en": "Maturity",
    "mn": "Төлөгдөх хугацаа",
    "category": 1
  },
  {
    "id": 21,
    "en": "Money market",
    "mn": "Мөнгөний зах зээл",
    "category": 1
  },
  {
    "id": 22,
    "en": "Moral hazard",
    "mn": "Ёс суртахууны эрсдэл",
    "category": 1
  },
  {
    "id": 23,
    "en": "Over-the-counter (OTC) market",
    "mn": "Биржийн бус зах зээл",
    "category": 1
  },
  {
    "id": 24,
    "en": "Portfolio",
    "mn": "Хөрөнгө оруулалтын багц",
    "category": 1
  },
  {
    "id": 25,
    "en": "Primary market",
    "mn": "Анхдагч зах зээл",
    "category": 1
  },
  {
    "id": 26,
    "en": "Commodity money",
    "mn": "Тавааран мөнгө",
    "category": 1
  },
  {
    "id": 27,
    "en": "Currency",
    "mn": "Мөнгөн тэмдэгт",
    "category": 1
  },
  {
    "id": 28,
    "en": "Fiat money",
    "mn": "Фиат мөнгө (төрөөс баталгаажуулсан мөнгө)",
    "category": 1
  },
  {
    "id": 29,
    "en": "Hyperinflation",
    "mn": "Хэт инфляц",
    "category": 1
  },
  {
    "id": 30,
    "en": "Income",
    "mn": "Орлого",
    "category": 1
  },
  {
    "id": 31,
    "en": "Medium of exchange",
    "mn": "Арилжааны хэрэгсэл",
    "category": 1
  },
  {
    "id": 32,
    "en": "Unit of account",
    "mn": "Тооцооны нэгж",
    "category": 1
  },
  {
    "id": 33,
    "en": "Store of value",
    "mn": "Үнэ цэн хадгалах хэрэгсэл",
    "category": 1
  },
  {
    "id": 34,
    "en": "Monetary aggregates",
    "mn": "Мөнгөний агрегатууд",
    "category": 1
  },
  {
    "id": 35,
    "en": "Payment system",
    "mn": "Төлбөрийн систем",
    "category": 1
  },
  {
    "id": 36,
    "en": "Wealth",
    "mn": "Баялаг",
    "category": 1
  },
  {
    "id": 37,
    "en": "Money supply",
    "mn": "Мөнгөний нийлүүлэлт",
    "category": 1
  },
  {
    "id": 38,
    "en": "Monetary base",
    "mn": "Суурь мөнгө",
    "category": 1
  },
  {
    "id": 39,
    "en": "Cash",
    "mn": "Бэлэн мөнгө",
    "category": 1
  },
  {
    "id": 40,
    "en": "Deposit",
    "mn": "Хадгаламж",
    "category": 1
  },
  {
    "id": 41,
    "en": "Reserve",
    "mn": "Нөөц",
    "category": 1
  },
  {
    "id": 42,
    "en": "Required reserves",
    "mn": "Заавал байлгах нөөц",
    "category": 1
  },
  {
    "id": 43,
    "en": "Excess reserves",
    "mn": "Илүүдэл нөөц",
    "category": 1
  },
  {
    "id": 44,
    "en": "Securities",
    "mn": "Үнэт цаас",
    "category": 1
  },
  {
    "id": 45,
    "en": "Checkable deposits",
    "mn": "Чекээр зарлага гаргах боломжтой хадгаламж",
    "category": 2
  },
  {
    "id": 46,
    "en": "Nontransaction deposits",
    "mn": "Гүйлгээний бус хадгаламж",
    "category": 2
  },
  {
    "id": 47,
    "en": "Loans",
    "mn": "Зээл",
    "category": 2
  },
  {
    "id": 48,
    "en": "Bank capital",
    "mn": "Банкны өөрийн хөрөнгө",
    "category": 2
  },
  {
    "id": 49,
    "en": "Vault cash",
    "mn": "Кассын бэлэн мөнгө",
    "category": 2
  },
  {
    "id": 50,
    "en": "Cash items in process of collection",
    "mn": "Төлбөр нь цуглуулагдаж буй мөнгөн баримт",
    "category": 2
  },
  {
    "id": 51,
    "en": "Secondary reserves",
    "mn": "Хоёрдогч нөөц",
    "category": 2
  },
  {
    "id": 52,
    "en": "Basic banking",
    "mn": "Банкны үндсэн үйл ажиллагаа",
    "category": 2
  },
  {
    "id": 53,
    "en": "Asset transformation",
    "mn": "Активын хувиргалт",
    "category": 2
  },
  {
    "id": 54,
    "en": "Character",
    "mn": "Зээлдэгчийн найдвартай байдал",
    "category": 2
  },
  {
    "id": 55,
    "en": "Capacity",
    "mn": "Зээл эргэн төлөх чадвар",
    "category": 2
  },
  {
    "id": 56,
    "en": "Collateral",
    "mn": "Барьцаа хөрөнгө",
    "category": 2
  },
  {
    "id": 57,
    "en": "Condition",
    "mn": "Эдийн засгийн болон зээлийн нөхцөл",
    "category": 2
  },
  {
    "id": 58,
    "en": "Deposit outflow",
    "mn": "Хадгаламжийн гадагшлах урсгал",
    "category": 2
  },
  {
    "id": 59,
    "en": "Liquidity management",
    "mn": "Хөрвөх чадварын удирдлага",
    "category": 2
  },
  {
    "id": 60,
    "en": "Asset management",
    "mn": "Активын удирдлага",
    "category": 2
  },
  {
    "id": 61,
    "en": "Liability management",
    "mn": "Пассивын удирдлага",
    "category": 2
  },
  {
    "id": 62,
    "en": "Capital adequacy management",
    "mn": "Өөрийн хөрөнгийн хүрэлцээний удирдлага",
    "category": 2
  },
  {
    "id": 63,
    "en": "Credit risk",
    "mn": "Зээлийн эрсдэл",
    "category": 2
  },
  {
    "id": 64,
    "en": "Interest-rate risk",
    "mn": "Хүүгийн түвшний эрсдэл",
    "category": 2
  },
  {
    "id": 65,
    "en": "Mutual fund",
    "mn": "Хамтын хөрөнгө оруулалтын сан",
    "category": 2
  },
  {
    "id": 66,
    "en": "Liquidity intermediation",
    "mn": "Хөрвөх чадварын зуучлал",
    "category": 2
  },
  {
    "id": 67,
    "en": "Denomination intermediation",
    "mn": "Мөнгөн дүнгийн хэмжээг тохируулах зуучлал",
    "category": 2
  },
  {
    "id": 68,
    "en": "Cost advantages",
    "mn": "Зардлын давуу тал",
    "category": 2
  },
  {
    "id": 69,
    "en": "Managerial expertise",
    "mn": "Удирдлагын мэргэжлийн ур чадвар",
    "category": 2
  },
  {
    "id": 70,
    "en": "Organizational structure",
    "mn": "Байгууллагын бүтэц",
    "category": 2
  },
  {
    "id": 71,
    "en": "Net asset value",
    "mn": "Цэвэр хөрөнгийн үнэ цэн",
    "category": 2
  },
  {
    "id": 72,
    "en": "Closed-end fund",
    "mn": "Хаалттай хөрөнгө оруулалтын сан",
    "category": 2
  },
  {
    "id": 73,
    "en": "Open-end fund",
    "mn": "Нээлттэй хөрөнгө оруулалтын сан",
    "category": 2
  },
  {
    "id": 74,
    "en": "Stock (equity) funds",
    "mn": "Хувьцааны сан",
    "category": 2
  },
  {
    "id": 75,
    "en": "Capital appreciation funds",
    "mn": "Хөрөнгийн өсөлтөд чиглэсэн сан",
    "category": 2
  },
  {
    "id": 76,
    "en": "World funds",
    "mn": "Дэлхийн зах зээлд хөрөнгө оруулах сан",
    "category": 2
  },
  {
    "id": 77,
    "en": "Total return funds",
    "mn": "Нийт өгөөжид чиглэсэн сан",
    "category": 2
  },
  {
    "id": 78,
    "en": "Bond funds",
    "mn": "Бондын сан",
    "category": 2
  },
  {
    "id": 79,
    "en": "Strategic income bonds",
    "mn": "Стратегийн орлогод чиглэсэн бонд",
    "category": 2
  },
  {
    "id": 80,
    "en": "Corporate bond funds",
    "mn": "Компанийн бондын сан",
    "category": 2
  },
  {
    "id": 81,
    "en": "High-grade corporate bonds",
    "mn": "Зээлжих зэрэглэл өндөртэй компанийн бонд",
    "category": 2
  },
  {
    "id": 82,
    "en": "Hybrid funds",
    "mn": "Холимог хөрөнгө оруулалтын сан",
    "category": 2
  },
  {
    "id": 83,
    "en": "Money market funds",
    "mn": "Мөнгөний зах зээлийн сан",
    "category": 2
  },
  {
    "id": 84,
    "en": "Minimum initial investment",
    "mn": "Анхны хөрөнгө оруулалтын доод хэмжээ",
    "category": 2
  },
  {
    "id": 85,
    "en": "Check-writing privileges",
    "mn": "Чек бичих эрх",
    "category": 2
  },
  {
    "id": 86,
    "en": "Index funds",
    "mn": "Индексийн сан",
    "category": 2
  },
  {
    "id": 87,
    "en": "Fee structure",
    "mn": "Шимтгэл, хураамжийн бүтэц",
    "category": 2
  },
  {
    "id": 88,
    "en": "Load funds",
    "mn": "Борлуулалтын шимтгэлтэй сан",
    "category": 2
  },
  {
    "id": 89,
    "en": "Deferred load",
    "mn": "Хойшлуулсан борлуулалтын шимтгэл",
    "category": 2
  },
  {
    "id": 90,
    "en": "No-load funds",
    "mn": "Борлуулалтын шимтгэлгүй сан",
    "category": 2
  },
  {
    "id": 91,
    "en": "Contingent deferred sales charge",
    "mn": "Нөхцөлт хойшлуулсан борлуулалтын шимтгэл",
    "category": 2
  },
  {
    "id": 92,
    "en": "Redemption fee",
    "mn": "Нэгж эрхийг эргүүлэн худалдах шимтгэл",
    "category": 2
  },
  {
    "id": 93,
    "en": "Exchange fee",
    "mn": "Сан хооронд шилжүүлэх шимтгэл",
    "category": 2
  },
  {
    "id": 94,
    "en": "Account maintenance fee",
    "mn": "Данс хөтлөлтийн хураамж",
    "category": 2
  },
  {
    "id": 95,
    "en": "12b-1 fees",
    "mn": "Маркетинг, борлуулалтын шимтгэл",
    "category": 2
  },
  {
    "id": 96,
    "en": "Hedge funds",
    "mn": "Хедж сан",
    "category": 2
  },
  {
    "id": 97,
    "en": "Annuity",
    "mn": "Тогтмол хугацаат төлбөр (аннуитет)",
    "category": 2
  },
  {
    "id": 98,
    "en": "Casualty (liability) insurance",
    "mn": "Хариуцлагын даатгал",
    "category": 2
  },
  {
    "id": 99,
    "en": "Coinsurance",
    "mn": "Хамтын даатгал, хохирлыг хувь тэнцүүлэн хариуцах нөхцөл",
    "category": 2
  },
  {
    "id": 100,
    "en": "Deductible",
    "mn": "Даатгуулагчийн өөрөө хариуцах хохирлын дүн",
    "category": 2
  },
  {
    "id": 101,
    "en": "Defined-benefit plan",
    "mn": "Тэтгэврийн хэмжээ нь урьдчилан тогтоогдсон хөтөлбөр",
    "category": 2
  },
  {
    "id": 102,
    "en": "Defined-contribution plan",
    "mn": "Шимтгэлийн хэмжээ нь урьдчилан тогтоогдсон хөтөлбөр",
    "category": 2
  },
  {
    "id": 103,
    "en": "Fully funded",
    "mn": "Бүрэн санхүүжилттэй",
    "category": 2
  },
  {
    "id": 104,
    "en": "Overfunded",
    "mn": "Илүүдэл санхүүжилттэй",
    "category": 2
  },
  {
    "id": 105,
    "en": "Individual retirement account",
    "mn": "Хувь хүний тэтгэврийн хуримтлалын данс",
    "category": 2
  },
  {
    "id": 106,
    "en": "Law of large numbers",
    "mn": "Их тооны хууль",
    "category": 2
  },
  {
    "id": 107,
    "en": "Mutual insurance companies",
    "mn": "Даатгуулагчдын хамтын өмчлөлтэй даатгалын компани",
    "category": 2
  },
  {
    "id": 108,
    "en": "Private pension plan",
    "mn": "Хувийн тэтгэврийн хөтөлбөр",
    "category": 2
  },
  {
    "id": 109,
    "en": "Public pension plan",
    "mn": "Төрийн тэтгэврийн хөтөлбөр",
    "category": 2
  },
  {
    "id": 110,
    "en": "Reinsurance",
    "mn": "Давхар даатгал",
    "category": 2
  },
  {
    "id": 111,
    "en": "Underfunded",
    "mn": "Санхүүжилтийн дутагдалтай",
    "category": 2
  },
  {
    "id": 112,
    "en": "Underwriters",
    "mn": "Даатгалын эрсдэл үнэлэгчид",
    "category": 2
  },
  {
    "id": 113,
    "en": "Capital buyout",
    "mn": "Өмчийн хөрөнгийг худалдан авах",
    "category": 2
  },
  {
    "id": 114,
    "en": "Confidential memorandum",
    "mn": "Нууц мэдээллийн санамж бичиг",
    "category": 2
  },
  {
    "id": 115,
    "en": "Definitive agreement",
    "mn": "Эцсийн гэрээ",
    "category": 2
  },
  {
    "id": 116,
    "en": "Due diligence",
    "mn": "Иж бүрэн нарийвчилсан шалгалт",
    "category": 2
  },
  {
    "id": 117,
    "en": "Fully subscribe",
    "mn": "Үнэт цаасны захиалга бүрэн биелэх",
    "category": 2
  },
  {
    "id": 118,
    "en": "Initial public offering (IPO)",
    "mn": "Хувьцааг олон нийтэд анх удаа санал болгох",
    "category": 2
  },
  {
    "id": 119,
    "en": "Investment banks",
    "mn": "Хөрөнгө оруулалтын банкууд",
    "category": 2
  },
  {
    "id": 120,
    "en": "Limit order",
    "mn": "Хязгаар үнэтэй захиалга",
    "category": 2
  },
  {
    "id": 121,
    "en": "Margin credit",
    "mn": "Маржин зээл",
    "category": 2
  },
  {
    "id": 122,
    "en": "Market makers",
    "mn": "Зах зээл үүсгэгчид",
    "category": 2
  },
  {
    "id": 123,
    "en": "Market order",
    "mn": "Зах зээлийн үнээр хийх захиалга",
    "category": 2
  },
  {
    "id": 124,
    "en": "Mergers and acquisitions market",
    "mn": "Нэгдэл, худалдан авалтын зах зээл",
    "category": 2
  },
  {
    "id": 125,
    "en": "Oversubscribed",
    "mn": "Санал болгосон хэмжээнээс давсан захиалгатай",
    "category": 2
  },
  {
    "id": 126,
    "en": "Prospectus",
    "mn": "Үнэт цаасны танилцуулга",
    "category": 2
  },
  {
    "id": 127,
    "en": "Secondary market",
    "mn": "Хоёрдогч зах зээл",
    "category": 2
  },
  {
    "id": 128,
    "en": "Securities and Exchange Commission (SEC)",
    "mn": "АНУ-ын Үнэт цаас, биржийн хороо",
    "category": 2
  },
  {
    "id": 129,
    "en": "Short sell",
    "mn": "Богино борлуулалт",
    "category": 2
  },
  {
    "id": 130,
    "en": "Syndicate",
    "mn": "Хамтарсан санхүүжилтийн бүлэг (синдикат)",
    "category": 2
  },
  {
    "id": 131,
    "en": "Undersubscribed",
    "mn": "Санал болгосон хэмжээнд хүрээгүй захиалгатай",
    "category": 2
  },
  {
    "id": 132,
    "en": "Federal Open Market Committee",
    "mn": "Холбооны нээлттэй зах зээлийн хороо",
    "category": 3
  },
  {
    "id": 133,
    "en": "Federal Reserve Bank",
    "mn": "Холбооны нөөцийн банк",
    "category": 3
  },
  {
    "id": 134,
    "en": "Goal independence",
    "mn": "Зорилгоо тодорхойлох хараат бус байдал",
    "category": 3
  },
  {
    "id": 135,
    "en": "Instrument independence",
    "mn": "Бодлогын хэрэгслийн хараат бус байдал",
    "category": 3
  },
  {
    "id": 136,
    "en": "Open market operation",
    "mn": "Нээлттэй зах зээлийн үйл ажиллагаа",
    "category": 3
  },
  {
    "id": 137,
    "en": "Political business cycle",
    "mn": "Улс төрөөс шалтгаалсан эдийн засгийн мөчлөг",
    "category": 3
  },
  {
    "id": 138,
    "en": "Liability",
    "mn": "Өр төлбөр",
    "category": 3
  },
  {
    "id": 139,
    "en": "Currency in circulation",
    "mn": "Гүйлгээнд байгаа бэлэн мөнгө",
    "category": 3
  },
  {
    "id": 140,
    "en": "Reserves",
    "mn": "Нөөц",
    "category": 3
  },
  {
    "id": 141,
    "en": "Government securities",
    "mn": "Засгийн газрын үнэт цаас",
    "category": 3
  },
  {
    "id": 142,
    "en": "Discount loans",
    "mn": "Дисконтын зээл",
    "category": 3
  },
  {
    "id": 143,
    "en": "Discount rate",
    "mn": "Дисконтын зээлийн хүү",
    "category": 3
  },
  {
    "id": 144,
    "en": "Open market operations",
    "mn": "Нээлттэй зах зээлийн үйл ажиллагаа",
    "category": 3
  },
  {
    "id": 145,
    "en": "Banking system",
    "mn": "Банкны тогтолцоо",
    "category": 3
  },
  {
    "id": 146,
    "en": "Expansion of reserves",
    "mn": "Нөөцийн өсөлт",
    "category": 3
  },
  {
    "id": 147,
    "en": "Contraction of reserves",
    "mn": "Нөөцийн бууралт",
    "category": 3
  },
  {
    "id": 148,
    "en": "Federal funds rate",
    "mn": "Холбооны сангийн хүү",
    "category": 3
  },
  {
    "id": 149,
    "en": "Market equilibrium",
    "mn": "Зах зээлийн тэнцвэр",
    "category": 3
  },
  {
    "id": 150,
    "en": "Monetary policy",
    "mn": "Мөнгөний бодлого",
    "category": 3
  },
  {
    "id": 151,
    "en": "Dynamic open market operations",
    "mn": "Нөөцийн хэмжээг өөрчлөх нээлттэй зах зээлийн үйл ажиллагаа",
    "category": 3
  },
  {
    "id": 152,
    "en": "Defensive open market operations",
    "mn": "Нөөцийн хэлбэлзлийг саармагжуулах нээлттэй зах зээлийн үйл ажиллагаа",
    "category": 3
  },
  {
    "id": 153,
    "en": "Primary dealer",
    "mn": "Анхдагч дилер",
    "category": 3
  },
  {
    "id": 154,
    "en": "Repurchase agreement (Repo)",
    "mn": "Буцаан худалдан авах нөхцөлтэй хэлцэл",
    "category": 3
  },
  {
    "id": 155,
    "en": "Reverse repo",
    "mn": "Урвуу репо хэлцэл",
    "category": 3
  },
  {
    "id": 156,
    "en": "Lenders of last resort",
    "mn": "Эцсийн шатны зээлдүүлэгчид",
    "category": 3
  },
  {
    "id": 157,
    "en": "Inflation targeting",
    "mn": "Инфляцыг онилох бодлого",
    "category": 3
  },
  {
    "id": 158,
    "en": "Delayed signaling",
    "mn": "Бодлогын дохиог хожимдуулан өгөх",
    "category": 3
  },
  {
    "id": 159,
    "en": "Treasury bills",
    "mn": "Засгийн газрын богино хугацаат үнэт цаас",
    "category": 4
  },
  {
    "id": 160,
    "en": "Federal funds",
    "mn": "Холбооны сангийн хөрөнгө",
    "category": 4
  },
  {
    "id": 161,
    "en": "Repurchase agreements",
    "mn": "Буцаан худалдан авах нөхцөлтэй хэлцэл",
    "category": 4
  },
  {
    "id": 162,
    "en": "Negotiable certificates of deposit",
    "mn": "Шилжүүлэн арилжаалах боломжтой хадгаламжийн сертификат",
    "category": 4
  },
  {
    "id": 163,
    "en": "Commercial paper",
    "mn": "Компанийн богино хугацаат баталгаагүй өрийн бичиг",
    "category": 4
  },
  {
    "id": 164,
    "en": "Banker's acceptance",
    "mn": "Банкны акцепт",
    "category": 4
  },
  {
    "id": 165,
    "en": "Prime rate",
    "mn": "Найдвартай зээлдэгчид санал болгох суурь зээлийн хүү",
    "category": 4
  },
  {
    "id": 166,
    "en": "Commercial paper (financial)",
    "mn": "Санхүүгийн байгууллагын богино хугацаат өрийн бичиг",
    "category": 4
  },
  {
    "id": 167,
    "en": "Certificates of deposit",
    "mn": "Хадгаламжийн сертификат",
    "category": 4
  },
  {
    "id": 168,
    "en": "One-month Eurodollar deposits",
    "mn": "Нэг сарын хугацаатай евродолларын хадгаламж",
    "category": 4
  },
  {
    "id": 169,
    "en": "Federal Reserve System",
    "mn": "Холбооны нөөцийн тогтолцоо",
    "category": 4
  },
  {
    "id": 170,
    "en": "Participants",
    "mn": "Оролцогчид",
    "category": 4
  },
  {
    "id": 171,
    "en": "Trading",
    "mn": "Арилжаа",
    "category": 4
  },
  {
    "id": 172,
    "en": "Ownership claim",
    "mn": "Өмчлөх эрх",
    "category": 4
  },
  {
    "id": 173,
    "en": "Over-the-counter exchanges (OTC)",
    "mn": "Биржийн бус арилжаа",
    "category": 4
  },
  {
    "id": 174,
    "en": "Organized exchanges",
    "mn": "Зохион байгуулалттай бирж",
    "category": 4
  },
  {
    "id": 175,
    "en": "Coupon rate",
    "mn": "Купоны хүүгийн хувь",
    "category": 4
  },
  {
    "id": 176,
    "en": "Face or par value",
    "mn": "Нэрлэсэн үнэ",
    "category": 4
  },
  {
    "id": 177,
    "en": "Coupon payment",
    "mn": "Купоны төлбөр",
    "category": 4
  },
  {
    "id": 178,
    "en": "Treasury notes and bonds",
    "mn": "Засгийн газрын дунд болон урт хугацаат үнэт цаас",
    "category": 4
  },
  {
    "id": 179,
    "en": "Treasury inflation-protected securities (TIPS)",
    "mn": "Инфляцаас хамгаалагдсан Засгийн газрын үнэт цаас",
    "category": 4
  },
  {
    "id": 180,
    "en": "Risk-free rate",
    "mn": "Эрсдэлгүй өгөөжийн хувь",
    "category": 4
  },
  {
    "id": 181,
    "en": "Separate trading of registered interest and principal securities (STRIPS)",
    "mn": "Үндсэн төлбөр болон хүүг тусад нь арилжаалдаг үнэт цаас",
    "category": 4
  },
  {
    "id": 182,
    "en": "Zero-coupon securities",
    "mn": "Купонгүй үнэт цаас",
    "category": 4
  },
  {
    "id": 183,
    "en": "Agency bonds",
    "mn": "Засгийн газрын агентлагийн бонд",
    "category": 4
  },
  {
    "id": 184,
    "en": "Municipal bonds",
    "mn": "Орон нутгийн засаг захиргааны бонд",
    "category": 4
  },
  {
    "id": 185,
    "en": "General obligation bond",
    "mn": "Ерөнхий үүргийн бонд",
    "category": 4
  },
  {
    "id": 186,
    "en": "Revenue bond",
    "mn": "Төслийн орлогоор эргэн төлөгдөх бонд",
    "category": 4
  },
  {
    "id": 187,
    "en": "Bond indenture",
    "mn": "Бондын гэрээ",
    "category": 4
  },
  {
    "id": 188,
    "en": "Restrictive covenants",
    "mn": "Гэрээний хязгаарлалтын нөхцөл",
    "category": 4
  },
  {
    "id": 189,
    "en": "Call provisions",
    "mn": "Хугацаанаас өмнө эргүүлэн төлөх нөхцөл",
    "category": 4
  },
  {
    "id": 190,
    "en": "Sinking fund",
    "mn": "Өр төлбөр барагдуулах хуримтлалын сан",
    "category": 4
  },
  {
    "id": 191,
    "en": "Conversion",
    "mn": "Хөрвүүлэлт",
    "category": 4
  },
  {
    "id": 192,
    "en": "Secured bonds",
    "mn": "Барьцаатай бонд",
    "category": 4
  },
  {
    "id": 193,
    "en": "Speculative bonds",
    "mn": "Өндөр эрсдэлтэй бонд",
    "category": 4
  },
  {
    "id": 194,
    "en": "Selling at premium",
    "mn": "Нэрлэсэн үнээс өндөр үнээр худалдах",
    "category": 4
  },
  {
    "id": 195,
    "en": "Current yield",
    "mn": "Одоогийн өгөөж",
    "category": 4
  },
  {
    "id": 196,
    "en": "Capital appreciation",
    "mn": "Хөрөнгийн үнэ цэнийн өсөлт",
    "category": 4
  },
  {
    "id": 197,
    "en": "Ownership",
    "mn": "Өмчлөл",
    "category": 4
  },
  {
    "id": 198,
    "en": "Common stock",
    "mn": "Энгийн хувьцаа",
    "category": 4
  },
  {
    "id": 199,
    "en": "Common stockholders",
    "mn": "Энгийн хувьцаа эзэмшигчид",
    "category": 4
  },
  {
    "id": 200,
    "en": "Preferred stock",
    "mn": "Давуу эрхийн хувьцаа",
    "category": 4
  },
  {
    "id": 201,
    "en": "Fixed dividend",
    "mn": "Тогтмол ногдол ашиг",
    "category": 4
  },
  {
    "id": 202,
    "en": "Voting rights",
    "mn": "Саналын эрх",
    "category": 4
  },
  {
    "id": 203,
    "en": "Residual claim",
    "mn": "Үлдэгдэл хөрөнгөөс хүртэх эрх",
    "category": 4
  },
  {
    "id": 204,
    "en": "Bid price",
    "mn": "Худалдан авах саналын үнэ",
    "category": 4
  },
  {
    "id": 205,
    "en": "Ask price",
    "mn": "Худалдах саналын үнэ",
    "category": 4
  },
  {
    "id": 206,
    "en": "One-period valuation model",
    "mn": "Нэг хугацаат үнэлгээний загвар",
    "category": 4
  },
  {
    "id": 207,
    "en": "Price earnings ratio",
    "mn": "Үнэ ба ашгийн харьцаа (P/E)",
    "category": 4
  },
  {
    "id": 208,
    "en": "Growth rate",
    "mn": "Өсөлтийн хувь",
    "category": 4
  },
  {
    "id": 209,
    "en": "Errors in valuation",
    "mn": "Үнэлгээний алдаа",
    "category": 4
  },
  {
    "id": 210,
    "en": "Estimating growth",
    "mn": "Өсөлтийг тооцоолох",
    "category": 4
  },
  {
    "id": 211,
    "en": "Estimating risk",
    "mn": "Эрсдэлийг үнэлэх",
    "category": 4
  },
  {
    "id": 212,
    "en": "Forecasting dividend",
    "mn": "Ногдол ашгийг таамаглах",
    "category": 4
  },
  {
    "id": 213,
    "en": "Compute the current price",
    "mn": "Одоогийн үнийг тооцоолох",
    "category": 4
  },
  {
    "id": 214,
    "en": "Required return",
    "mn": "Шаардлагатай өгөөж",
    "category": 4
  },
  {
    "id": 215,
    "en": "Type of stock",
    "mn": "Хувьцааны төрөл",
    "category": 4
  },
  {
    "id": 216,
    "en": "Cumulative preferred stock",
    "mn": "Ногдол ашиг хуримтлагддаг давуу эрхийн хувьцаа",
    "category": 4
  },
  {
    "id": 217,
    "en": "Noncumulative preferred stock",
    "mn": "Ногдол ашиг хуримтлагддаггүй давуу эрхийн хувьцаа",
    "category": 4
  },
  {
    "id": 218,
    "en": "Authorized common stock",
    "mn": "Гаргахыг зөвшөөрсөн энгийн хувьцаа",
    "category": 4
  },
  {
    "id": 219,
    "en": "Outstanding common stock",
    "mn": "Эргэлтэд байгаа энгийн хувьцаа",
    "category": 4
  },
  {
    "id": 220,
    "en": "Treasury stock",
    "mn": "Халаасны хувьцаа",
    "category": 4
  },
  {
    "id": 221,
    "en": "Market maker",
    "mn": "Зах зээл үүсгэгч",
    "category": 4
  },
  {
    "id": 222,
    "en": "Specialist",
    "mn": "Биржийн мэргэшсэн арилжаачин",
    "category": 4
  },
  {
    "id": 223,
    "en": "Appreciation",
    "mn": "Валютын ханшийн чангаралт",
    "category": 4
  },
  {
    "id": 224,
    "en": "Capital mobility",
    "mn": "Хөрөнгийн шилжих хөдөлгөөн",
    "category": 4
  },
  {
    "id": 225,
    "en": "Depreciation",
    "mn": "Валютын ханшийн сулралт",
    "category": 4
  },
  {
    "id": 226,
    "en": "Effective exchange rate index",
    "mn": "Валютын үр ашигт ханшийн индекс",
    "category": 4
  },
  {
    "id": 227,
    "en": "Exchange rate",
    "mn": "Валютын ханш",
    "category": 4
  },
  {
    "id": 228,
    "en": "Foreign exchange market",
    "mn": "Гадаад валютын зах зээл",
    "category": 4
  },
  {
    "id": 229,
    "en": "Forward exchange rate",
    "mn": "Форвард валютын ханш",
    "category": 4
  },
  {
    "id": 230,
    "en": "Forward transactions",
    "mn": "Хугацаат хэлцэл",
    "category": 4
  },
  {
    "id": 231,
    "en": "Interest parity condition",
    "mn": "Хүүгийн түвшний тэнцлийн нөхцөл",
    "category": 4
  },
  {
    "id": 232,
    "en": "Law of one price",
    "mn": "Нэг үнийн хууль",
    "category": 4
  },
  {
    "id": 233,
    "en": "Quotas",
    "mn": "Тоо хэмжээний хязгаарлалт (квот)",
    "category": 4
  },
  {
    "id": 234,
    "en": "Real exchange rate",
    "mn": "Валютын бодит ханш",
    "category": 4
  },
  {
    "id": 235,
    "en": "Spot exchange rate",
    "mn": "Спот валютын ханш",
    "category": 4
  },
  {
    "id": 236,
    "en": "Spot transactions",
    "mn": "Шууд арилжааны хэлцэл",
    "category": 4
  },
  {
    "id": 237,
    "en": "Tariffs",
    "mn": "Гаалийн тариф",
    "category": 4
  },
  {
    "id": 238,
    "en": "Theory of purchasing power parity",
    "mn": "Худалдан авах чадварын тэнцлийн онол",
    "category": 4
  }
];
