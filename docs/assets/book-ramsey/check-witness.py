"""Independent strict stdlib checker for the root adjacency format."""
import argparse
import json
from collections import Counter


def object_without_duplicates(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("duplicate JSON key")
        result[key] = value
    return result


def check(n, adjacency):
    if type(n) is not int or n < 2 or not isinstance(adjacency, str):
        raise ValueError("invalid field types")
    N = 4 * n - 2
    if len(adjacency) != N * (N - 1) // 2 or set(adjacency) - {"0", "1"}:
        raise ValueError("incorrect adjacency length or alphabet")
    rows, pos = [0] * N, 0
    for j in range(1, N):
        for i in range(j):
            if adjacency[pos] == "1":
                rows[i] |= 1 << j
                rows[j] |= 1 << i
            pos += 1
    full = (1 << N) - 1
    blue = [full ^ row ^ (1 << i) for i, row in enumerate(rows)]
    red_hist, blue_hist, bad = Counter(), Counter(), 0
    for j in range(1, N):
        for i in range(j):
            red = (rows[i] >> j) & 1
            count = ((rows[i] & rows[j]).bit_count() if red else
                     (blue[i] & blue[j]).bit_count())
            (red_hist if red else blue_hist)[count] += 1
            bad += count > (n - 2 if red else n - 1)
    return {"n": n, "vertices": N, "checked_pairs": pos,
            "red_max": max(red_hist, default=-1), "blue_max": max(blue_hist, default=-1),
            "red_histogram": dict(sorted(red_hist.items())),
            "blue_histogram": dict(sorted(blue_hist.items())),
            "degree_histogram": dict(sorted(Counter(row.bit_count() for row in rows).items())),
            "violating_pairs": bad}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("witness")
    args = parser.parse_args()
    with open(args.witness) as f:
        value = json.load(f, object_pairs_hook=object_without_duplicates)
    witnesses = value if isinstance(value, list) else [value]
    results = []
    for witness in witnesses:
        if not isinstance(witness, dict) or set(witness) != {"n", "adjacency"}:
            raise ValueError("unexpected witness keys")
        results.append(check(witness["n"], witness["adjacency"]))
    print(json.dumps(results if isinstance(value, list) else results[0], sort_keys=True))
    if any(result["violating_pairs"] for result in results):
        raise SystemExit(1)
