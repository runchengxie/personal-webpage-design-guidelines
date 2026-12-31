"""Assemble framework-free editions before Astro copies public assets."""
from pathlib import Path
from shutil import copyfile
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
PAGES = ROOT / "public/templates"
OUT = ROOT / "public/downloads"
OUT.mkdir(exist_ok=True)
for src, name in [("index.html","front.html"), ("zh-CN.html","front.zh.html")]:
    html = (ROOT / "example" / src).read_text(encoding="utf-8")
    html = html.replace('href="zh-CN.html"', 'href="front.zh.html"')
    html = html.replace('href="index.html"', 'href="front.html"')
    html = html.replace("</head>", '<script src="theme.js"></script>\n</head>')
    (PAGES / name).write_text(html, encoding="utf-8")
copyfile(ROOT / "example/editorial.css", PAGES / "editorial.css")
for slug in ["front", "feature", "person", "note", "all"]:
    names = ["front", "feature", "person", "note"] if slug == "all" else [slug]
    if slug == "person":
        names += ["feature", "note"]
    with ZipFile(OUT / f"{slug}.zip", "w", ZIP_DEFLATED) as archive:
        for name in ["theme.js","editorial.css","templates.css"]:
            archive.write(PAGES / name, name)
        for name in names:
            for suffix in [".html", ".zh.html"]:
                archive.write(PAGES / (name + suffix), name + suffix)
        entry = names[0]
        archive.writestr("README.txt", f"Open {entry}.html or {entry}.zh.html offline. "
                         "Keep the files together. All examples are fictional.\n"
                         f"直接打开 {entry}.zh.html 或 {entry}.html。文件请放在同一目录。所有示例均为虚构。\n")
