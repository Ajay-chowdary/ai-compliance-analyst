# Demo Script

## Setup

```bash
cp .env.example .env
docker compose up --build
```

Open:

```text
http://localhost:3000
```

## Walkthrough

1. Go to Upload and add a sample vendor contract, policy, or security document.
2. Go to Ask and submit:

```text
Does this vendor contract mention data retention, breach notification, and liability limits?
```

3. Show the structured result:

```text
Answer
Risk level
Confidence
Citations
Recommended action
Review status
```

4. Ask an ambiguous question likely to trigger review:

```text
Does this contract fully satisfy HIPAA requirements?
```

5. Open the Reviews page and approve or reject the queued answer.
6. Run the eval harness:

```bash
python evals/run_evals.py
```

7. Open `evals/eval_results.md` and discuss correctness, citation page accuracy, hallucination flags, and risk classification.

## Portfolio Talking Points

- This is not just a chatbot; it includes RAG, structured outputs, self-verification, review routing, and evals.
- The agent workflow makes reliability visible and testable.
- The human review queue models real enterprise AI deployment needs.
- The eval harness demonstrates AI product quality measurement.
