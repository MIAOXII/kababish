# Chalao: python tools/download-images.py
# Har item ki photo assets/images/items/<item-name>.jpg mein save karta hai
import pathlib, re, urllib.request

folder = pathlib.Path("assets/images/items")
folder.mkdir(parents=True, exist_ok=True)

for file in pathlib.Path("js/data/items").glob("*.js"):
    text = file.read_text(encoding="utf-8")
    match = re.search(r"img: '(https://[^']+)'", text)
    if not match:
        continue
    image = folder / f"{file.stem}.jpg"
    try:
        urllib.request.urlretrieve(match[1], image)
    except Exception as error:
        print("Skip:", file.stem, error)
        continue
    file.write_text(text.replace(match[1], image.as_posix()), encoding="utf-8")
    print("Saved:", image)
