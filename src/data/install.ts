/**
 * Current local developer quickstart.
 *
 * Follows the install-and-first-entity flow on docs.cyoda.net without
 * duplicating its explanation. The orders workflow here (auto-approve by amount,
 * manual review) is richer than the docs' two-state one; aligning the docs is
 * tracked in https://github.com/Cyoda/cyoda-docs/issues/145.
 */

export interface InstallTab {
  label: string;
  code: string;
  language: string;
}

export const installTabs: InstallTab[] = [
  {
    label: "Install",
    language: "bash",
    code: `# macOS / Linux via Homebrew
brew install cyoda/cyoda-go/cyoda

# Initialise SQLite-backed local storage (Homebrew does not do this for you)
cyoda init

# Any Unix: the install script also runs cyoda init
# curl -fsSL https://github.com/cyoda/cyoda-go/releases/latest/download/install.sh | sh

# Windows: signed binaries (zip) on the GitHub releases page`,
  },
  {
    label: "Run",
    language: "bash",
    code: `cyoda

# HTTP API: http://localhost:8080 (bound to 127.0.0.1)
# Local default auth is mock auth; no bearer token required.
curl http://localhost:8080/api/health
# {"status":"UP"}`,
  },
];

export const localRunCommand = `brew install cyoda/cyoda-go/cyoda
cyoda init
cyoda`;

export const firstEntityCommands = `# Register the orders model, version 1, from a sample document.
curl -X POST http://localhost:8080/api/model/import/JSON/SAMPLE_DATA/orders/1 \\
  -H 'Content-Type: application/json' \\
  -d '{ "orderId": "ORD-1", "amount": 42.00, "currency": "EUR" }'

# Import the orders workflow, then lock the model so entities can be created.
curl -sO https://cyoda.dev/examples/orders-entity-workflow.json
curl -X POST http://localhost:8080/api/model/orders/1/workflow/import \\
  -H 'Content-Type: application/json' \\
  -d @orders-entity-workflow.json
curl -X PUT http://localhost:8080/api/model/orders/1/lock

ENTITY_ID=$(curl -s -X POST http://localhost:8080/api/entity/JSON/orders/1 \\
  -H 'Content-Type: application/json' \\
  -d '{ "orderId": "ORD-1", "amount": 42.00, "currency": "EUR" }' \\
  | jq -r '.[0].entityIds[0]')

# Submit it. Orders up to 1000 are approved automatically, in the same
# transaction; larger ones stop in review for a manual approve or reject.
TX_ID=$(curl -s http://localhost:8080/api/entity/$ENTITY_ID | jq -r '.meta.transactionId')
curl -X PATCH http://localhost:8080/api/entity/JSON/$ENTITY_ID/submit \\
  -H 'Content-Type: application/merge-patch+json' \\
  -H "If-Match: $TX_ID" \\
  -d '{}'

curl -s http://localhost:8080/api/entity/$ENTITY_ID | jq -r '.meta.state'   # approved
curl http://localhost:8080/api/entity/$ENTITY_ID/transitions               # ["ship"]
curl -X PATCH http://localhost:8080/api/entity/JSON/$ENTITY_ID/cancel \\
  -H 'Content-Type: application/merge-patch+json' -H 'If-Match: *' -d '{}'
# 400 TRANSITION_NOT_FOUND: an approved order cannot be cancelled`;
