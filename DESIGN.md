# Design decisions

## 1. Interpretation of the brief

The warehouse floor is a 5×5 grid. A1 is a transfer point, not a storage slot. The other 24 locations (A2–A5 and B1–E5) are storage positions, each holding at most one pallet.

Load and unload operations complete immediately in the application. Loading records a pallet in a selected free storage location. Unloading removes the pallet from warehouse stock and frees the storage location. There is no separate tray-clear operation.

Roles:
- **Admin:** all features, including user administration and stock operations.
- **Auditor:** read-only inspection and dashboard access.
- **Technician:** load/unload operations and warehouse inspection.

## 2. Architecture

- **Frontend:** React + TypeScript, served by Vite.
- **Backend:** Django + Django REST Framework.
- **Persistence:** SQLite for local evaluation; Django settings honour `SQLITE_PATH`. Hosted operation should use a persistent relational database.
- **Authentication:** token authentication using the configured Simple JWT integration.
- **Authorization:** API permission classes enforce restricted actions. UI hiding/route guards improve usability but are not the security boundary.
- **E2E:** Playwright tests in the UI repository exercise the running frontend and API.

Django apps separate accounts, warehouse operations, shuttle information, dashboard data and health/readiness.

## 3. Main data relationships

- A custom `User` stores a role (`admin`, `auditor`, `technician`) and active state.
- `WarehouseLocation` represents a grid coordinate. A1 is the transfer point; 24 other locations are storage.
- `Pallet` belongs to one storage location. A one-to-one location relationship prevents multiple pallets in one slot. Pallet attributes include pallet number, barcode, product name, quantity and destination.
- One `Shuttle` record stores identifier, status and battery percentage.
- `OccupancySnapshot` stores dashboard history. Seeded sample rows are identified as illustrative.

## 4. Workflows

### Warehouse inspection
Authenticated users can view locations and pallet details. Free/occupied state is communicated with a legend and non-colour indicators. Selecting an occupied location displays its pallet. The UI refreshes data while active so another session's changes appear within five seconds under normal local/network conditions.

### Load
Admin or Technician submits pallet number, barcode, product name, quantity and destination storage location. The API validates the request and creates the pallet in the selected location. A1 is not a valid storage destination; the destination must be free; pallet identifiers must not conflict; quantity must be positive.

### Unload
Admin or Technician selects a location containing a pallet. The API removes that pallet from stock and frees the location. No separate A1 tray-clear operation is required.

### Shuttle
All authenticated roles can view the database-backed shuttle identifier, status and battery percentage. Status editing, battery simulation and physical hardware communication are outside scope.

### Dashboard and historical chart
Admin and Auditor can view current occupied/free counts and a seven-day chart. Current counts are derived from the present warehouse state. Seeded historical values are reproducible illustrative sample data, not actual past measurements. Sample records are marked `is_sample=true`, and the API response includes an explanatory note. The sample series is not expected to reconcile to today's live count.

## 5. Permissions

| Capability | Admin | Auditor | Technician |
|---|---:|---:|---:|
| Log in | Yes | Yes | Yes |
| View warehouse and pallet details | Yes | Yes | Yes |
| View shuttle status | Yes | Yes | Yes |
| View occupancy dashboard/history | Yes | Yes | No |
| Manage users | Yes | No | No |
| Load and unload pallets | Yes | No | Yes |

The backend enforces these permissions independently of the UI. A local backend permission verification run reported 12/12 expected status checks: all roles could read locations; Admin/Auditor could read the dashboard while Technician received 403; Admin/Technician operation requests with deliberately empty payloads reached validation and returned 400; Auditor received 403 for both operations. The 400 checks verify endpoint reachability/authorization, not a successful operation. The Playwright suite separately exercised Technician load/unload.

## 6. Validation and failure handling

- A1 is excluded from storage destinations.
- A storage position can contain at most one pallet.
- Duplicate pallet numbers and barcodes are rejected.
- Quantity must be positive.
- Load requires a valid free destination.
- Unload requires a location containing a pallet.
- Unauthorized role requests are rejected by backend permissions.
- Invalid payloads are rejected instead of silently changing stock.
- The UI reports operation success or failure.

Database constraints and API validation protect state; UI validation alone is insufficient.

## 7. Assumptions and trade-offs

- Operations are synchronous and complete immediately; no shuttle travel time is simulated.
- A1 is transient and does not persist as a pallet location.
- One database-backed shuttle record is sufficient for the single-shuttle brief.
- Polling is used for cross-session refresh rather than a push channel.
- Reproducible sample history demonstrates the chart without representing invented measurements as real operational history.
- SQLite is used locally; hosted deployment requires persistent relational storage.

## 8. Deferred work and limitations

Physical shuttle integration, movement animation, battery simulation and hardware control are not implemented because they are not required. Historical occupancy is illustrative sample history, not an audit-grade event ledger. Advanced monitoring, backup/restore automation, rate limiting and a formal operational audit trail are outside this take-home scope. Add provider-specific hosting limitations to the README and submission form after deployment.
