{\rtf1\ansi\ansicpg1252\cocoartf2821
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // Comprehensive state data\
const stateData = \{\
    "Maharashtra": \{\
        economic: \{\
            gsdp: "\uc0\u8377 35.97 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 2,47,000",\
            fdiInflow: "$22.5 Billion",\
            taxPayers: "98.5 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.118",\
            infantMortality: "19 per 1000",\
            maternalMortality: "38 per 100,000",\
            genderInequality: "0.482",\
            literacyRate: "82.3%",\
            dropoutRate: "12.5%"\
        \},\
        infrastructure: \{\
            internetPenetration: "64.2%",\
            urbanPopulation: "45.2%",\
            ruralPopulation: "54.8%",\
            electrification: "99.8%",\
            tier1Cities: "9",\
            tier2Cities: "18"\
        \},\
        environment: \{\
            aqi: "152 (Moderate)",\
            renewableEnergy: "28.4%"\
        \}\
    \},\
    "Karnataka": \{\
        economic: \{\
            gsdp: "\uc0\u8377 24.18 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 3,35,000",\
            fdiInflow: "$18.2 Billion",\
            taxPayers: "65.3 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.103",\
            infantMortality: "24 per 1000",\
            maternalMortality: "92 per 100,000",\
            genderInequality: "0.524",\
            literacyRate: "75.4%",\
            dropoutRate: "14.2%"\
        \},\
        infrastructure: \{\
            internetPenetration: "68.5%",\
            urbanPopulation: "38.7%",\
            ruralPopulation: "61.3%",\
            electrification: "99.2%",\
            tier1Cities: "3",\
            tier2Cities: "12"\
        \},\
        environment: \{\
            aqi: "98 (Satisfactory)",\
            renewableEnergy: "42.3%"\
        \}\
    \},\
    "Tamil Nadu": \{\
        economic: \{\
            gsdp: "\uc0\u8377 24.85 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 3,12,000",\
            fdiInflow: "$15.8 Billion",\
            taxPayers: "72.4 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.092",\
            infantMortality: "17 per 1000",\
            maternalMortality: "54 per 100,000",\
            genderInequality: "0.501",\
            literacyRate: "80.1%",\
            dropoutRate: "9.8%"\
        \},\
        infrastructure: \{\
            internetPenetration: "71.3%",\
            urbanPopulation: "48.4%",\
            ruralPopulation: "51.6%",\
            electrification: "100%",\
            tier1Cities: "5",\
            tier2Cities: "15"\
        \},\
        environment: \{\
            aqi: "115 (Moderate)",\
            renewableEnergy: "38.6%"\
        \}\
    \},\
    "Gujarat": \{\
        economic: \{\
            gsdp: "\uc0\u8377 23.36 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 3,42,000",\
            fdiInflow: "$21.3 Billion",\
            taxPayers: "58.9 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.135",\
            infantMortality: "28 per 1000",\
            maternalMortality: "70 per 100,000",\
            genderInequality: "0.542",\
            literacyRate: "78.0%",\
            dropoutRate: "15.3%"\
        \},\
        infrastructure: \{\
            internetPenetration: "62.8%",\
            urbanPopulation: "42.6%",\
            ruralPopulation: "57.4%",\
            electrification: "100%",\
            tier1Cities: "4",\
            tier2Cities: "14"\
        \},\
        environment: \{\
            aqi: "168 (Moderate)",\
            renewableEnergy: "45.8%"\
        \}\
    \},\
    "Uttar Pradesh": \{\
        economic: \{\
            gsdp: "\uc0\u8377 22.44 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 92,000",\
            fdiInflow: "$8.4 Billion",\
            taxPayers: "82.6 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.178",\
            infantMortality: "43 per 1000",\
            maternalMortality: "167 per 100,000",\
            genderInequality: "0.608",\
            literacyRate: "67.7%",\
            dropoutRate: "22.4%"\
        \},\
        infrastructure: \{\
            internetPenetration: "38.2%",\
            urbanPopulation: "22.3%",\
            ruralPopulation: "77.7%",\
            electrification: "97.3%",\
            tier1Cities: "6",\
            tier2Cities: "22"\
        \},\
        environment: \{\
            aqi: "215 (Poor)",\
            renewableEnergy: "18.5%"\
        \}\
    \},\
    "Rajasthan": \{\
        economic: \{\
            gsdp: "\uc0\u8377 14.53 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,85,000",\
            fdiInflow: "$6.2 Billion",\
            taxPayers: "42.8 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.164",\
            infantMortality: "35 per 1000",\
            maternalMortality: "164 per 100,000",\
            genderInequality: "0.621",\
            literacyRate: "66.1%",\
            dropoutRate: "19.7%"\
        \},\
        infrastructure: \{\
            internetPenetration: "42.5%",\
            urbanPopulation: "24.9%",\
            ruralPopulation: "75.1%",\
            electrification: "99.8%",\
            tier1Cities: "2",\
            tier2Cities: "9"\
        \},\
        environment: \{\
            aqi: "178 (Moderate)",\
            renewableEnergy: "52.3%"\
        \}\
    \},\
    "West Bengal": \{\
        economic: \{\
            gsdp: "\uc0\u8377 17.32 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,72,000",\
            fdiInflow: "$3.8 Billion",\
            taxPayers: "48.6 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.142",\
            infantMortality: "22 per 1000",\
            maternalMortality: "98 per 100,000",\
            genderInequality: "0.532",\
            literacyRate: "76.3%",\
            dropoutRate: "16.2%"\
        \},\
        infrastructure: \{\
            internetPenetration: "55.3%",\
            urbanPopulation: "31.9%",\
            ruralPopulation: "68.1%",\
            electrification: "98.6%",\
            tier1Cities: "2",\
            tier2Cities: "11"\
        \},\
        environment: \{\
            aqi: "185 (Moderate)",\
            renewableEnergy: "12.4%"\
        \}\
    \},\
    "Telangana": \{\
        economic: \{\
            gsdp: "\uc0\u8377 13.78 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 3,48,000",\
            fdiInflow: "$12.5 Billion",\
            taxPayers: "35.2 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.112",\
            infantMortality: "25 per 1000",\
            maternalMortality: "81 per 100,000",\
            genderInequality: "0.518",\
            literacyRate: "66.5%",\
            dropoutRate: "13.8%"\
        \},\
        infrastructure: \{\
            internetPenetration: "72.4%",\
            urbanPopulation: "38.9%",\
            ruralPopulation: "61.1%",\
            electrification: "100%",\
            tier1Cities: "2",\
            tier2Cities: "8"\
        \},\
        environment: \{\
            aqi: "142 (Moderate)",\
            renewableEnergy: "35.7%"\
        \}\
    \},\
    "Andhra Pradesh": \{\
        economic: \{\
            gsdp: "\uc0\u8377 12.96 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 2,32,000",\
            fdiInflow: "$7.3 Billion",\
            taxPayers: "38.4 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.125",\
            infantMortality: "31 per 1000",\
            maternalMortality: "74 per 100,000",\
            genderInequality: "0.528",\
            literacyRate: "67.7%",\
            dropoutRate: "14.6%"\
        \},\
        infrastructure: \{\
            internetPenetration: "58.2%",\
            urbanPopulation: "33.4%",\
            ruralPopulation: "66.6%",\
            electrification: "100%",\
            tier1Cities: "3",\
            tier2Cities: "12"\
        \},\
        environment: \{\
            aqi: "125 (Moderate)",\
            renewableEnergy: "41.2%"\
        \}\
    \},\
    "Madhya Pradesh": \{\
        economic: \{\
            gsdp: "\uc0\u8377 12.18 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,48,000",\
            fdiInflow: "$4.2 Billion",\
            taxPayers: "36.7 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.182",\
            infantMortality: "38 per 1000",\
            maternalMortality: "173 per 100,000",\
            genderInequality: "0.594",\
            literacyRate: "69.3%",\
            dropoutRate: "20.4%"\
        \},\
        infrastructure: \{\
            internetPenetration: "44.8%",\
            urbanPopulation: "27.6%",\
            ruralPopulation: "72.4%",\
            electrification: "99.4%",\
            tier1Cities: "3",\
            tier2Cities: "14"\
        \},\
        environment: \{\
            aqi: "192 (Moderate)",\
            renewableEnergy: "32.8%"\
        \}\
    \},\
    "Kerala": \{\
        economic: \{\
            gsdp: "\uc0\u8377 10.54 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 2,91,000",\
            fdiInflow: "$2.8 Billion",\
            taxPayers: "28.9 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.059",\
            infantMortality: "7 per 1000",\
            maternalMortality: "30 per 100,000",\
            genderInequality: "0.408",\
            literacyRate: "94.0%",\
            dropoutRate: "4.2%"\
        \},\
        infrastructure: \{\
            internetPenetration: "78.5%",\
            urbanPopulation: "47.7%",\
            ruralPopulation: "52.3%",\
            electrification: "100%",\
            tier1Cities: "2",\
            tier2Cities: "8"\
        \},\
        environment: \{\
            aqi: "72 (Satisfactory)",\
            renewableEnergy: "28.9%"\
        \}\
    \},\
    "Delhi": \{\
        economic: \{\
            gsdp: "\uc0\u8377 10.22 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 5,12,000",\
            fdiInflow: "$14.8 Billion",\
            taxPayers: "42.8 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.082",\
            infantMortality: "20 per 1000",\
            maternalMortality: "104 per 100,000",\
            genderInequality: "0.488",\
            literacyRate: "86.2%",\
            dropoutRate: "8.6%"\
        \},\
        infrastructure: \{\
            internetPenetration: "85.4%",\
            urbanPopulation: "97.5%",\
            ruralPopulation: "2.5%",\
            electrification: "100%",\
            tier1Cities: "1",\
            tier2Cities: "0"\
        \},\
        environment: \{\
            aqi: "268 (Very Poor)",\
            renewableEnergy: "8.2%"\
        \}\
    \},\
    "Punjab": \{\
        economic: \{\
            gsdp: "\uc0\u8377 7.23 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 2,38,000",\
            fdiInflow: "$2.4 Billion",\
            taxPayers: "18.5 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.095",\
            infantMortality: "21 per 1000",\
            maternalMortality: "105 per 100,000",\
            genderInequality: "0.512",\
            literacyRate: "75.8%",\
            dropoutRate: "11.8%"\
        \},\
        infrastructure: \{\
            internetPenetration: "68.2%",\
            urbanPopulation: "37.5%",\
            ruralPopulation: "62.5%",\
            electrification: "100%",\
            tier1Cities: "2",\
            tier2Cities: "7"\
        \},\
        environment: \{\
            aqi: "238 (Poor)",\
            renewableEnergy: "22.4%"\
        \}\
    \},\
    "Haryana": \{\
        economic: \{\
            gsdp: "\uc0\u8377 9.65 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 3,28,000",\
            fdiInflow: "$8.6 Billion",\
            taxPayers: "24.8 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.098",\
            infantMortality: "30 per 1000",\
            maternalMortality: "122 per 100,000",\
            genderInequality: "0.586",\
            literacyRate: "75.6%",\
            dropoutRate: "13.4%"\
        \},\
        infrastructure: \{\
            internetPenetration: "72.8%",\
            urbanPopulation: "34.8%",\
            ruralPopulation: "65.2%",\
            electrification: "100%",\
            tier1Cities: "2",\
            tier2Cities: "9"\
        \},\
        environment: \{\
            aqi: "245 (Poor)",\
            renewableEnergy: "26.8%"\
        \}\
    \},\
    "Bihar": \{\
        economic: \{\
            gsdp: "\uc0\u8377 8.45 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 64,000",\
            fdiInflow: "$1.2 Billion",\
            taxPayers: "24.6 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.218",\
            infantMortality: "38 per 1000",\
            maternalMortality: "118 per 100,000",\
            genderInequality: "0.638",\
            literacyRate: "61.8%",\
            dropoutRate: "28.4%"\
        \},\
        infrastructure: \{\
            internetPenetration: "32.4%",\
            urbanPopulation: "11.3%",\
            ruralPopulation: "88.7%",\
            electrification: "94.8%",\
            tier1Cities: "1",\
            tier2Cities: "8"\
        \},\
        environment: \{\
            aqi: "198 (Poor)",\
            renewableEnergy: "14.2%"\
        \}\
    \},\
    "Odisha": \{\
        economic: \{\
            gsdp: "\uc0\u8377 6.82 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,48,000",\
            fdiInflow: "$3.6 Billion",\
            taxPayers: "18.2 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.172",\
            infantMortality: "37 per 1000",\
            maternalMortality: "119 per 100,000",\
            genderInequality: "0.554",\
            literacyRate: "72.9%",\
            dropoutRate: "18.6%"\
        \},\
        infrastructure: \{\
            internetPenetration: "46.2%",\
            urbanPopulation: "16.7%",\
            ruralPopulation: "83.3%",\
            electrification: "99.2%",\
            tier1Cities: "1",\
            tier2Cities: "6"\
        \},\
        environment: \{\
            aqi: "135 (Moderate)",\
            renewableEnergy: "38.4%"\
        \}\
    \},\
    "Jharkhand": \{\
        economic: \{\
            gsdp: "\uc0\u8377 4.98 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,34,000",\
            fdiInflow: "$1.8 Billion",\
            taxPayers: "14.2 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.198",\
            infantMortality: "34 per 1000",\
            maternalMortality: "127 per 100,000",\
            genderInequality: "0.592",\
            literacyRate: "66.4%",\
            dropoutRate: "22.8%"\
        \},\
        infrastructure: \{\
            internetPenetration: "38.8%",\
            urbanPopulation: "24.1%",\
            ruralPopulation: "75.9%",\
            electrification: "96.4%",\
            tier1Cities: "1",\
            tier2Cities: "5"\
        \},\
        environment: \{\
            aqi: "158 (Moderate)",\
            renewableEnergy: "18.6%"\
        \}\
    \},\
    "Chhattisgarh": \{\
        economic: \{\
            gsdp: "\uc0\u8377 5.36 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,82,000",\
            fdiInflow: "$1.4 Billion",\
            taxPayers: "12.8 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.186",\
            infantMortality: "39 per 1000",\
            maternalMortality: "146 per 100,000",\
            genderInequality: "0.568",\
            literacyRate: "70.3%",\
            dropoutRate: "21.4%"\
        \},\
        infrastructure: \{\
            internetPenetration: "42.6%",\
            urbanPopulation: "23.2%",\
            ruralPopulation: "76.8%",\
            electrification: "98.8%",\
            tier1Cities: "1",\
            tier2Cities: "4"\
        \},\
        environment: \{\
            aqi: "145 (Moderate)",\
            renewableEnergy: "24.8%"\
        \}\
    \},\
    "Assam": \{\
        economic: \{\
            gsdp: "\uc0\u8377 4.92 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,42,000",\
            fdiInflow: "$0.8 Billion",\
            taxPayers: "11.4 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.158",\
            infantMortality: "44 per 1000",\
            maternalMortality: "215 per 100,000",\
            genderInequality: "0.562",\
            literacyRate: "72.2%",\
            dropoutRate: "19.2%"\
        \},\
        infrastructure: \{\
            internetPenetration: "44.8%",\
            urbanPopulation: "14.1%",\
            ruralPopulation: "85.9%",\
            electrification: "97.8%",\
            tier1Cities: "1",\
            tier2Cities: "4"\
        \},\
        environment: \{\
            aqi: "82 (Satisfactory)",\
            renewableEnergy: "16.4%"\
        \}\
    \},\
    "Goa": \{\
        economic: \{\
            gsdp: "\uc0\u8377 0.95 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 5,88,000",\
            fdiInflow: "$0.6 Billion",\
            taxPayers: "3.8 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.048",\
            infantMortality: "9 per 1000",\
            maternalMortality: "28 per 100,000",\
            genderInequality: "0.418",\
            literacyRate: "88.7%",\
            dropoutRate: "5.4%"\
        \},\
        infrastructure: \{\
            internetPenetration: "82.4%",\
            urbanPopulation: "62.2%",\
            ruralPopulation: "37.8%",\
            electrification: "100%",\
            tier1Cities: "0",\
            tier2Cities: "2"\
        \},\
        environment: \{\
            aqi: "68 (Satisfactory)",\
            renewableEnergy: "22.8%"\
        \}\
    \},\
    "Uttarakhand": \{\
        economic: \{\
            gsdp: "\uc0\u8377 3.42 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 3,08,000",\
            fdiInflow: "$1.2 Billion",\
            taxPayers: "8.6 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.108",\
            infantMortality: "32 per 1000",\
            maternalMortality: "108 per 100,000",\
            genderInequality: "0.524",\
            literacyRate: "78.8%",\
            dropoutRate: "12.8%"\
        \},\
        infrastructure: \{\
            internetPenetration: "58.4%",\
            urbanPopulation: "30.2%",\
            ruralPopulation: "69.8%",\
            electrification: "100%",\
            tier1Cities: "0",\
            tier2Cities: "5"\
        \},\
        environment: \{\
            aqi: "125 (Moderate)",\
            renewableEnergy: "48.6%"\
        \}\
    \},\
    "Himachal Pradesh": \{\
        economic: \{\
            gsdp: "\uc0\u8377 2.18 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 2,92,000",\
            fdiInflow: "$0.4 Billion",\
            taxPayers: "5.2 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.086",\
            infantMortality: "26 per 1000",\
            maternalMortality: "88 per 100,000",\
            genderInequality: "0.488",\
            literacyRate: "82.8%",\
            dropoutRate: "9.4%"\
        \},\
        infrastructure: \{\
            internetPenetration: "62.8%",\
            urbanPopulation: "10.0%",\
            ruralPopulation: "90.0%",\
            electrification: "100%",\
            tier1Cities: "0",\
            tier2Cities: "3"\
        \},\
        environment: \{\
            aqi: "78 (Satisfactory)",\
            renewableEnergy: "92.4%"\
        \}\
    \},\
    "Jammu & Kashmir": \{\
        economic: \{\
            gsdp: "\uc0\u8377 2.32 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,68,000",\
            fdiInflow: "$0.3 Billion",\
            taxPayers: "4.8 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.128",\
            infantMortality: "29 per 1000",\
            maternalMortality: "103 per 100,000",\
            genderInequality: "0.548",\
            literacyRate: "67.2%",\
            dropoutRate: "16.8%"\
        \},\
        infrastructure: \{\
            internetPenetration: "48.2%",\
            urbanPopulation: "27.4%",\
            ruralPopulation: "72.6%",\
            electrification: "99.6%",\
            tier1Cities: "0",\
            tier2Cities: "2"\
        \},\
        environment: \{\
            aqi: "88 (Satisfactory)",\
            renewableEnergy: "54.2%"\
        \}\
    \},\
    "Tripura": \{\
        economic: \{\
            gsdp: "\uc0\u8377 0.68 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,72,000",\
            fdiInflow: "$0.1 Billion",\
            taxPayers: "2.4 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.142",\
            infantMortality: "27 per 1000",\
            maternalMortality: "137 per 100,000",\
            genderInequality: "0.532",\
            literacyRate: "87.2%",\
            dropoutRate: "14.6%"\
        \},\
        infrastructure: \{\
            internetPenetration: "52.4%",\
            urbanPopulation: "26.2%",\
            ruralPopulation: "73.8%",\
            electrification: "98.4%",\
            tier1Cities: "0",\
            tier2Cities: "1"\
        \},\
        environment: \{\
            aqi: "65 (Satisfactory)",\
            renewableEnergy: "12.8%"\
        \}\
    \},\
    "Manipur": \{\
        economic: \{\
            gsdp: "\uc0\u8377 0.48 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,58,000",\
            fdiInflow: "$0.05 Billion",\
            taxPayers: "1.8 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.168",\
            infantMortality: "32 per 1000",\
            maternalMortality: "153 per 100,000",\
            genderInequality: "0.542",\
            literacyRate: "79.2%",\
            dropoutRate: "17.4%"\
        \},\
        infrastructure: \{\
            internetPenetration: "46.8%",\
            urbanPopulation: "32.0%",\
            ruralPopulation: "68.0%",\
            electrification: "95.2%",\
            tier1Cities: "0",\
            tier2Cities: "1"\
        \},\
        environment: \{\
            aqi: "58 (Satisfactory)",\
            renewableEnergy: "18.4%"\
        \}\
    \},\
    "Meghalaya": \{\
        economic: \{\
            gsdp: "\uc0\u8377 0.52 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,62,000",\
            fdiInflow: "$0.08 Billion",\
            taxPayers: "1.6 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.154",\
            infantMortality: "35 per 1000",\
            maternalMortality: "172 per 100,000",\
            genderInequality: "0.528",\
            literacyRate: "74.4%",\
            dropoutRate: "18.2%"\
        \},\
        infrastructure: \{\
            internetPenetration: "44.2%",\
            urbanPopulation: "20.1%",\
            ruralPopulation: "79.9%",\
            electrification: "94.8%",\
            tier1Cities: "0",\
            tier2Cities: "1"\
        \},\
        environment: \{\
            aqi: "52 (Good)",\
            renewableEnergy: "38.6%"\
        \}\
    \},\
    "Nagaland": \{\
        economic: \{\
            gsdp: "\uc0\u8377 0.42 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 1,98,000",\
            fdiInflow: "$0.04 Billion",\
            taxPayers: "1.2 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.138",\
            infantMortality: "28 per 1000",\
            maternalMortality: "145 per 100,000",\
            genderInequality: "0.512",\
            literacyRate: "79.6%",\
            dropoutRate: "15.8%"\
        \},\
        infrastructure: \{\
            internetPenetration: "48.6%",\
            urbanPopulation: "28.9%",\
            ruralPopulation: "71.1%",\
            electrification: "96.2%",\
            tier1Cities: "0",\
            tier2Cities: "1"\
        \},\
        environment: \{\
            aqi: "48 (Good)",\
            renewableEnergy: "24.2%"\
        \}\
    \},\
    "Mizoram": \{\
        economic: \{\
            gsdp: "\uc0\u8377 0.38 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 3,22,000",\
            fdiInflow: "$0.03 Billion",\
            taxPayers: "0.9 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.095",\
            infantMortality: "18 per 1000",\
            maternalMortality: "78 per 100,000",\
            genderInequality: "0.452",\
            literacyRate: "91.3%",\
            dropoutRate: "6.8%"\
        \},\
        infrastructure: \{\
            internetPenetration: "58.4%",\
            urbanPopulation: "51.5%",\
            ruralPopulation: "48.5%",\
            electrification: "98.6%",\
            tier1Cities: "0",\
            tier2Cities: "1"\
        \},\
        environment: \{\
            aqi: "42 (Good)",\
            renewableEnergy: "32.8%"\
        \}\
    \},\
    "Arunachal Pradesh": \{\
        economic: \{\
            gsdp: "\uc0\u8377 0.32 Lakh Cr",\
            gdpPerCapita: "\uc0\u8377 2,18,000",\
            fdiInflow: "$0.05 Billion",\
            taxPayers: "0.8 Lakh"\
        \},\
        social: \{\
            povertyIndex: "0.168",\
            infantMortality: "29 per 1000",\
            maternalMortality: "148 per 100,000",\
            genderInequality: "0.538",\
            literacyRate: "65.4%",\
            dropoutRate: "19.8%"\
        \},\
        infrastructure: \{\
            internetPenetration: "38.2%",\
            urbanPopulation: "22.9%",\
            ruralPopulation: "77.1%",\
            electrification: "92.4%",\
            tier1Cities: "0",\
            tier2Cities: "1"\
        \},\
        environment: \{\
            aqi: "38 (Good)",\
            renewableEnergy: "68.4%"\
        \}\
    \}\
\};\
\
// Map interaction\
const statePaths = document.querySelectorAll('.state-path');\
const dataDisplay = document.getElementById('dataDisplay');\
let selectedState = null;\
\
statePaths.forEach(path => \{\
    path.addEventListener('click', function() \{\
        const stateName = this.getAttribute('data-state');\
        \
        // Remove previous selection\
        if (selectedState) \{\
            selectedState.classList.remove('selected');\
        \}\
        \
        // Add selection to clicked state\
        this.classList.add('selected');\
        selectedState = this;\
        \
        // Display data\
        displayStateData(stateName);\
    \});\
\});\
\
// Tab switching\
function switchTab(tabName) \{\
    const tabs = document.querySelectorAll('.tab');\
    const tabContents = document.querySelectorAll('.tab-content');\
    \
    tabs.forEach(tab => tab.classList.remove('active'));\
    tabContents.forEach(content => content.classList.remove('active'));\
    \
    if (tabName === 'state') \{\
        tabs[0].classList.add('active');\
        document.getElementById('stateTab').classList.add('active');\
    \} else \{\
        tabs[1].classList.add('active');\
        document.getElementById('rankerTab').classList.add('active');\
    \}\
\}\
\
// Ranking functionality\
const indicators = \{\
    economic: \{\
        'GSDP': 'gsdp',\
        'GDP Per Capita': 'gdpPerCapita',\
        'FDI Inflow': 'fdiInflow',\
        'Registered Tax Payers': 'taxPayers'\
    \},\
    social: \{\
        'Multidimensional Poverty Index': 'povertyIndex',\
        'Infant Mortality Rate': 'infantMortality',\
        'Maternal Mortality Rate': 'maternalMortality',\
        'Gender Inequality Index': 'genderInequality',\
        'Literacy Rate': 'literacyRate',\
        'School Dropout Rate': 'dropoutRate'\
    \},\
    infrastructure: \{\
        'Internet Penetration': 'internetPenetration',\
        'Urban Population %': 'urbanPopulation',\
        'Rural Population %': 'ruralPopulation',\
        'Electrification %': 'electrification',\
        'Tier 1 Cities': 'tier1Cities',\
        'Tier 2 Cities': 'tier2Cities'\
    \},\
    environment: \{\
        'Average Air Quality Index': 'aqi',\
        'Renewable Energy %': 'renewableEnergy'\
    \}\
\};\
\
function updateSubcategories() \{\
    const category = document.getElementById('categorySelect').value;\
    const indicatorSelect = document.getElementById('indicatorSelect');\
    \
    indicatorSelect.innerHTML = '<option value="">-- Select Indicator --</option>';\
    \
    if (category && indicators[category]) \{\
        Object.keys(indicators[category]).forEach(label => \{\
            const option = document.createElement('option');\
            option.value = indicators[category][label];\
            option.textContent = label;\
            indicatorSelect.appendChild(option);\
        \});\
    \}\
    \
    document.getElementById('rankingsList').innerHTML = '';\
\}\
\
function extractNumericValue(value) \{\
    if (typeof value === 'string') \{\
        const match = value.match(/[\\d.]+/);\
        return match ? parseFloat(match[0]) : 0;\
    \}\
    return parseFloat(value) || 0;\
\}\
\
function updateRankings() \{\
    const category = document.getElementById('categorySelect').value;\
    const indicator = document.getElementById('indicatorSelect').value;\
    const rankingsList = document.getElementById('rankingsList');\
    \
    if (!category || !indicator) \{\
        rankingsList.innerHTML = '';\
        return;\
    \}\
    \
    // Collect data for all states\
    const stateRankings = [];\
    Object.keys(stateData).forEach(stateName => \{\
        const value = stateData[stateName][category][indicator];\
        stateRankings.push(\{\
            state: stateName,\
            value: value,\
            numericValue: extractNumericValue(value)\
        \});\
    \});\
    \
    // Sort by numeric value (descending for most indicators, but ascending for negative indicators)\
    const negativeIndicators = ['povertyIndex', 'infantMortality', 'maternalMortality', 'genderInequality', 'dropoutRate', 'aqi'];\
    const ascending = negativeIndicators.includes(indicator);\
    \
    stateRankings.sort((a, b) => \{\
        return ascending ? a.numericValue - b.numericValue : b.numericValue - a.numericValue;\
    \});\
    \
    // Display top 10\
    const top10 = stateRankings.slice(0, 10);\
    \
    let html = '<ul class="ranker-list">';\
    top10.forEach((item, index) => \{\
        html += `\
            <li class="ranker-item">\
                <div class="rank-number">#$\{index + 1\}</div>\
                <div class="rank-state">$\{item.state\}</div>\
                <div class="rank-value">$\{item.value\}</div>\
            </li>\
        `;\
    \});\
    html += '</ul>';\
    \
    rankingsList.innerHTML = html;\
\}\
\
function displayStateData(stateName) \{\
    const data = stateData[stateName];\
    \
    if (!data) \{\
        document.getElementById('dataDisplay').innerHTML = '<div class="placeholder"><p>Data not available for this state</p></div>';\
        return;\
    \}\
\
    const html = `\
        <h2 class="state-name">$\{stateName\}</h2>\
        \
        <div class="data-category economic">\
            <div class="category-header">\
                <div class="category-icon">\uc0\u8377 </div>\
                <h3 class="category-title">Economic Indicators</h3>\
            </div>\
            <div class="data-grid">\
                <div class="data-item">\
                    <div class="data-label">GSDP</div>\
                    <div class="data-value">$\{data.economic.gsdp\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">GDP Per Capita</div>\
                    <div class="data-value">$\{data.economic.gdpPerCapita\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">FDI Inflow</div>\
                    <div class="data-value">$\{data.economic.fdiInflow\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Registered Tax Payers</div>\
                    <div class="data-value">$\{data.economic.taxPayers\}</div>\
                </div>\
            </div>\
        </div>\
\
        <div class="data-category social">\
            <div class="category-header">\
                <div class="category-icon">\uc0\u55357 \u56421 </div>\
                <h3 class="category-title">Social Indicators</h3>\
            </div>\
            <div class="data-grid">\
                <div class="data-item">\
                    <div class="data-label">Multidimensional Poverty Index</div>\
                    <div class="data-value">$\{data.social.povertyIndex\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Infant Mortality Rate</div>\
                    <div class="data-value">$\{data.social.infantMortality\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Maternal Mortality Rate</div>\
                    <div class="data-value">$\{data.social.maternalMortality\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Gender Inequality Index</div>\
                    <div class="data-value">$\{data.social.genderInequality\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Literacy Rate</div>\
                    <div class="data-value">$\{data.social.literacyRate\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">School Dropout Rate</div>\
                    <div class="data-value">$\{data.social.dropoutRate\}</div>\
                </div>\
            </div>\
        </div>\
\
        <div class="data-category infrastructure">\
            <div class="category-header">\
                <div class="category-icon">\uc0\u55356 \u57303 \u65039 </div>\
                <h3 class="category-title">Infrastructure Indicators</h3>\
            </div>\
            <div class="data-grid">\
                <div class="data-item">\
                    <div class="data-label">Internet Penetration Per Capita</div>\
                    <div class="data-value">$\{data.infrastructure.internetPenetration\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Urban Population</div>\
                    <div class="data-value">$\{data.infrastructure.urbanPopulation\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Rural Population</div>\
                    <div class="data-value">$\{data.infrastructure.ruralPopulation\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Electrification</div>\
                    <div class="data-value">$\{data.infrastructure.electrification\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Tier 1 Cities/Towns</div>\
                    <div class="data-value">$\{data.infrastructure.tier1Cities\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Tier 2 Cities/Towns</div>\
                    <div class="data-value">$\{data.infrastructure.tier2Cities\}</div>\
                </div>\
            </div>\
        </div>\
\
        <div class="data-category environment">\
            <div class="category-header">\
                <div class="category-icon">\uc0\u55356 \u57137 </div>\
                <h3 class="category-title">Environment Indicators</h3>\
            </div>\
            <div class="data-grid">\
                <div class="data-item">\
                    <div class="data-label">Average Air Quality Index</div>\
                    <div class="data-value">$\{data.environment.aqi\}</div>\
                </div>\
                <div class="data-item">\
                    <div class="data-label">Renewable Energy % (Generation Capacity)</div>\
                    <div class="data-value">$\{data.environment.renewableEnergy\}</div>\
                </div>\
            </div>\
        </div>\
    `;\
    \
    dataDisplay.innerHTML = html;\
\}\
}