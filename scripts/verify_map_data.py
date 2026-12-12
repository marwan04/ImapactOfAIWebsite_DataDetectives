"""Validate the map export against Microsoft’s original country CSV and basemap."""
import csv
import json
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1]
data = json.loads((root / "src/data/ai_diffusion_q2_2026.json").read_text())
topology = json.loads((root / "public/maps/world_110m.json").read_text())
countries = data["countries"]
periods = data["periods"]
codes = {country["iso3"] for country in countries}
assert len(countries) == data["sourceRows"] == len(codes) == 147
assert len(periods) == 4
assert all(0 <= country[period["key"]] <= 80 for country in countries for period in periods)
geometry_codes = {shape["id"] for shape in topology["objects"]["countries"]["geometries"]}
assert codes - geometry_codes == {"SGP"}, "Singapore must be the only point-only economy."

if len(sys.argv) == 2:
    # Microsoft's released CSV uses Windows-1252 encoding.
    with open(sys.argv[1], encoding="cp1252", newline="") as source:
        reader = csv.DictReader(source)
        columns = reader.fieldnames[1:]
        rows = {row["Economy"]: row for row in reader}
    assert len(rows) == len(countries)
    assert set(rows) == {country["sourceEconomy"] for country in countries}
    for country in countries:
        source = rows[country["sourceEconomy"]]
        for period, column in zip(periods, columns, strict=True):
            assert country[period["key"]] == float(source[column].removesuffix("%")), (
                country["sourceEconomy"], column
            )
    print("588 source percentages match the CSV exactly.")
else:
    print("Pass the original CSV path to also verify all source percentages.")
print("147 unique economy codes; 146 matching polygons and one point (Singapore).")
