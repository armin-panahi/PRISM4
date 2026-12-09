from pathlib import Path
from fontTools.ttLib import TTFont
import re

root = Path(__file__).resolve().parents[1]
fonts = root / "public/fonts/vazirmatn"

original_path = fonts / "Vazirmatn-variable.woff2"
subset_path = fonts / "Vazirmatn-fa-en.woff2"

css = (root / "src/index.css").read_text(encoding="utf-8")


def read_font(path):
    with TTFont(path) as font:
        characters = set(font.getBestCmap())

        axes = {
            axis.axisTag: (
                axis.minValue,
                axis.defaultValue,
                axis.maxValue,
            )
            for axis in font["fvar"].axes
        } if "fvar" in font else {}

        return characters, axes


def read_ranges(filename):
    for rule in re.findall(r"@font-face\s*\{([^}]+)\}", css):
        if filename not in rule:
            continue

        match = re.search(r"unicode-range:\s*([^;]+)", rule)

        if not match:
            raise ValueError(f"Missing unicode-range: {filename}")

        ranges = []

        for value in match.group(1).split(","):
            value = value.strip().upper().removeprefix("U+")
            start, _, end = value.partition("-")

            ranges.append((
                int(start, 16),
                int(end or start, 16),
            ))

        return ranges

    raise ValueError(f"Missing font-face: {filename}")


def covered(codepoint, ranges):
    return any(start <= codepoint <= end for start, end in ranges)


original, original_axes = read_font(original_path)
subset, subset_axes = read_font(subset_path)

original_ranges = read_ranges(original_path.name)
subset_ranges = read_ranges(subset_path.name)

missing = {
    cp for cp in original
    if not (
        (cp in subset and covered(cp, subset_ranges))
        or covered(cp, original_ranges)
    )
}

wrong_subset = {
    cp for cp in original
    if covered(cp, subset_ranges) and cp not in subset
}

overlap = {
    cp for cp in original
    if covered(cp, original_ranges)
    and covered(cp, subset_ranges)
}

unexpected = subset - original

print("=== PRISM4 Font Verification ===")
print(f"Original characters: {len(original)}")
print(f"Subset characters: {len(subset)}")
print(f"Original axes: {original_axes}")
print(f"Subset axes: {subset_axes}")

print("")

print(f"Missing characters: {len(missing)}")
print(f"Invalid subset coverage: {len(wrong_subset)}")
print(f"Overlapping characters: {len(overlap)}")
print(f"Unexpected subset characters: {len(unexpected)}")

for label, values in [
    ("Missing", missing),
    ("Invalid subset", wrong_subset),
    ("Overlap", overlap),
    ("Unexpected", unexpected),
]:
    if values:
        print(label + ":")
        print(", ".join(f"U+{cp:04X}" for cp in sorted(values)))

print("")

assert not missing, "Original character coverage lost"
assert not wrong_subset, "Subset unicode-range mismatch"
assert not overlap, "Overlapping unicode ranges"
assert not unexpected, "Unexpected subset characters"
assert original_axes == subset_axes, "Variable font axes mismatch"

print("PASS: Font coverage and variable axes verified.")