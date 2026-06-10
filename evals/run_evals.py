import json
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import requests


API_URL = "http://localhost:8000"
ROOT = Path(__file__).resolve().parent


@dataclass
class EvalResult:
    question: str
    answer_contains_pass: bool
    citation_page_pass: bool | None
    risk_pass: bool | None
    confidence: float
    hallucination_flag: bool


def run_case(test_case: dict[str, Any]) -> EvalResult:
    response = requests.post(f"{API_URL}/api/qa/ask", json={"question": test_case["question"]}, timeout=60)
    response.raise_for_status()
    payload = response.json()
    answer_text = payload["answer"].lower()

    expected_phrases = [phrase.lower() for phrase in test_case.get("expected_answer_contains", [])]
    answer_contains_pass = any(phrase in answer_text for phrase in expected_phrases) if expected_phrases else True

    expected_page = test_case.get("expected_citation_page")
    citation_page_pass = None
    if expected_page is not None:
        citation_page_pass = any(citation.get("page") == expected_page for citation in payload.get("citations", []))

    expected_risk = test_case.get("expected_risk_level")
    risk_pass = payload.get("risk_level") == expected_risk if expected_risk else None
    hallucination_flag = len(payload.get("citations", [])) == 0 and payload.get("confidence", 0) > 0.75

    return EvalResult(
        question=test_case["question"],
        answer_contains_pass=answer_contains_pass,
        citation_page_pass=citation_page_pass,
        risk_pass=risk_pass,
        confidence=payload.get("confidence", 0),
        hallucination_flag=hallucination_flag,
    )


def score(results: list[EvalResult]) -> dict[str, str]:
    def rate(values: list[bool]) -> str:
        if not values:
            return "n/a"
        return f"{sum(values)}/{len(values)} ({sum(values) / len(values):.0%})"

    return {
        "Answer correctness": rate([result.answer_contains_pass for result in results]),
        "Citation page accuracy": rate([result.citation_page_pass for result in results if result.citation_page_pass is not None]),
        "Risk classification": rate([result.risk_pass for result in results if result.risk_pass is not None]),
        "Hallucination flags": str(sum(result.hallucination_flag for result in results)),
        "Average confidence": f"{sum(result.confidence for result in results) / max(len(results), 1):.2f}",
    }


def write_report(results: list[EvalResult]) -> None:
    metrics = score(results)
    lines = ["# Evaluation Results", "", "| Metric | Result |", "| --- | --- |"]
    lines.extend(f"| {name} | {value} |" for name, value in metrics.items())
    lines.extend(["", "## Cases", "", "| Question | Answer | Citation Page | Risk | Confidence | Hallucination Flag |", "| --- | --- | --- | --- | --- | --- |"])
    for result in results:
        lines.append(
            f"| {result.question} | {result.answer_contains_pass} | {result.citation_page_pass} | "
            f"{result.risk_pass} | {result.confidence:.2f} | {result.hallucination_flag} |"
        )
    (ROOT / "eval_results.md").write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    cases = json.loads((ROOT / "test_cases.json").read_text(encoding="utf-8"))
    results = [run_case(test_case) for test_case in cases]
    write_report(results)
    for name, value in score(results).items():
        print(f"{name}: {value}")


if __name__ == "__main__":
    main()
