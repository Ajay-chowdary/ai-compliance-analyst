from pathlib import Path

from fastapi import APIRouter

router = APIRouter()


def _eval_results_path() -> Path:
    return Path(__file__).resolve().parents[3] / "evals" / "eval_results.md"


def _parse_metrics(content: str) -> list[dict[str, str]]:
    metrics: list[dict[str, str]] = []
    for line in content.splitlines():
        if not line.startswith("|") or "Metric" in line or "---" in line:
            continue
        parts = [part.strip() for part in line.strip("|").split("|")]
        if len(parts) >= 2 and parts[0] and parts[1]:
            metrics.append({"label": parts[0], "value": parts[1]})
    return metrics


@router.get("/latest")
def get_latest_eval_results() -> dict:
    path = _eval_results_path()
    if not path.exists():
        return {"status": "pending", "metrics": [], "raw": None}

    content = path.read_text(encoding="utf-8")
    metrics = _parse_metrics(content)
    if not metrics:
        return {"status": "pending", "metrics": [], "raw": content}

    return {"status": "ready", "metrics": metrics, "raw": content}
