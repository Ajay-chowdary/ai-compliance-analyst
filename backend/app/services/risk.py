from app.schemas.compliance import ComplianceAnswer


def normalize_risk(answer: ComplianceAnswer) -> ComplianceAnswer:
    text = f"{answer.answer} {answer.recommended_action}".lower()
    if any(term in text for term in ["missing", "legal review", "high risk", "unlimited liability"]):
        answer.risk_level = "high" if answer.risk_level != "medium" else "medium"
    return answer
