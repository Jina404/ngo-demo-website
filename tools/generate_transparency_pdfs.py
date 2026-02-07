from pathlib import Path
import textwrap

base = Path(r"C:/Users/Hp/OneDrive - United States International University (USIU)/Desktop/New folder")
output_dir = base / "docs"
output_dir.mkdir(parents=True, exist_ok=True)

documents = {
    "annual-report-2025.pdf": """
Community Hope Foundation
2025 Annual Report

Overview
In 2025, Community Hope Foundation delivered programs in education, healthcare, clean water, and livelihood development across underserved communities.

Key Programs
- Education scholarships and school support reached 5,200 learners.
- Mobile health outreach served 12,400 community members.
- Clean water systems delivered safe access to 18,000 people.
- Livelihood training supported 640 entrepreneurs and youth.

Impact Highlights
- School attendance improved by 21% in supported schools.
- Preventive screenings increased by 35% in target clinics.
- Waterborne illness incidence reduced by 28% in serviced villages.

Governance
The organization is overseen by a Board of Directors and a Senior Leadership Team with quarterly impact and financial reviews.

Contact
info@communityhope.org | (123) 456-7890 | 123 Community Street, City, State 12345
""",
    "annual-report-2024.pdf": """
Community Hope Foundation
2024 Annual Report

Overview
Our 2024 efforts focused on expanding education access, strengthening primary healthcare, and improving household resilience through skills training.

Key Programs
- Education support reached 4,800 learners.
- Health outreach delivered 9,600 consultations.
- Water infrastructure upgrades benefited 13,500 residents.
- Livelihood cohorts trained 510 participants.

Accountability
Annual planning, monitoring, and independent financial review were completed in line with internal compliance policies.

Contact
info@communityhope.org | (123) 456-7890 | 123 Community Street, City, State 12345
""",
    "annual-report-2023.pdf": """
Community Hope Foundation
2023 Annual Report

Overview
In 2023, we prioritized community-led program design, climate resilience, and youth development across program areas.

Key Programs
- Education initiatives supported 3,900 learners.
- Health outreach delivered 7,800 consultations.
- Water systems expanded to 9 communities.
- Livelihood training supported 420 households.

Learning & Improvement
Community feedback mechanisms and program audits informed operational improvements for 2024.

Contact
info@communityhope.org | (123) 456-7890 | 123 Community Street, City, State 12345
""",
    "financial-summary-2025.pdf": """
Community Hope Foundation
2025 Financial Summary

Summary of Funds
Total Income: $1,850,000
Program Expenses: $1,420,000
Operational Expenses: $310,000
Reserves: $120,000

Allocation by Program
- Education: 32%
- Healthcare: 28%
- Water & Sanitation: 22%
- Livelihoods: 12%
- Monitoring & Compliance: 6%

Financial Controls
All expenditures follow procurement policies with dual authorization and quarterly reporting to the Board.

Contact
finance@communityhope.org | (123) 456-7890
""",
    "audited-statement-2024.pdf": """
Community Hope Foundation
2024 Audited Statement (Summary)

Auditor Statement
Independent audit procedures were completed for FY2024. No material misstatements were identified in the financial statements.

Highlights
Total Income: $1,620,000
Total Expenses: $1,510,000
Net Position: $110,000

Compliance
The organization complies with internal financial controls, donor requirements, and statutory reporting obligations.

Contact
finance@communityhope.org | (123) 456-7890
""",
    "audited-statement-2023.pdf": """
Community Hope Foundation
2023 Audited Statement (Summary)

Auditor Statement
Independent audit procedures were completed for FY2023. Financial statements were found to be fairly presented.

Highlights
Total Income: $1,400,000
Total Expenses: $1,295,000
Net Position: $105,000

Compliance
All donor-restricted funds were tracked and reported according to policy.

Contact
finance@communityhope.org | (123) 456-7890
""",
    "safeguarding-policy.pdf": """
Community Hope Foundation
Safeguarding Policy

Purpose
To protect children and vulnerable adults from abuse, exploitation, and neglect in all program activities.

Scope
Applies to staff, volunteers, contractors, and partners engaged with Community Hope Foundation.

Key Principles
- Zero tolerance for abuse or exploitation.
- Safe recruitment and background checks.
- Mandatory reporting and survivor-centered response.
- Ongoing safeguarding training and awareness.

Reporting
Concerns must be reported within 24 hours to the Safeguarding Focal Point or via the confidential reporting channel.

Review
Policy reviewed annually or after any critical incident.
""",
    "child-protection-policy.pdf": """
Community Hope Foundation
Child Protection Policy

Purpose
To ensure the safety, dignity, and rights of children in all organizational activities.

Standards
- All child interactions are supervised and documented.
- Consent is required for media or data collection.
- No child is left alone with a staff member or volunteer.

Risk Management
Regular risk assessments are conducted before community engagements and field activities.

Reporting
Any suspected abuse must be reported immediately to management and relevant authorities.
""",
    "code-of-conduct.pdf": """
Community Hope Foundation
Code of Conduct

Purpose
To set ethical standards for staff, volunteers, contractors, and partners.

Standards of Behavior
- Act with integrity, respect, and professionalism.
- Avoid conflicts of interest or misuse of resources.
- Protect confidential data and community privacy.
- Treat all people with dignity and non-discrimination.

Enforcement
Violations may result in disciplinary action or termination.
""",
    "anti-fraud-whistleblowing.pdf": """
Community Hope Foundation
Anti-Fraud & Whistleblowing Policy

Purpose
To prevent, detect, and respond to fraud, corruption, or misuse of funds.

Reporting Channels
- Confidential email: ethics@communityhope.org
- Anonymous hotline: (123) 456-7800

Protection
Whistleblowers are protected from retaliation and treated in confidence.

Investigation
All reports are investigated by an independent compliance committee.
""",
    "privacy-policy.pdf": """
Community Hope Foundation
Privacy Policy

Data We Collect
Contact details, donation records, volunteer applications, and website inquiry data.

How We Use Data
To deliver services, manage donations, respond to inquiries, and improve program delivery.

Your Rights
You may request access, corrections, or deletion of your personal data.

Contact
privacy@communityhope.org
""",
    "data-protection-notice.pdf": """
Community Hope Foundation
Data Protection Notice

Data Retention
We retain personal data only as long as necessary for legal and operational purposes.

Security Measures
Access controls, secure storage, and staff training protect sensitive information.

Third-Party Sharing
Data is shared only with trusted partners required to deliver services, and never sold.

Contact
privacy@communityhope.org
""",
}


