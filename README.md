# Bank OCR Kata Web App

## Architecture

- **Domain logic** is in `src/domain/`:
  - Pure functions for OCR parsing, checksum, status, repair, and processing pipeline.
  - Hexadecimal support (A-F) is included in patterns and checksum.
- **UI components** are in `src/components/`:
  - Mode selector, input panel, result table, and raw result list.
- **App.tsx** integrates everything, allowing each user story to be viewed independently.

## Correction Algorithm

- For each digit cell, generate all possible digits by changing exactly one character (space <-> '|' or space <-> '_').
- For each alternative, build a candidate account number.
- If exactly one valid account number (checksum OK, no '?') is found, use it.
- If multiple valid candidates, status is AMB and alternatives are shown.
- If none, keep original status (ILL or ERR).

## Usage Instructions

1. Select a user story mode (Story 1-5).
2. Paste OCR input or load a file.
3. Click Process.
4. View results:
   - Story 1: Parsed account numbers
   - Story 2: Checksum validation
   - Story 3: Status table (OK, ERR, ILL)
   - Story 4: Correction and AMB handling
   - Story 5: Hexadecimal support
5. Use sample input buttons for quick testing.

## Sample OCR Inputs

### Decimal Example
```
    _  _     _  _  _  _  _ 
  | _| _||_||_ |_   ||_||_||
  ||_  _|  | _||_|  ||_| _|

```

### Hex Example
```
 _  _  _  _  _  _  _  _  _ 
|_|  | _| _| _| _| _| _| _|
| |  | _| _| _| _| _| _| _|

```

### Unreadable/Invalid Example
```
    _  _     _  _  _  _  _ 
  | _| _||_||_ |_   ||_||_||
  ||_  _|  | _||_|  ||_| _|

```

### Ambiguous Example (for correction)
```
    _  _     _  _  _  _  _ 
  | _| _||_||_ |_   ||_||_||
  ||_  _|  | _||_|  ||_| _|

```

## Notes
- Hex mode interprets A-F as 10-15 for checksum.
- Correction only allows space <-> '|' or space <-> '_', not direct '|' <-> '_'.
- All domain logic is pure and testable.
- No external runtime libraries are used for parsing, checksum, correction, or state management.
