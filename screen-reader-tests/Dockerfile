# The container that reads the contact sheet aloud: Orca, the screen reader of Linux, and the Chromium of Playwright. Guidepup, which
# drives Orca, comes with the image. container.ts gives the version of Playwright from package.json, so the browser is the one of the other tests.
# The image is pinned to its digest, so the tag cannot be moved under it. A new version changes both.
FROM ghcr.io/guidepup/guidepup:0.41.0-ubuntu-resolute-node26@sha256:7cd78dd46572315b96007804681a3101d6ee877f2a2bb3dd33ad6839512c5d99
ARG PLAYWRIGHT_VERSION
RUN cd /opt/guidepup && npm install --no-audit --no-fund --save-exact "playwright@${PLAYWRIGHT_VERSION}" && node_modules/.bin/playwright install --with-deps --no-shell chromium
COPY keep_early_events.py /tmp/
RUN cat /tmp/keep_early_events.py >> /usr/lib/python3/dist-packages/speechd/client.py && python3 -c 'from speechd import client; assert client._CallbackHandler.__name__ == "_KeepingCallbackHandler"'