def wrap_lines(text: str, width: int = 90) -> list[str]:
    lines: list[str] = []
    for raw in text.strip().split("\n"):
        if not raw.strip():
            lines.append("")
            continue
        lines.extend(textwrap.wrap(raw, width=width))
    return lines


def make_pdf(text: str) -> bytes:
    lines = wrap_lines(text)
    content_lines = ["BT", "/F1 12 Tf", "72 720 Td"]
    for i, line in enumerate(lines):
        safe_line = line.replace("(", "[").replace(")", "]")
        if i == 0:
            content_lines.append(f"({safe_line}) Tj")
        else:
            content_lines.append(f"0 -16 Td ({safe_line}) Tj")
    content_lines.append("ET")
    content = "\n".join(content_lines) + "\n"

    objects = []
    objects.append(b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n")
    objects.append(b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n")
    objects.append(b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n")
    content_bytes = content.encode("latin-1")
    objects.append(b"4 0 obj\n<< /Length %d >>\nstream\n" % len(content_bytes) + content_bytes + b"endstream\nendobj\n")
    objects.append(b"5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n")

    pdf = b"%PDF-1.4\n"
    offsets = [0]
    for obj in objects:
        offsets.append(len(pdf))
        pdf += obj
    xref_start = len(pdf)
    xref = [b"xref\n0 6\n", b"0000000000 65535 f \n"]
    for off in offsets[1:]:
        xref.append(f"{off:010d} 00000 n \n".encode("ascii"))
    pdf += b"".join(xref)
    pdf += b"trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"
    pdf += f"{xref_start}\n".encode("ascii")
    pdf += b"%%EOF\n"
    return pdf

for filename, content in documents.items():
    pdf_bytes = make_pdf(content)
    (output_dir / filename).write_bytes(pdf_bytes)

print(f"Created {len(documents)} PDFs in {output_dir}")
