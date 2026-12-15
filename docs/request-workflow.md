# Request workflow

```mermaid
flowchart TD
    subgraph P1["01 — Request Submission"]
        A[Register / Login] --> B[Home Dashboard]
        B --> C[Create New Request]
        C --> D{Request Type}
        D --> E[Report a Defect]
        D --> F[New Feature]
        E --> G[Submit Request]
        F --> G
    end

    subgraph P2["02 — Business Approval"]
        H[HOD Approval] --> I{Approved?}
        I -->|No| J[HOD Rejection]
    end

    subgraph P3["03 — Technology Assessment"]
        K[Product Triage] --> L{Accepted?}
        L -->|Yes| M[Technical Assessment]
        M --> N[Prioritization]
        N --> O{Decision}
        O -->|Decline| P[Declined]
        O -->|Defer| Q[Deferred]
        L -->|No| P
    end

    subgraph P4["04 — Delivery and Validation"]
        R[Requirements Readiness] --> S[Development]
        S --> T[QA Testing]
        T --> U{QA Passed?}
        U -->|Failed| S
        U -->|Passed| V[Business UAT]
        V --> W{UAT Passed?}
        W -->|Failed| S
    end

    subgraph P5["05 — Production and Closure"]
        X[Production Approval] --> Y[Production Release]
        Y --> Z[Production Verification]
        Z --> AA[Closed]
    end

    G -->|Standard request| H
    G -->|Critical defect — bypass HOD| K
    I -->|Yes| K
    O -->|Approve| R
    U -->|Defect declined| P
    W -->|Passed| X

    style P1 fill:#f1f5f9,stroke:#64748b,color:#334155
    style P2 fill:#fffbeb,stroke:#d97706,color:#92400e
    style P3 fill:#eff6ff,stroke:#2563eb,color:#1e40af
    style P4 fill:#f5f3ff,stroke:#7c3aed,color:#5b21b6
    style P5 fill:#ecfdf5,stroke:#059669,color:#065f46

    classDef rejected fill:#fef2f2,stroke:#dc2626,color:#991b1b
    class J,P rejected
```
