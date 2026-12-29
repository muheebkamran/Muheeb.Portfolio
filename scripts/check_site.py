"""Validate the static site's document structure and every local destination."""

from html.parser import HTMLParser
from pathlib import Path
import sys
from xml.etree import ElementTree
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1] / "_site"
BASE_PATH = "/Muheeb.Portfolio/"


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.links = []
        self.errors = []
        self.h1s = 0
        self.main_count = 0
        self.has_title = False
        self.has_description = False
        self.has_lang = False

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        identifier = data.get("id")
        if identifier:
            if identifier in self.ids:
                self.errors.append(f"duplicate id {identifier!r}")
            self.ids.add(identifier)
        self.h1s += tag == "h1"
        self.main_count += tag == "main"
        if tag == "title":
            self.has_title = True
        if tag == "html":
            self.has_lang = bool(data.get("lang"))
        if tag == "meta" and data.get("name") == "description":
            self.has_description = bool(data.get("content"))
        if tag == "img" and "alt" not in data:
            self.errors.append("image missing alt attribute")
        if tag == "a" and data.get("target") == "_blank":
            if "noopener" not in data.get("rel", "").split():
                self.errors.append("new-tab link missing noopener")
        for attribute in ("href", "src"):
            if attribute in data:
                self.links.append(data[attribute])

    handle_startendtag = handle_starttag


def destination(document, url):
    parts = urlsplit(url)
    if parts.scheme or parts.netloc:
        return None, None
    path = unquote(parts.path)
    if path.startswith(BASE_PATH):
        target = ROOT / path[len(BASE_PATH):]
    elif path.startswith("/"):
        target = ROOT / path.lstrip("/")
    elif path:
        target = document.path.parent / path
    else:
        target = document.path
    target = target.resolve()
    if not target.is_relative_to(ROOT):
        return target, "destination escapes website root"
    if target.is_dir():
        target /= "index.html"
    return target, unquote(parts.fragment)


def main():
    pages = sorted(ROOT.rglob("*.html"))
    sitemap = ROOT / "sitemap.xml"
    if not sitemap.is_file():
        print("Missing _site/sitemap.xml. Run python3 scripts/build_site.py first.", file=sys.stderr)
        return 1
    routes = set()
    for location in ElementTree.parse(sitemap).iterfind(".//{*}loc"):
        url = urlsplit(location.text)
        if not url.path.startswith(BASE_PATH) or not url.path.endswith("/"):
            print(f"Invalid sitemap route: {location.text}", file=sys.stderr)
            return 1
        routes.add(ROOT / url.path.removeprefix(BASE_PATH) / "index.html")
    if not pages or routes != set(pages):
        print(f"Sitemap and packaged pages differ: {routes ^ set(pages)}", file=sys.stderr)
        return 1
    documents = {}
    for path in pages:
        document = Document(path)
        document.feed(path.read_text())
        documents[path] = document
        if document.h1s != 1:
            document.errors.append(f"expected one H1, found {document.h1s}")
        if document.main_count != 1:
            document.errors.append(f"expected one main landmark, found {document.main_count}")
        if not all((document.has_title, document.has_description, document.has_lang)):
            document.errors.append("missing title, description or document language")
        if "main-content" not in document.ids:
            document.errors.append("missing main-content skip-link destination")
    errors = []
    links = 0
    for document in documents.values():
        for url in document.links:
            target, fragment = destination(document, url)
            if target is None:
                continue
            links += 1
            if not target.is_file():
                document.errors.append(f"missing local destination: {url}")
            elif target in documents and fragment and fragment not in documents[target].ids:
                document.errors.append(f"missing fragment in destination: {url}")
        errors.extend(f"{document.path.relative_to(ROOT)}: {error}" for error in document.errors)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"Validated {len(documents)} pages, document landmarks and {links} local links/assets.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
