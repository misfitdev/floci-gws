"""Render the existing repository guides without maintaining duplicate Markdown."""

import posixpath
import re
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

from mkdocs.structure.files import File


REPOSITORY = Path(__file__).resolve().parents[2]
INLINE_LINK = re.compile(r"(\]\()([^\s)]+)(?=[\s)])")


def on_files(files, config):
    for asset in ("assets/affiliation.css", "assets/affiliation.js", "assets/floci-gws.svg"):
        files.append(File.generated(config, asset, abs_src_path=str(REPOSITORY / "site" / asset)))

    sources = {
        f"docs/{path.name}": f"reference/{path.stem.lower().replace('_', '-')}.md"
        for path in sorted((REPOSITORY / "docs").glob("*.md"))
    }
    sources["CONTRIBUTING.md"] = "contributing.md"

    def destination(url, source, page):
        parts = urlsplit(url)
        if parts.scheme or parts.netloc or not parts.path:
            return url

        target = posixpath.normpath(posixpath.join(posixpath.dirname(source), parts.path))
        if target == "README.md" and parts.fragment == "supported-api-surfaces":
            return posixpath.relpath("capabilities/index.md", posixpath.dirname(page) or ".")
        if target in sources:
            relative = posixpath.relpath(sources[target], posixpath.dirname(page) or ".")
            return urlunsplit(("", "", relative, parts.query, parts.fragment))

        # Source files and recorded fixtures stay in the repository.
        original = REPOSITORY / target
        if not original.exists():
            return url
        view = "tree" if original.is_dir() else "blob"
        remote = f"{config.repo_url.rstrip('/')}/{view}/main/{target}"
        return remote + (f"#{parts.fragment}" if parts.fragment else "")

    for source, page in sources.items():
        markdown = (REPOSITORY / source).read_text(encoding="utf-8")
        markdown = INLINE_LINK.sub(
            lambda link: link[1] + destination(link[2], source, page),
            markdown,
        )
        files.append(File.generated(config, page, content=markdown))
