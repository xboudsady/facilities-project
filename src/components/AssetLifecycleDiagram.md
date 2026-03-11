```mermaid
flowchart TD
    subgraph L1["LAYER 1 — CAPITAL ASSESSMENT · Time Horizon: 15–25 Years"]
        FCA["🔍 Facilities Condition\nAssessment (FCA)"] ~~~ RISK["🚦 Risk-Priority Scoring\nRed / Yellow / Green"] ~~~ DMB["📊 DM Backlog\nQuantification ($7.5B+)"] ~~~ UCOP["🏛️ UCOP Capital\n& Regent Funding"]
    end

    subgraph L2["LAYER 2 — FS CAPITAL OUTLAY · Time Horizon: 1–25 Years"]
        REN["🔄 RENEWAL\n15-yr: Finishes & Controls\n25-yr: MEP Systems"] ~~~ FIN["💰 FIN\nFacilities Investment Needs\nAnnual SmartSheet intake"] ~~~ TI["🏢 TI / SEP\nTenant Improvements\n& Energy Projects"]
    end

    subgraph L3["LAYER 3 — M&O OPERATIONS · Time Horizon: Annual / Daily"]
        PM["✅ Preventive\nMaintenance (PM)"] ~~~ CM["🔧 Corrective\nMaintenance (CM)"] ~~~ BCD["📋 Building\nCondition Data"] ~~~ MAS["🖥️ Maximo MAS 9\nAsset & Inventory\nGo-live April 2026"] ~~~ BUD["📅 Annual\nBudget Cycle"]
    end

    L1 -->|"Funds Renewal"| REN
    L1 -->|"Scores FIN"| FIN
    REN -->|"DM $ bridges gaps"| PM
    FIN -->|"DM $ bridges gaps"| CM
    MAS --->|"⚠️ DATA GAP — work data should flow up to ICAMP — currently missing"| L1

    style L1 fill:#1A3A5C,color:#ffffff,stroke:#3A6080,stroke-width:2px
    style L2 fill:#058B84,color:#ffffff,stroke:#03A89E,stroke-width:2px
    style L3 fill:#1C3528,color:#ffffff,stroke:#3A7055,stroke-width:2px
    style FCA fill:#243F5C,color:#D0E8F5,stroke:#3A6080
    style RISK fill:#243F5C,color:#D0E8F5,stroke:#3A6080
    style DMB fill:#243F5C,color:#D0E8F5,stroke:#3A6080
    style UCOP fill:#243F5C,color:#D0E8F5,stroke:#3A6080
    style REN fill:#026B65,color:#C8EDE9,stroke:#03A89E
    style FIN fill:#026B65,color:#C8EDE9,stroke:#03A89E
    style TI fill:#026B65,color:#C8EDE9,stroke:#03A89E
    style PM fill:#254838,color:#C0E4D0,stroke:#3A7055
    style CM fill:#254838,color:#C0E4D0,stroke:#3A7055
    style BCD fill:#254838,color:#C0E4D0,stroke:#3A7055
    style MAS fill:#254838,color:#C0E4D0,stroke:#3A7055
    style BUD fill:#254838,color:#C0E4D0,stroke:#3A7055
    linkStyle 4 stroke:#B91C1C,stroke-width:2.5px,stroke-dasharray:6
```
