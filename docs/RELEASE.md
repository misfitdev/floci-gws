# Releases and GitHub Pages

The release workflow runs on stable Git tags in the form `vMAJOR.MINOR.PATCH`. It requires the tag to point to a commit on `main` and runs the Go race suite. It publishes a Linux amd64 and arm64 OCI image to GitHub Container Registry (GHCR) and attaches an Apple Silicon macOS archive to the GitHub Release. Public repository visibility enables both release provenance and the Pages workflow for this project.

## Cut a release

Confirm that CI and GitHub Pages passed for the merged change before tagging `v0.2.0`. Use a patch release for compatible fixes, a minor release for compatible features, and a major release for breaking changes.

```sh
git fetch origin main --tags
git tag -a v0.2.0 origin/main -m 'floci-gws v0.2.0'
git push origin refs/tags/v0.2.0
```

The workflow publishes the tagged image, attests the image digest and macOS archive, and verifies both attestations before creating the GitHub Release. Use a new version for a new build after publication. If the workflow fails before the GitHub Release exists, inspect the failed step and rerun the workflow for the same tag.

## Verify and run on Apple Silicon

Download and verify the macOS ARM64 archive from the GitHub Release. Run these commands in the directory where you want to extract the executable:

```sh
repo=misfitdev/floci-gws
archive=floci-gws-darwin-arm64.tar.gz
gh release download v0.2.0 --repo "$repo" --pattern "$archive"
gh attestation verify "$archive" --repo "$repo" \
  --signer-workflow "$repo/.github/workflows/release.yml" \
  --source-ref refs/tags/v0.2.0
tar -xzf "$archive"
```

Start the emulator on loopback with local test authentication and in-memory state:

```sh
FLOCI_GWS_ADDR=127.0.0.1:4590 \
  FLOCI_GWS_AUTH_MODE=local \
  FLOCI_GWS_DOMAIN=example.test \
  ./floci-gws
```

From another terminal, run `curl --fail http://127.0.0.1:4590/healthz`. Press Ctrl-C in the emulator terminal to stop it.

## Verify and run an image

Docker on Apple Silicon uses the image’s Linux ARM64 variant. Copy the SHA-256 digest from the GitHub Release and use it in place of `DIGEST_FROM_RELEASE`.

```sh
image=ghcr.io/misfitdev/floci-gws@sha256:DIGEST_FROM_RELEASE
gh attestation verify "oci://$image" --repo misfitdev/floci-gws \
  --signer-workflow misfitdev/floci-gws/.github/workflows/release.yml
docker run --rm --read-only --cap-drop=ALL --security-opt=no-new-privileges \
  -e FLOCI_GWS_AUTH_MODE=local -e FLOCI_GWS_DOMAIN=example.test \
  -p 127.0.0.1:4590:4590 "$image"
```

## Publish the static site

In the public repository’s **Settings → Pages**, choose **GitHub Actions** as the source. Run the **GitHub Pages** workflow on `main` for the first deployment. Later pushes to `main` that change the site, source documentation, or the Pages workflow deploy automatically. The workflow packages the homepage and the generated `docs/` together. The hosted URL appears on the workflow’s `github-pages` deployment.
